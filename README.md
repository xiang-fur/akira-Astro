# Akira-Astro

Ghost 中文主題 [Akira](https://github.com/zoomyale/akira)（基於 [Attila](https://github.com/zutrinken/attila)）的 Astro 純靜態插件主題。

以 Astro Integration 形式封裝：透過 GitHub 直接安裝後即可自動注入路由、樣式表、中文排版增強（[赫蹏 heti](https://github.com/sivan/heti) + 現代 [typo.css](https://github.com/sofish/typo.css) 規範）、圖示字體與前端互動腳本，無須複製檔案進專案，也不會覆蓋你現有的頁面與 `src/consts.ts`。

**線上預覽**：[XiangS' Limen](https://xiang-fur.cv)

## 預覽截圖

<!-- 將截圖放入 .github/screenshots/ 後取消註解下方表格即可顯示（不會被打包進 _akira/） -->
<!--
| 桌面端（淺色） | 桌面端（深色） |
| --- | --- |
| ![Desktop Light](.github/screenshots/desktop-light.png) | ![Desktop Dark](.github/screenshots/desktop-dark.png) |

| 行動端（淺色） | 行動端（深色） |
| --- | --- |
| ![Mobile Light](.github/screenshots/mobile-light.png) | ![Mobile Dark](.github/screenshots/mobile-dark.png) |
-->

## 特性

* 支援從 GitHub 直接作為套件安裝與更新，不污染專案結構
* 融合 [赫蹏 heti](https://github.com/sivan/heti)（中西文視覺留白與跨瀏覽器標點擠壓）與現代 [typo.css](https://github.com/sofish/typo.css) 中文排版規範（[src/styles/cjk.scss](src/styles/cjk.scss)），僅作用於 `.post-content` 並自動跳過代碼塊與表單，無 JS 時自動降級至原生 CSS `text-autospace`
* 內建上游排版追蹤：`heti` 由 [`.github/dependabot.yml`](.github/dependabot.yml) 每週檢查 npm 更新，`typo.css`（及 `heti` 提交）由 `npm run check:typography` 與每週 Action [`.github/workflows/check-typography.yml`](.github/workflows/check-typography.yml) 自動檢測；更新後執行 `npm run build:typography` 即可重新編譯 `assets/css/cjk.css`
* 淺色 / 深色 / 跟隨系統 三態切換（帶原版日／月動態圖示）
* 行動端頂部下拉選單、文章閱讀進度條、封面視差滾動
* 站內搜尋視窗（`Ctrl/Cmd + K`，構建時生成 `/search.json`）
* 代碼行號與自動配置的 Shiki 淺／深雙主題高亮
* 頂欄社交圖示（含 `<link rel="me">` 驗證標籤）、原生分享、可選 Disqus / Gitalk 評論
* 支援局部覆寫單一頁面（放進 `src/pages/` 即自動接管）或單一元件（`components` 選項）

## 適用版本

* **Astro**：`>= 5.0.0`（實測 `7.5.3`）。使用了 Content Layer API（`src/content.config.ts`、`astro/loaders`、`astro/zod`）與 Integration `injectRoute(URL)`，不支援 Astro 4.x 及更早版本。
* **Node.js**：`>= 20.19.0`（建議 `22+`）
* **可選整合**：如需 `.mdx` 或 Sitemap，請自行安裝 `@astrojs/mdx`、`@astrojs/sitemap`（`@astrojs/rss` 已隨主題自帶）。

## 安裝主題

本主題目前僅透過 GitHub 倉庫直接安裝（不需經過 npm registry）。

### 1. 從 GitHub 安裝

在現有 Astro 專案根目錄執行：

```bash
# npm（安裝 main 分支最新版）
npm install github:xiang-fur/akira-Astro

# 如需鎖定特定標籤或 commit（建議用於正式站點）
npm install github:xiang-fur/akira-Astro#v1.0.0
```

使用其他套件管理器時：

```bash
# pnpm
pnpm add github:xiang-fur/akira-Astro

# yarn
yarn add github:xiang-fur/akira-Astro
```

> **npm 12+ 注意**：npm 12 預設將 `allow-git` 設為 `none`，會拒絕安裝 `github:` 依賴並報錯 `EALLOWGIT`。請在專案根目錄的 `.npmrc` 加上一行：
>
> ```ini
> allow-git=root
> ```
>
> 或安裝時加上 `--allow-git=root`（例如 `npm install github:xiang-fur/akira-Astro#v1.0.0 --allow-git=root`）。寫入 `.npmrc` 後，GitHub Actions / Cloudflare Pages 上的 `npm ci` 也能正常執行。

> 後續要升級主題時，重新執行 `npm install github:xiang-fur/akira-Astro`（或改為新的 tag / commit）即可。

### 2. 在 `astro.config.mjs` 啟用插件

```js
import { defineConfig } from 'astro/config';
import akira from 'akira-astro';

export default defineConfig({
  site: 'https://your-domain.com',
  output: 'static',
  integrations: [
    akira({
      // 所有選項皆為選填，未填寫的項目會自動讀取 src/consts.ts 或主題預設值
    }),
  ],
});
```

> 若專案尚未自訂 `markdown.shikiConfig.themes`，插件會自動啟用 `github-light` / `github-dark` 雙主題與 `wrap: false`。

### 3. 接上內容集合（`src/content.config.ts`）

在專案根目錄建立（或更新）`src/content.config.ts`：

```ts
export { collections } from 'akira-astro/content';
```

如果專案原本已有其他集合，不要覆蓋它，直接把 `akiraBlogCollection` 併進去即可：

```ts
import { akiraBlogCollection } from 'akira-astro/content';

export const collections = {
  // 保留原有的其他集合
  blog: akiraBlogCollection,
};
```

> 文章目錄預設為 `src/content/blog/`。如需更改目錄，可使用 `createAkiraBlogCollection({ base: './src/posts' })`。

### 4. 與原有檔案的衝突說明

插件**不會改寫或覆蓋**專案內的任何檔案。注入路由前，插件會自動檢查 `src/pages/` 下是否已存在同名頁面——只要本地有檔案，插件就會跳過注入、優先使用你的本地檔案。

因此如果你是從 Astro 預設範本（如 `minimal` 或 `--template blog`）剛建好專案，請注意清掉不需要的預設範本頁，否則它們會蓋過主題頁面：

| 本地檔案 | 影響的路由 | 建議處理方式 |
| --- | --- | --- |
| `src/pages/index.astro` | `/`（首頁） | 刪除，改用主題首頁 |
| `src/pages/blog/index.astro`、`src/pages/blog/[...slug].astro` | `/blog`、`/blog/[...slug]` | 刪除，改用主題文章頁 |
| `src/pages/rss.xml.js`（Blog 範本自帶） | `/rss.xml` | 刪除，改用主題內建 RSS 2.0 |
| `src/pages/about.astro` | `/about`（關於頁） | 可直接保留並改成自己的關於頁（見下方範例） |

## 設定方式

設定讀取順序由高到低為：

1. `astro.config.mjs` 中傳入 `akira({ ... })` 的欄位
2. 專案原有的 `src/consts.ts`（支援 `.js` / `.mjs`；同時相容 Astro 預設的 `SITE_TITLE`、`SITE_DESCRIPTION` 與 `SITE` 物件）
3. 主題內建預設值

因此你完全可以保留 Astro 原本的 `src/consts.ts`，或直接在 `astro.config.mjs` 裡集中設定：

```js
akira({
  title: '我的博客',
  description: '一句話簡介',
  author: 'your-name',
  lang: 'zh-Hant',
  colorScheme: 'System',     // 'System' | 'Light' | 'Dark'
  accentColor: '#e05431',    // 淺色強調色（zoomyale.com 為 #15171A）
  darkAccentColor: '#ff6633',
  postsPerPage: 8,
  postShare: 'Native',       // 'Native' | 'Default' | 'Disabled'
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-name', slug: 'github' },
  ],
})
```

### 社交圖示 `slug`

在 `socials` 中使用以下 `slug`（所有配置的網址都會自動在 `<head>` 輸出 `<link rel="me">`，支援 Mastodon 等站點驗證）：

`github`、`x`（相容 `twitter`）、`telegram`、`instagram`、`threads`、`mastodon`、`bluesky`、`tiktok`、`youtube`、`globe`、`mail`、`facebook`、`linkedin`、`stackoverflow`、`tumblr`、`dribbble`、`behance`、`slack`、`steam`、`reddit`、`gitlab`、`podcast`、`wechat`、`weibo`、`douban`、`xiaohongshu`（或 `xhs` / `rednote`）。

### 評論

在 `comments` 填入設定後，文章頁會出現「展示評論」按鈕，點擊後才載入腳本：

* **Disqus**：`comments: { disqusShortname: 'your-shortname' }`
* **Gitalk**：`comments: { gitalk: { clientID, clientSecret, repo, owner, admin, language } }`

兩者同時設定時優先使用 Disqus。

## 自訂頁面與元件覆寫

### 自訂單一頁面（以 `/about` 為例）

在專案新增 `src/pages/about.astro`，插件會自動跳過內建關於頁，並可直接復用主題版面：

```astro
---
import BaseLayout from 'akira-astro/layouts/BaseLayout.astro';
import { SITE } from 'akira-astro/consts';
---

<BaseLayout title="關於" description={`關於 ${SITE.title}`} bodyClass="page-template">
  <header class="post-header">
    <div class="inner">
      <h1 class="post-title">關於</h1>
    </div>
  </header>
  <main class="content" role="main">
    <article class="post">
      <div class="inner">
        <section class="post-content">
          <p>這裡寫你的個人介紹。</p>
        </section>
      </div>
    </article>
  </main>
</BaseLayout>
```

### 局部覆寫元件

支援透過 `components` 替換 `BaseHead`、`Header`、`Footer`、`PostCard`、`Pagination`、`SearchModal`：

```js
akira({
  components: {
    Footer: './src/components/MyFooter.astro',
  },
})
```

### 關閉特定內建路由

```js
akira({
  routes: {
    rss: false,      // 停用內建 /rss.xml
    search: false,   // 停用內建 /search.json
  },
})
```

可用鍵名：`home`、`notFound`、`about`、`archive`、`blog`、`blogPost`、`page`、`tags`、`tag`、`rss`、`search`。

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

* **Astro 版本低於 5.0 或殘留舊版 `src/content/config.ts`**：Content Layer API 與 `injectRoute(URL)` 皆需 Astro 5+，舊版會直接報錯。
* **未建立 `src/content.config.ts` 或集合名稱不是 `blog`**：主題頁面統一查詢 `getCollection('blog')`，缺少對應集合會建置失敗。
* **保留了預設範本的 `src/pages/index.astro`**：插件會主動避讓本地頁面，導致首頁仍顯示 Astro 預設歡迎頁。
* **npm 12+ 安裝報錯 `EALLOWGIT`**：專案缺少 `.npmrc` 的 `allow-git=root` 設定，npm 12 預設會阻擋 `github:` 依賴。
* **CI / 構建環境未安裝 `git`**：透過 `github:` 協議直接安裝依賴需要環境具備 `git` 執行檔（GitHub Actions / Cloudflare Pages 預設皆已內建）。
* **改用 SSR（`output: 'server'`）**：`/rss.xml`、`/search.json` 與各靜態路由預設為預渲染模式，未配置預渲染或適配器會異常。
* **設定了非根路徑 `base`（例如 `/blog`）**：站內連結、靜態資源（`/_akira/*`）與 `/search.json` 請求以 `/` 為前提，掛在子目錄會 404。
* **漏設 `site`**：Sitemap 不會生成，RSS 與 Canonical URL 會退回佔位網址。
* **文章 Frontmatter 不合規**：缺少 `title`/`pubDate`、日期無法解析，或 `heroImage` 指向不存在的圖片時會建置失敗。
* **覆寫了 `shikiConfig` 並停用雙主題或將 `wrap` 設為 `true`**：深色代碼高亮依賴 `--shiki-dark`，自動折行也會讓左側 `.lines` 行號錯位。
* **同時引入改寫根字號的 CSS 框架**：原版 Akira 以 `html { font-size: 62.5%; }` 計算 `rem`，疊加 Tailwind Preflight 等全域 Reset 會導致全站字號與間距走樣。
* **嚴格 CSP 或停用 JS**：禁止 inline script/style 會影響防閃爍與強調色；關掉 JS 後閱讀與原生 CSS `text-autospace` 排版不受影響，但選單、主題切換、進度條、行號、搜尋、評論按鈕與 `heti-addon.js` 標點擠壓將無法互動。

## 致謝

感謝原主題與排版專案作者：

* [Yale Ling](https://github.com/zoomyale) — Ghost 主題 [Akira](https://github.com/zoomyale/akira)
* [Peter Amende](https://github.com/zutrinken) — Ghost 主題 [Attila](https://github.com/zutrinken/attila)
* [Sivan](https://github.com/sivan) — [赫蹏 heti](https://github.com/sivan/heti)
* [Sofish](https://github.com/sofish) — [typo.css](https://github.com/sofish/typo.css)

## License

[MIT License with No-Claude Clause](./LICENSE)
