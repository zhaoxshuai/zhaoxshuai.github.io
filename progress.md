# 博客重建进度
- 目标：按 zrbridge.top 黑白编辑风（不抄内容/代码）重建 zhaoxshuai.github.io 博客，Astro，保留33篇旧文与旧URL
- 2026-12-31：用户选定该风格。先做预览，确认后再全量迁移+上线（对外发布需用户同意）
- 旧文：本地27篇 md 在 Mac ~/Documents/博客，缺6篇从线上恢复
- 下一步：预览验收 -> 全量迁移 -> GitHub Actions 部署
- 2026-12-31 zrbridge 分析：确证 Next.js 服务端（/_next/image 端点特征报错+默认404），非纯静态；作者 GitHub 21 仓库无本站源码/模板，站内无 Powered by/署名，倾向自写定制，非开源模板可套用。
- 同日已按其黑白编辑风自写 Astro 预览版（workspace/zhaoxshuai-blog，37页构建通过，桌面/移动截图自验收），33篇清单迁入、2篇原文样例、其余待全量迁移。未上线，等用户确认。
- 2026-12-31 用户选 C 反白方块 zZ 字标：首页大标题 ZHAO->zZ（大Z白块反黑），左上角 logo 改 zZ+个人主页。已构建+桌面/手机截图验收。
- 2026-12-31 用户指出 hero 背景图没换：已生成原创灰度插画（工程师侧影+架构图屏幕，public/hero-bg.webp）压入 hero 右侧低透明，桌面/手机截图验收。
- 2026-12-31 zZ 字标定版：Dancing Script 花体、去白底（用户选 C 后要求去白底），标题+logo 同步。
- 2026-12-31 hero 背景定版：动漫男生天台站立冥想（云海城市+星河轨迹，用户选 A），public/hero-bg.webp。
- 2026-12-31 已上线 https://zhaoxshuai.github.io/ ：人生置顶、33篇原文全量迁移（本地27+线上补6，图片 blogimg 保留）、旧URL跳转、Dancing花体zZ去白底、天台冥想背景。源码在仓库 source 分支，master 为构建产物手动推送（GitHub App 无 workflows 权限，自动部署 workflow 文件在本地 .github/workflows/deploy.yml 未能推送；字体走 Google Fonts CDN，hero 图 base64 内嵌首页）。

## 待修（2026-12-31 用户决定下次改博客时一起）
- projects.astro 删除失效的 pr-count 引用行已在本地改好并构建通过，未部署。部署时连同 dist 一起推 master/source，实测 PR 状态为实时数据（#5285 merge 后应变紫色已合并）。
