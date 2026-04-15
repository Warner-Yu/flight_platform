# GitHub Pages 部署指南

本项目已经配置好支持 GitHub Pages 部署。以下是部署步骤：

## 部署步骤

### 1. 构建项目

```bash
npm run build
```

### 2. 推送到 GitHub

确保你的代码已经推送到 GitHub 仓库。

### 3. 配置 GitHub Pages

1. 进入你的 GitHub 仓库
2. 点击 `Settings` 标签
3. 在左侧菜单中找到 `Pages` 选项
4. 在 `Source` 部分，选择 `Deploy from a branch`
5. 选择 `main`（或你的主分支）和 `/ (root)` 文件夹
6. 点击 `Save`

### 4. 重要的配置说明

- **base 路径**: 项目已在 `vite.config.ts` 中配置了 `base: '/flight_platform/'`
  - 如果你将仓库重命名，需要更新这个值为你的新仓库名
  - 例如：如果你的仓库名是 `my-website`，则改为 `base: '/my-website/'`

- **HashRouter**: 项目使用了 `HashRouter` 而不是 `BrowserRouter`，这样可以避免 GitHub Pages 的路由问题
  - 所有路由会变成 `/#/home`、`/#/search` 等格式

### 5. 访问你的网站

部署完成后，你的网站将在以下地址可用：

```
https://[你的GitHub用户名].github.io/flight_platform/
```

### 6. 自动部署（可选）

如果你想实现自动部署，可以使用 GitHub Actions：

1. 在项目根目录创建 `.github/workflows/deploy.yml` 文件
2. 添加以下内容：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v3

      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm install

      - name: Build
        run: npm run build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v2
        with:
          path: ./dist

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v2
```

这样每次推送到 main 分支时，都会自动部署到 GitHub Pages。

## 常见问题

### 页面显示空白

1. 检查浏览器控制台是否有错误
2. 确保 `base` 路径配置正确
3. 清除浏览器缓存并重新加载

### 路由不工作

1. 确保使用的是 `HashRouter` 而不是 `BrowserRouter`
2. 检查 URL 中是否包含 `#` 符号

### 样式不正确

1. 确保在 `src/main.tsx` 中导入了 Ant Design 样式：
   ```typescript
   import 'antd/dist/reset.css'
   ```
2. 确保 Tailwind CSS 配置正确

## 本地测试

在部署前，你可以使用以下命令在本地预览构建后的网站：

```bash
npm run preview
```

这将在 `http://localhost:4173` 启动预览服务器，模拟生产环境。