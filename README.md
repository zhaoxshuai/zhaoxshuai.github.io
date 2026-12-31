# 赵帅的博客（zZ）

Astro 静态站，线上 https://zhaoxshuai.github.io/

## 用 Obsidian 写文章

1. Obsidian 打开本文件夹作为仓库（vault），文章在 `src/content/posts/`，一篇一个 `.md`。
2. 新文章：在该文件夹新建 md，文件名用英文 slug（如 `my-new-post.md`），开头写 frontmatter：

   ---
   title: "文章标题"
   date: 2026-12-31
   category: "随笔"
   slug: "my-new-post"
   ---

   正文用 Markdown 写。图片放 `public/blogimg/`，文中用 `/blogimg/文件名.png` 引用。
3. 本地预览：`npm install` 后 `npm run dev`，浏览器打开 http://localhost:4321
4. 发布：把改动告诉 Muse 构建推送；或自己 `npm run build` 后把 `dist/` 推到仓库 master 分支。

## 目录

- `src/content/posts/` 文章 Markdown（Obsidian 编辑区）
- `src/pages/` 首页 / 人生 / 文章 / 项目页面
- `src/styles/global.css` 全站样式（黑白编辑风）
- `public/` 背景图、文章图片、favicon
- 源码在 GitHub 仓库 `source` 分支，`master` 是构建产物
