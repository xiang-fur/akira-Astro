# Akira-Astro

Ghost 中文主題 [Akira](https://github.com/zoomyale/akira)（基於 [Attila](https://github.com/zutrinken/attila)）的 Astro 純靜態移植版。

保留原版樣式表、漢字標準格式（Han.css）、圖示字體與互動邏輯，主題檔案獨立放在 `src/themes/akira/` 與 `public/assets/` 下，盡量不覆蓋 Astro 原有檔案。

## 特性

* 沿用原版 Akira 樣式、[Han.css](https://hanzi.pro/) 中文排版與圖示字體
* 淺色 / 深色 / 跟隨系統 三態切換（帶原版日／月動態圖示）
* 行動端頂部下拉選單、文章閱讀進度條、封面視差滾動
* 站內搜尋視窗（`Ctrl/Cmd + K`，構建時生成 `/search.json`）
* 代碼行號與 Shiki 淺／深雙主題高亮
* 頂欄社交圖示、原生分享、可選 Disqus / Gitalk 評論
* 分頁、標籤、歸檔、精選標記（`featured`）、RSS、Sitemap 與 404 頁

## 適用版本

* **Astro**：`>= 5.0.0`（實測 `7.5.3`）。使用了 Content Layer API（`src/content.config.ts`、`astro/loaders`、`astro/zod`），不支援 Astro 4.x 及更早版本。
* **Node.js**：`>= 20.19.0`（建議 `22+`）
* **整合套件**：`@astrojs/mdx`（需對應 Astro 主版本）、`@astrojs/rss`（`^4.x`）、`@astrojs/sitemap`（`^3.x`）

## 安裝主題

### 1. 安裝依賴

在現有 Astro 專案根目錄執行：

```bash
npm install @astrojs/mdx @astrojs/rss @astrojs/sitemap
```

### 2. 複製主題檔案

將本倉庫的 `public/` 與 `src/` 複製到專案根目錄：

```text
public/
└── assets/               # 原版 Akira CSS、Han.css、字體與 script.js
src/
├── themes/akira/         # 主題元件、版面、相容樣式、工具、consts.ts、schema.ts
├── pages/                # 路由入口
└── content.config.ts     # 集合設定入口（可選，見下方）
```

### 3. 檔案覆蓋說明

主題不會動到 `package.json`、`astro.config.mjs`、`tsconfig.json`、`public/favicon.svg`、`src/consts.ts`、`src/components/*`、`src/layouts/*`、`src/styles/*`。

因 Astro 檔案路由與集合入口的限制，以下檔案會與預設範本重疊：

| 檔案 | 空白 / Minimal 範本 | Blog 範本（`--template blog`） | 備註 |
| --- | --- | --- | --- |
| `src/pages/index.astro` | 覆蓋 | 覆蓋 | 首頁入口 |
| `src/pages/about.astro` | 新增 | 覆蓋 | 關於頁 |
| `src/pages/blog/index.astro` | 新增 | 覆蓋 | 文章列表頁 |
| `src/pages/blog/[...slug].astro` | 新增 | 覆蓋 | 文章詳情頁 |
| `src/content.config.ts` | 新增 | 覆蓋（可改手動合併） | 已有其他集合時可跳過複製，見下方寫法 |
| `src/pages/rss.xml.ts` | 新增 | 與預設 `rss.xml.js` 衝突 | Blog 範本請刪掉原本的 `src/pages/rss.xml.js` |

其餘 `archive.astro`、`404.astro`、`search.json.ts`、`page/[page].astro`、`tags/*` 皆為新增檔案。

如果專案原本就有 `src/content.config.ts`，不要覆蓋它，直接引入 `akiraBlogCollection` 即可：

```ts
import { akiraBlogCollection } from './themes/akira/schema';

export const collections = {
  // 保留原本的其他集合
  blog: akiraBlogCollection,
};
```

### 4. 修改 `astro.config.mjs`

```js
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://your-domain.com',
  output: 'static',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: false,
    },
  },
});
```

## 設定方式

主題會優先讀取專案原本的 `src/consts.ts`（也支援 `.js` / `.mjs`），沒寫到的欄位才回退去讀 `src/themes/akira/consts.ts`，不需要刪改或搬動你原本的 `src/consts.ts`。

* 直接支援 Astro 預設的 `SITE_TITLE`、`SITE_DESCRIPTION`（以及可選的 `SITE_AUTHOR`、`SITE_AUTHOR_AVATAR`、`SITE_LOGO`、`SITE_COVER_IMAGE`、`SITE_LANG`）。
* 需要覆寫主題選項時，在 `src/consts.ts` 裡加一個 `SITE` 物件即可：

```ts
export const SITE_TITLE = '我的博客';
export const SITE_DESCRIPTION = '一句話簡介';

export const SITE = {
  author: 'your-name',
  colorScheme: 'System',     // 'System' | 'Light' | 'Dark'
  accentColor: '#e05431',    // 淺色強調色（zoomyale.com 為 #15171A）
  darkAccentColor: '#ff6633',
  postsPerPage: 8,
  postShare: 'Native',       // 'Native' | 'Default' | 'Disabled'
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-name', slug: 'github' },
  ],
};
```

### 社交圖示 `slug`

在 `socials` 中使用以下 `slug`：

`github`、`x`（相容 `twitter`）、`telegram`、`instagram`、`threads`、`mastodon`、`bluesky`、`tiktok`、`youtube`、`globe`、`mail`、`facebook`、`linkedin`、`stackoverflow`、`tumblr`、`dribbble`、`behance`、`slack`、`steam`、`reddit`、`gitlab`、`podcast`、`wechat`、`weibo`、`douban`、`xiaohongshu`（或 `xhs` / `rednote`）。

### 評論

在 `SITE.comments`（或 `src/themes/akira/consts.ts`）填入設定後，文章頁會出現「展示評論」按鈕，點擊後才載入腳本：

* **Disqus**：填寫 `disqusShortname`
* **Gitalk**：填寫 `gitalk: { clientID, clientSecret, repo, owner, admin, language }`

兩者同時設定時優先使用 Disqus。

## 文章 Frontmatter

文章放在 `src/content/blog/`（支援 `.md` / `.mdx`）：

```markdown
---
title: 文章標題
pubDate: 2026-12-25
updatedDate: 2026-12-26 # 選填
description: 摘要（選填）
# heroImage: ../../assets/cover.jpg # 選填，封面圖會自動啟用視差頂欄
tags:
  - 隨筆
featured: false # 選填，列表左側顯示星標
draft: false    # 選填，true 時不參與構建
---
```

## 什麼情況下主題可能失效

* **Astro 版本低於 5.0 或殘留舊版 `src/content/config.ts`**：Content Layer API 不相容，建置會直接報錯。
* **改用 SSR（`output: 'server'`）**：`/rss.xml`、`/search.json` 與各靜態路由預設走預渲染，沒加 `export const prerender = true` 會失效。
* **設定了非根路徑 `base`（例如 `/blog`）**：資源與連結以 `/` 為前提（`/assets/css/style.css`、`/search.json` 等），掛在子目錄會 404。
* **漏設 `site`**：Sitemap 不會生成，RSS 與 Canonical URL 會退回佔位網址。
* **遺漏或改動 `public/assets/` 路徑**：CSS 內以相對路徑引用 `../font/icon.*` 與 `./font/han.*`，路徑不對會掉樣式、掉圖示或腳本失效。
* **文章目錄或 Frontmatter 不合規**：文章不在 `src/content/blog/`、缺少 `title`/`pubDate`、日期無法解析，或 `heroImage` 找不到圖片時會建置失敗。
* **停用 Shiki 雙主題或把 `wrap` 改為 `true`**：深色代碼高亮依賴 `--shiki-dark`，自動折行也會讓左側 `.lines` 行號錯位。
* **同時引入改寫根字號的 CSS 框架**：原版 Akira 以 `html { font-size: 62.5%; }` 計算 `rem`，疊加 Tailwind Preflight 等全域 Reset 會導致全站字號與間距走樣。
* **嚴格 CSP 或停用 JS**：禁止 inline script/style 會影響防閃爍與強調色；關掉 JS 後閱讀不受影響，但選單、主題切換、進度條、行號、搜尋與評論按鈕將無法互動。

## 致謝

感謝原主題作者：

* [Yale Ling](https://github.com/zoomyale) — Ghost 主題 [Akira](https://github.com/zoomyale/akira)
* [Peter Amende](https://github.com/zutrinken) — Ghost 主題 [Attila](https://github.com/zutrinken/attila)

## License

[MIT License with No-Claude Clause](./LICENSE)
