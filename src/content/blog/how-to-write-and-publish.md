---
title: "如何写文章并发布到博客"
description: "从新建 Markdown 文章、添加缩略图，到推送 GitHub 自动部署，按步骤完成博客发布。"
pubDate: 2026-12-22
category: "使用指南"
---

这份指南介绍如何在本地写好一篇文章、检查页面，并发布到博客。

## 1. 新建文章文件

在 VS Code 打开项目，在 `src/content/blog/` 新建一个 Markdown 文件。文件名会成为文章网址的一部分。比如 `my-first-post.md` 会生成：

`https://wanpinhuan.github.io/astro-blog/blog/my-first-post/`

文件开头先写文章信息：

```md
---
title: "文章标题"
description: "用一两句话介绍文章内容。"
pubDate: 2026-12-22
category: "生活手记"
---
```

`title`、`description` 和 `pubDate` 是必填项；`category` 可选，不填写时默认显示“生活随笔”。日期使用 `年-月-日` 格式。

## 2. 撰写正文

在文件的第二个 `---` 之后写正文。正文使用常见 Markdown 语法：

```md
## 小标题

这是一个段落。段落之间空一行。

### 小标题下的内容

- 列表项目一
- 列表项目二
```

保存文件即可；文章详情页会根据文件名自动生成。

## 3. 给文章添加列表缩略图

如果要显示文章卡片左侧的照片：

1. 把照片放进 `public/images/`，例如 `public/images/my-first-post.jpg`。
2. 在 `src/pages/index.astro` 和 `src/pages/blog/index.astro` 的 `posts` 数组中，各添加一条文章记录，并设置链接和图片路径。

首页记录示例：

```js
{
  number: '05',
  category: '生活手记',
  date: '2026.12.22',
  title: '文章标题',
  excerpt: '文章简介',
  href: `${base}blog/my-first-post/`,
  image: `${base}images/my-first-post.jpg`,
  readTime: '4 分钟阅读',
}
```

文章列表也要添加相同的标题、日期、简介、`href` 和 `image`；该列表的记录不需要 `readTime`。新增文章目前不会自动出现在首页和文章列表，记得更新这两个文件。

## 4. 本地预览和构建

在 VS Code 终端运行本地预览：

```powershell
npm.cmd run dev
```

打开终端显示的本地地址，检查首页、文章列表和文章详情页。发布前也可以运行：

```powershell
npm.cmd run build
```

构建成功表示文章格式和静态页面生成正常。

## 5. 推送并发布

保存所有修改后，在项目目录的终端运行：

```powershell
git add src/content/blog/my-first-post.md src/pages/index.astro src/pages/blog/index.astro public/images/my-first-post.jpg
git commit -m "Add new blog post"
git push
```

没有添加照片时，从 `git add` 命令中去掉图片路径。推送到 `main` 后，GitHub Actions 会自动构建和部署；可以在 GitHub 仓库的 **Actions** 页面查看是否成功。发布后，文章会出现在博客中：

<https://wanpinhuan.github.io/astro-blog/>

## 下载这份指南

[下载 Markdown 源文件](https://raw.githubusercontent.com/wanpinhuan/astro-blog/main/src/content/blog/how-to-write-and-publish.md)
