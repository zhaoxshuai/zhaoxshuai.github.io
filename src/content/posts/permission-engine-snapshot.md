---
title: "AgentScope-Java PermissionEngine 并发安全与规则原子快照"
date: 2027-01-02
category: "开源贡献"
slug: "permission-engine-snapshot"
---

> 相关链接：
> - Issue：[#5248 - PermissionEngine rule collections are mutated and read concurrently without synchronization](https://github.com/agentscope-ai/agentscope-java/issues/5248)
> - PR：[#5285 - fix(permission): synchronize rule table access in PermissionEngine](https://github.com/agentscope-ai/agentscope-java/pull/5285)
> - 核心文件：`agentscope-core/src/main/java/io/agentscope/core/permission/PermissionEngine.java`

---

## 一、问题背景：为什么 `PermissionEngine` 会出现并发问题？

在 `AgentScope-Java` 中，`PermissionEngine` 负责在 Agent 调用工具（`ToolBase`）前进行权限裁决（`DENY` / `ASK` / `ALLOW` / `PASSTHROUGH`）。

问题在于，它的内部规则表使用了普通的非线程安全集合：

- `allowRules` / `denyRules` / `askRules` 均为 `HashMap<String, List<PermissionRule>>`（底层列表为 `ArrayList`）。
- 在实际运行中，`PermissionEngine` 会被多个线程并发访问：
  1. **Agent 执行线程**：调用 `addRule(...)` 动态追加规则，以及调用 `checkPermission(...)` 读取规则表；
  2. **HTTP 监控/管理线程**（如 `AgentscopePermissionsEndpoint`）：调用 `getAllowRules()`、`getDenyRules()`、`getAskRules()` 遍历规则表。

在无同步保护的情况下，读写并发会导致：
- 遍历期间结构性修改抛出 `ConcurrentModificationException`；
- 多线程同时 `addIfAbsent` 导致 `ArrayList` 数据损坏、丢失更新或重复规则；
- 读线程看到未完整发布的 `HashMap` / `ArrayList` 状态。

---

## 二、第一版修复（`0697460`）：加锁 + 不可变快照

最直接的思路是在 `PermissionEngine` 内部引入一把私有锁对象：

```java
private final Object rulesLock = new Object();
```

并在所有读写入口做同步：
1. **`addRule(PermissionRule rule)`**：在 `synchronized (rulesLock)` 内对 `allowRules` / `denyRules` / `askRules` 执行 `addIfAbsent`。
2. **`unmodifiableSnapshot(...)`**：`getAllowRules()`、`getDenyRules()`、`getAskRules()` 在 `rulesLock` 内对 `Map` 和内层 `List` 做深拷贝（`List.copyOf` + `Collections.unmodifiableMap`），避免把内部可变集合暴露出去。
3. **`rulesFor(...)`**：每次读取单个工具的规则列表时，在锁内返回 `List.copyOf(rules)`，且**把 `tool.matchRule(...)` 等回调留在锁外执行**，避免持锁调用外部回调引发死锁或阻塞。

同时补充了 3 个并发单测：
- `concurrentMutateReadAndCheck`：多线程并发 `addRule`、`checkPermission` 和 `get*Rules`，验证无异常且快照不可变；
- `concurrentAddRuleDeduplicates`：并发添加相同规则时保证去重且不丢数据；
- `matchRuleRunsOutsideLock`：验证 `tool.matchRule` 在锁外执行（即使规则匹配回调阻塞，其他线程的 `addRule` 也不会被卡住）。

---

## 三、Code Review 暴露的深层坑（`CHANGES_REQUESTED`）：跨表不一致！

第一版提交后，Reviewer（`juruoO-o`）指出了一个非常经典、但单靠“每次查表加锁”无法解决的 **[P1] 并发一致性问题**：

> **单个锁保护了单次集合读取不抛异常，但一次 `checkPermission` 跨了多次独立的查表，可能拼出历史上从未同时存在过的规则组合！**

### 复现场景（时序交错）

`checkPermission(tool, toolInput)` 的裁决顺序是：
1. 查 `denyRules`（最高优先级）
2. 查 `askRules`
3. 异步调用工具自检 `tool.checkPermissions(...)`（返回 `Mono<PermissionDecision>`）
4. 若工具自检返回 `PASSTHROUGH` / 空，再查 `allowRules`

假设当前处于 `DEFAULT` 模式且初始没有任何匹配规则，发生以下并发时序：

1. **T1（检查线程）**：读取 `denyRules`（空）→ 读取 `askRules`（空）→ 进入 `tool.checkPermissions(...)` 异步等待；
2. **T2（变更线程）**：先调用 `addRule(DENY)`，再调用 `addRule(ALLOW)`；
3. **T1（检查线程）**：`tool.checkPermissions` 返回 `PASSTHROUGH`，继续执行 `continueAfterToolCheck`，此时再去读 `allowRules` —— **读到了新加入的 `ALLOW`，却错过了优先级更高的 `DENY`！**

结果：
- 变更前一致的结果应为：`ASK`；
- 两次变更后一致的结果都应为：`DENY`；
- 但交错执行却返回了 **`ALLOW`** —— 这是一个在任何时间点都不应该出现的非法权限放行（越权）！

---

## 四、第二版最终修复（`eefe76b`）：单次评价的 `ToolRuleSnapshot` 原子快照

为了保证单次 `checkPermission` 的**快照隔离性（Snapshot Isolation）**，我们把三次分散查表合并成一次原子捕获：

### 1. 定义不可变快照记录

```java
private record ToolRuleSnapshot(
        List<PermissionRule> allow,
        List<PermissionRule> deny,
        List<PermissionRule> ask) {}
```

### 2. 在 `checkPermission` 入口持锁一次性拍快照

```java
private ToolRuleSnapshot snapshotRulesFor(String toolName) {
    synchronized (rulesLock) {
        return new ToolRuleSnapshot(
                copyBucket(allowRules, toolName),
                copyBucket(denyRules, toolName),
                copyBucket(askRules, toolName));
    }
}

private static List<PermissionRule> copyBucket(
        Map<String, List<PermissionRule>> table, String toolName) {
    List<PermissionRule> rules = table.get(toolName);
    return rules == null ? List.of() : List.copyOf(rules);
}
```

### 3. 全流程复用同一份快照，回调仍在锁外

```java
ToolRuleSnapshot snapshot = snapshotRulesFor(tool.getName());

// 1. Deny rules
PermissionDecision denyDecision = checkDenyRules(tool, input, snapshot.deny());
...
// 2. Ask rules
PermissionDecision askDecision = checkAskRules(tool, input, snapshot.ask());
...
// 3. Tool self-check -> 4. Allow rules
return continueAfterToolCheck(tool, input, snapshot.allow());
```

这样一来：
- 锁的粒度极小（仅在内存里做三次 `List.copyOf`，纳秒~微秒级）；
- 所有 `tool.matchRule`、`tool.checkPermissions`、`tool.generateSuggestions` 回调全部在锁外；
- 无论外部如何并发 `addRule`，单次 `checkPermission` 看到的永远是同一时间点的完整规则切面，绝不会出现“旧 `DENY` + 新 `ALLOW`”的幻读组合。

### 4. 如何写一个**确定性**的并发回归测试？

很多同学写并发测试只会用多线程 `for` 循环跑压力测试，但压测很难稳定复现上面这种精确交错的时序。

在 `concurrentDenyAndAllowDuringToolCheckNeverReturnsAllow` 中，我们用 `CompletableFuture` 构造了**可控门闩（Gated Tool Check）**：

1. 工具的 `checkPermissions` 在被调用时先触发 `toolCheckStarted.complete(null)`，然后阻塞等待 `releaseToolCheck`（即 `Mono.fromFuture(releaseToolCheck)`）；
2. 测试线程等待 `toolCheckStarted` 完成（确保检查流程已经越过了 `DENY` 和 `ASK` 检查，正停在工具自检阶段）；
3. 此时向 `PermissionEngine` 依次注册匹配的 `DENY` 规则和 `ALLOW` 规则；
4. 放行 `releaseToolCheck.complete(PASSTHROUGH)`；
5. 断言最终裁决结果一定是 `ASK`（绝不可能是 `ALLOW`）。

这种“门闩驱动”的确定性测试比随机多线程压测更轻量、不 flaky，也能精准锁死回归风险。

---

## 五、验证结果与后续 Review

- **本地验证**：`mvn -pl agentscope-core spotless:apply test -Dtest='*Permission*Test' spotless:check` → **75/75 全部通过**，Spotless 格式检查通过。
- **Reviewer 反馈**：`juruoO-o` 复审后直接给出 **`APPROVED`**（并附带评价：*“Thanks for capturing all three rule lists together and adding the concurrent DENY/ALLOW regression. This addresses my previous concern.”*）。
- **CI 状态**：全部 6 项检查（`Check License`、`Check Module Sync`、`Spring AI Alibaba Durable adapter`、`build (ubuntu-latest)`、`build (windows-latest)`、`license/cla`）全绿。

---

## 六、面试复盘：这段经历可以怎么讲？

如果 Java 后端一面被问到**并发编程 / 线程安全 / 线上隐患排查**，这个 PR 是非常扎实的真实案例：

1. **为什么不用 `ConcurrentHashMap` 直接替换 `HashMap` 就完事？**
   - `ConcurrentHashMap` 只保证单次 `Map` 操作线程安全，但 value 是 `ArrayList`，依然存在并发修改异常；
   - 更重要的是：**多张表（`deny` / `ask` / `allow`）之间存在业务优先级与组合不变量**，即使每张表各自换成 `CopyOnWriteArrayList`，分三次读取依然会出现“跨表不一致”（类似数据库的不可重复读 / 幻读）。
2. **为什么不在整个 `checkPermission` 方法上加 `synchronized`？**
   - `checkPermission` 返回响应式 `Mono`，且内部会调用外部传入的 `ToolBase` 回调（`matchRule`、`checkPermissions`）；
   - 持锁执行未知外部回调极易导致**死锁**或把锁阻塞时间拉长到不可控，且响应式异步阶段（`flatMap` / `switchIfEmpty`）根本不在原调用栈的 `synchronized` 块内执行。
3. **最终方案的核心思想**：
   - **锁内只做最小状态读取/修改（`ToolRuleSnapshot` 不可变快照），锁外执行业务逻辑与异步编排**；
   - 并发测试不只是“多开几个线程跑”，而是能用 `CompletableFuture` / `CountDownLatch` 精确构造交错时序，把竞态条件变成 100% 可复现的单元测试。
