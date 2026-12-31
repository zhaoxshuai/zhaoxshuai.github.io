---
title: "集合"
date: 2020-09-24
category: "On Java8"
slug: "collection"
oldPath: "/2020/09/24/On Java8/集合/"
---

# 集合：

List、Set、Queue（队列） 映射：Map

# 栈（Stack）：后进先出

压入（push）、出栈（pop）

java6加入ArrayDeque替代Stack：

```
public class StackTest {
  public static void main(String[] args) {
    Deque<String> stack = new ArrayDeque<>();
    for(String s : "My dog has fleas".split(" "))
      stack.push(s);
    while(!stack.isEmpty())
      System.out.print(stack.pop() + " ");
  }
}
/* Output:
fleas has dog My
*/
```

# 队列Queue：
