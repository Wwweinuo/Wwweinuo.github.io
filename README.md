# Wwweinuo's Blog

![GitHub Repo stars](https://img.shields.io/github/stars/Wwweinuo/Wwweinuo.github.io?style=social)
![GitHub last commit](https://img.shields.io/github/last-commit/Wwweinuo/Wwweinuo.github.io)
![License](https://img.shields.io/github/license/Wwweinuo/Wwweinuo.github.io)

基于 [VitePress](https://vitepress.dev) 构建的个人技术博客，部署在 GitHub Pages。

## 技术栈

- **框架**: VitePress (Vue 3 + Vite)
- **搜索**: VitePress 内置本地搜索
- **部署**: GitHub Actions → GitHub Pages
- **样式**: 自定义 CSS 覆盖默认主题

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建静态站点
npm run build

# 预览构建结果
npm run preview
```

## 目录结构

```
├── .github/workflows/
│   └── deploy.yml           # GitHub Actions 自动部署
├── docs/                    # VitePress 文档根目录
│   ├── .vitepress/
│   │   ├── config.mts       # 站点配置
│   │   └── theme/           # 自定义主题
│   ├── blog/                # 博客文章
│   ├── games/               # 游戏攻略目录、各游戏的分类页和攻略正文
│   ├── archives/            # 归档页
│   ├── tags/                # 标签页
│   ├── friends/             # 友链页
│   └── public/              # 静态资源
└── package.json
```

## 文章规范

文章使用 Markdown 编写，放在 `docs/blog/` 目录下，按年份分文件夹：

```yaml
---
title: 文章标题
date: 2026-05-22
tags: [VitePress, GitHub Pages]
summary: 文章摘要，用于列表页展示
---
```

### 游戏攻略

每款游戏占用 `docs/games/` 下的一个子目录。新增游戏时，参照 [夜族崛起目录页](docs/games/v-rising/index.md)填写游戏名、英文名、封面路径和一级标题。封面放在 `docs/public/games/`。发布第一篇攻略后，游戏封面会自动出现在 [游戏攻略](docs/games/index.md)。

写攻略时，在对应游戏目录下新建 Markdown 文件，参照 [第一晚怎么过](docs/games/v-rising/first-night.md) 保留 `GuideMeta` 和一个纯文本一级标题。用 `category` 设置分类，用 `version` 标明适用版本和模式。把 `date` 写成带引号的更新日期，如 `'2026-12-15'`。同一天发布的攻略可用 `order` 指定先后，数值较小的排在前面。

将简短提示写进 `::: tip 先看提示`，把会剧透的目标和步骤放进 `::: details 查看完整步骤`，两个区块都用单独一行 `:::` 结束。目录、分类和最近更新由 [攻略数据加载器](docs/games/guides.data.ts) 生成，技术文章的归档和标签保持独立。

### Mermaid 图表

文章中使用 `mermaid` 围栏代码块即可生成图表：

````markdown
```mermaid
flowchart LR
  A[编写 Markdown] --> B[VitePress 构建]
  B --> C[Mermaid 图表]
```
````

支持流程图、时序图、类图、状态图、ER 图等 Mermaid 图表类型，并会自动适配站点的深浅色模式。图表工具栏支持放大、缩小和重置；放大后可用鼠标或触控拖拽浏览，也可按住 `Ctrl`/`Command` 配合滚轮缩放。

## 评论

文章和 About 页末尾的 Giscus 评论存放在本仓库的 GitHub Discussions。读者通过 GitHub 登录后留言。

评论默认关联文章相对于 `docs/` 的文件路径（去掉 `.md`）。移动或重命名已有评论的文章时，在 frontmatter 中把 `commentId` 设为原标识，例如 `commentId: blog/2026/hello-world`。若文章已有 `commentId`，保留原值。设置 `comments: false` 可关闭单篇文章的评论区。

## 部署

推送到 `master` 分支后，GitHub Actions 自动构建并部署到 GitHub Pages。

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=Wwweinuo/Wwweinuo.github.io&type=Date)](https://star-history.com/#Wwweinuo/Wwweinuo.github.io&Date)

## License

[MIT](LICENSE)
