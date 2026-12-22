# Astro Blog

一个使用 Astro 构建的中文个人博客，并通过 GitHub Pages 自动部署。

## 本地运行

```bash
npm install
npm run dev
```

开发服务器启动后，在浏览器打开终端显示的本地地址。

## 构建

```bash
npm run build
npm run preview
```

静态文件会生成在 `dist/`。

## 发布到 GitHub Pages

1. 将仓库命名为 `astro-blog`，并推送项目文件。
2. 在仓库的 **Settings → Pages** 中，将 **Build and deployment → Source** 设为 **GitHub Actions**。
3. 推送到 `main` 分支后，`.github/workflows/deploy.yml` 会自动构建并发布。

工作流会将 GitHub Pages 项目站点的路径设置为 `/astro-blog/`。如果仓库改名，也请同步修改 `astro.config.mjs` 中的 `base`。

## 文章缩略图

文章列表在标题左侧显示缩略图，图片位于 `public/images/`，并按首页文章顺序使用 `1.png`、`2.png`、`3.jpeg`、`4.jpg`。正文行距略微加宽。设计参考 [hexo-theme-casual](https://github.com/littlewin-wang/hexo-theme-casual)，许可声明见 [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md)。
