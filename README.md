# Akira-Astro

將經典 Ghost 中文主題 **[Akira](https://github.com/zoomyale/akira)**（基於 [Attila](https://github.com/zutrinken/attila)）移植至 **Astro** 的純靜態博客主題。保留原主題強調內容、克制留白與中文排版友善的設計語言，並結合 Astro 的 Content Collections、MDX、Sitemap 與 RSS 生態，提供舒適且可自由 DIY 的寫作與閱讀體驗。

## 特性

- **純靜態輸出**：`output: 'static'`，可輕鬆部署至 Cloudflare Pages、GitHub Pages、Vercel 或 Netlify。
- **中文排版優化**：精調行高、閱讀寬度、`em` 著重號、`—` 強調色列表符號與細緻連結底線。
- **三態外觀切換**：支援「跟隨系統 / 深色模式 / 淺色模式」，狀態保存於 `localStorage` 且避免載入閃爍。
- **互動式站內搜尋**：內建原生 `<dialog>` 搜尋視窗（支援 `Ctrl/Cmd + K`），構建時自動生成靜態 `/search.json` 索引。
- **閱讀體驗增強**：文章頂部 GPU 加速閱讀進度條、中英混排閱讀時間估算、精選文章標記（`featured: true`）。
- **行動端抽屜選單**：適配小螢幕手機，支援側滑導航選單與 `Esc` 關閉。
- **分享與評論**：支援原生 Web Share API（不支援時自動降級為複製連結），並內建可選的 Disqus / Gitalk 懶載入評論按鈕。
- **完整內容生態**：內建 `@astrojs/mdx`、`@astrojs/sitemap`、`@astrojs/rss`，支援 `.md` / `.mdx`、標籤、年份歸檔與自訂 `404` 頁面。

---

## 快速開始

```bash
git clone https://github.com/xiang-fur/akira-Astro.git
cd akira-Astro
npm ci
npm run dev
```

常用指令：

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動本地開發伺服器 |
| `npm run build` | 編譯純靜態站點至 `dist/` |
| `npm run preview` | 預覽編譯後的 `dist/` |

---

## 站點設定

1. 修改 `astro.config.mjs` 中的 `site` 為你的真實網址（用於 Canonical URL、RSS 與 Sitemap）：

```js
export default defineConfig({
  site: 'https://your-domain.com',
  output: 'static',
  integrations: [mdx(), sitemap()],
});
```

2. 修改 `src/consts.ts` 中的站點標題、簡介、作者、導航選單、社交連結與評論設定（Disqus / Gitalk）。

---

## 撰寫文章

在 `src/content/blog/` 下新增 `.md` 或 `.mdx` 文件，開頭附上 Frontmatter：

```markdown
---
title: 文章標題（必填）
pubDate: 2026-12-25
updatedDate: 2026-12-26 # 選填
description: 一句話摘要（選填）
# heroImage: ../../assets/cover.jpg # 選填
tags:
  - 隨筆
  - Astro
featured: false # 選填：是否標記精選
draft: false    # 選填：設為 true 時不參與構建
---

正文內容……
```

---

## 部署教程

### 方式一：Cloudflare Pages 直接連接倉庫

1. 將本倉庫 Fork 或推送到你的 GitHub 帳號。
2. 登入 Cloudflare Dashboard，進入 **Workers & Pages → Create → Pages → Connect to Git**。
3. 選擇你的倉庫，填寫構建設定：
   - **Production branch**：`main`
   - **Framework preset**：`Astro`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
4. 點擊 **Save and Deploy** 即可完成發布。

### 方式二：雙倉庫分離部署（私有源碼庫 + 公開產物庫）

如果你希望將未發布的草稿與源碼保存在私有倉庫，只對外公開編譯後的靜態產物：

1. 建立兩個倉庫：私有源碼庫（例如 `blog-source`）與公開產物庫（例如 `blog-dist`）。
2. 在 GitHub **Settings → Developer settings → Personal access tokens → Fine-grained tokens** 建立 Token，僅授權 `blog-dist` 的 **Contents: Read and write**。
3. 在 `blog-source` 的 **Settings → Secrets and variables → Actions** 新增 Secret：`DEPLOY_TOKEN`，填入剛建立的 Token。
4. 在 `blog-source` 新增 `.github/workflows/deploy.yml`：

```yaml
name: Build and Deploy to Dist Repo

on:
  push:
    branches: [main]
  workflow_dispatch:

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v4
        with:
          personal_token: ${{ secrets.DEPLOY_TOKEN }}
          external_repository: <你的用戶名>/blog-dist
          publish_branch: main
          publish_dir: ./dist
          force_orphan: true
```

5. 在 Cloudflare Pages 連接 **`blog-dist`**，設定如下：
   - **Production branch**：`main`
   - **Framework preset**：`None`
   - **Build command**：留空
   - **Build output directory**：`/`

### 方式三：GitHub Pages / Vercel / Netlify

由於本專案為純靜態輸出（`dist/`），可直接選擇對應平台的 Astro 預設配置並指定輸出目錄為 `dist`。

---

## 致謝

誠摯感謝以下原作者與開源專案：

- **[Yale Ling](https://github.com/zoomyale)** — 原版 Ghost 中文主題 [Akira](https://github.com/zoomyale/akira) 的作者，感謝其在中文排版、三態主題與整體視覺上的傑出設計。
- **[Peter Amende](https://github.com/zutrinken)** — 經典 Ghost 主題 [Attila](https://github.com/zutrinken/attila) 的作者，奠定了 Akira 簡約而專注內容的設計基礎。

---

## 授權協議

本專案採用 **[MIT License with No-Claude Clause](./LICENSE)**（保留原 Attila 與 Akira 主題之 MIT 版權聲明，並附加 No-Claude 限制條款）。
