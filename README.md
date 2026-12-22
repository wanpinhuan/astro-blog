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
