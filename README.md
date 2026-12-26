# Akira-Astro

一個從 Ghost 中文主題 **[Akira](https://github.com/zoomyale/akira)**（基於 [Attila](https://github.com/zutrinken/attila)）移植而來的 **Astro** 獨立靜態主題，完整保留原版樣式、漢字標準格式（Han.css）、圖示字體與互動細節。

## 特性

* 保留原版 [漢字標準格式](https://hanzi.pro/)（Han.css）與中文閱讀排版
* 完整保留 Akira 原版視覺結構、淺色／深色配色、字體層級與圖示字體
* 淺色 / 深色 / 跟隨系統 三態外觀切換（含原版日／月動態圖示與防閃爍載入）
* 頂部下拉式行動端選單與互動式站內搜尋視窗（支援快捷鍵 `Ctrl/Cmd + K`）
* 文章頁閱讀進度條、封面視差滾動、代碼行號高亮、原生分享按鈕
* 可自訂頂欄社交帳號圖示（完整支援原版 Akira 所有社交圖示）
* 支援 Disqus 與 [Gitalk](https://gitalk.github.io/) 懶載入評論區
* 支援分頁、標籤、年份歸檔、精選文章標記（`featured: true`）與帶導航的 404 頁面
* 主題核心檔案獨立隔離於 `src/themes/akira/` 與 `public/assets/`，盡量不覆蓋 Astro 預設檔案

---

## 適用版本

| 依賴 / 環境 | 支援版本 | 說明 |
| --- | --- | --- |
| **Astro** | `>= 5.0.0`（已於 `7.5.3` 實測） | 採用 Content Layer API（`src/content.config.ts`、`astro/loaders`、`astro/zod`），**不支援 Astro 4.x 及更早版本** |
| **Node.js** | `>= 20.19.0`（推薦 `22+`） | 需符合所用 Astro 主版本的最低執行環境要求 |
| **@astrojs/mdx** | 與主版本 Astro 相容（如 `^8.x`） | 支援 `.mdx` 文章渲染 |
| **@astrojs/rss** | `^4.x` | 生成 `/rss.xml` 訂閱源 |
| **@astrojs/sitemap** | `^3.x` | 自動生成 `/sitemap-index.xml` |

---

## 安裝主題

本倉庫僅包含**獨立主題檔案**，可直接套用到任何標準 Astro（純靜態輸出）專案中：

### 1. 安裝所需整合

在你的 Astro 專案根目錄執行：

```bash
npm install @astrojs/mdx @astrojs/rss @astrojs/sitemap
```

### 2. 複製主題檔案

下載或複製本倉庫中的 `public/` 與 `src/` 到你的 Astro 專案根目錄：

```text
public/
└── assets/                     # 原版 Akira CSS、Han.css、字體與互動腳本（不覆蓋任何 Astro 預設檔案）
src/
├── themes/akira/               # 主題核心隔離目錄（不覆蓋任何 Astro 預設檔案）
│   ├── components/             # BaseHead、Header、Footer、PostCard、Pagination、SearchModal、Icon 等
│   ├── layouts/                # BaseLayout、BlogPost
│   ├── styles/                 # astro-compat.css（Shiki 雙主題與搜尋視窗適配）
│   ├── utils/                  # posts.ts（排序、摘要、閱讀時長、分組）
│   ├── config.ts               # 主題設定入口
│   └── schema.ts               # blog 集合 Schema（可供現有 content.config.ts 引入）
├── pages/                      # Astro 檔案路由入口（見下方覆蓋說明）
└── content.config.ts           # Content Collections 入口（見下方覆蓋與合併說明）
```

### 檔案覆蓋說明（與 Astro 預設檔案的關係）

本主題已將所有元件、版面、樣式、工具與設定隔離在 `src/themes/akira/` 與 `public/assets/` 下，**不會覆蓋** Astro 預設的 `package.json`、`astro.config.mjs`、`tsconfig.json`、`public/favicon.svg`、`src/consts.ts`、`src/components/*`、`src/layouts/*` 或 `src/styles/*`。

僅因 Astro 的檔案路由與 Content Layer 規範，以下入口檔案可能與預設範本重疊：

| 檔案路徑 | 空白／Minimal 範本 | 官方 Blog 範本（`--template blog`） | 說明 |
| --- | --- | --- | --- |
| `src/pages/index.astro` | **會覆蓋** | **會覆蓋** | 首頁路由入口，為啟用主題首頁所必需 |
| `src/pages/about.astro` | 新增（不覆蓋） | **會覆蓋** | 關於頁路由入口 |
| `src/pages/blog/index.astro` | 新增（不覆蓋） | **會覆蓋** | 文章列表頁路由入口 |
| `src/pages/blog/[...slug].astro` | 新增（不覆蓋） | **會覆蓋** | 文章詳情頁動態路由入口 |
| `src/content.config.ts` | 新增（不覆蓋） | **會覆蓋（可改為手動合併）** | 若你已有其他集合，可不覆蓋此檔，改為手動引入 `akiraBlogCollection`（見下方） |
| `src/pages/rss.xml.ts` | 新增（不覆蓋） | **需留意路由衝突** | 官方 Blog 範本內建 `src/pages/rss.xml.js`，安裝後請刪除原本的 `rss.xml.js` 以免與 `rss.xml.ts` 衝突 |
| `src/pages/archive.astro`、`404.astro`、`search.json.ts`、`page/[page].astro`、`tags/*` | 新增（不覆蓋） | 新增（不覆蓋） | 主題專屬頁面與端點 |

#### 若不想覆蓋現有的 `src/content.config.ts`

略過複製本倉庫的 `src/content.config.ts`，直接在你原有的 `src/content.config.ts` 中引入 `akiraBlogCollection` 即可：

```ts
import { akiraBlogCollection } from './themes/akira/schema';

export const collections = {
  // ...保留你原有的其他集合
  blog: akiraBlogCollection,
};
```

### 3. 修改 `astro.config.mjs`

確認你的 Astro 設定檔已啟用純靜態輸出、`mdx()`、`sitemap()` 與雙主題代碼高亮：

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

---

## 主題設定

所有主題選項集中在 `src/themes/akira/config.ts`：

* **站點資訊**：`title`、`description`、`author`、`authorAvatar`、`logo`、`coverImage`、`lang`
* **外觀與強調色**：
  * `colorScheme`：`'System'`（預設，頁尾顯示三態切換按鈕）、`'Light'` 或 `'Dark'`
  * `accentColor`：淺色模式強調色（預設 `#e05431`）
  * `darkAccentColor`：深色模式強調色（預設 `#ff6633`）
* **分頁與分享**：`postsPerPage`（預設 `8`）、`postShare`（`'Native'` / `'Default'` / `'Disabled'`）
* **主導航**：在 `nav` 陣列中增減頁面連結

### 社交帳號圖示配置

在 `src/themes/akira/config.ts` 的 `socials` 陣列中填寫 `label`、`href` 與 `slug`，完整支援原版 Akira 圖示集：

| 社交帳號 | `slug` |
| --- | --- |
| GitHub | `github` |
| Twitter / X | `twitter` |
| Facebook | `facebook` |
| LinkedIn | `linkedin` |
| StackOverflow | `stackoverflow` |
| Instagram | `instagram` |
| Tumblr | `tumblr` |
| Dribbble | `dribbble` |
| Behance | `behance` |
| Slack | `slack` |
| Steam | `steam` |
| Reddit | `reddit` |
| GitLab | `gitlab` |
| Telegram | `telegram` |
| Podcast | `podcast` |
| 微信 | `wechat` |
| 新浪微博 | `weibo` |
| 豆瓣 | `douban` |
| 小紅書 | `xiaohongshu` / `xhs` / `rednote` |

### 評論配置

在 `src/themes/akira/config.ts` 的 `comments` 中填入設定後，文章頁會自動顯示「展示評論」按鈕（點擊時才載入外部腳本）：

* **Disqus**：填入 `disqusShortname`
* **Gitalk**：填入 GitHub OAuth App 的 `clientID`、`clientSecret`、`repo`、`owner`、`admin` 與 `language`

> 若同時設定了 Disqus 與 Gitalk，將優先使用 Disqus。

---

## 文章 Frontmatter

將 `.md` 或 `.mdx` 文章放入你的專案 `src/content/blog/` 目錄：

```markdown
---
title: 文章標題
pubDate: 2026-12-25
updatedDate: 2026-12-26 # 選填
description: 文章摘要（選填）
# heroImage: ../../assets/cover.jpg # 選填：封面圖（自動啟用視差頂欄）
tags:
  - 隨筆
  - 排版
featured: false # 選填：設為 true 時在列表左側顯示星標
draft: false    # 選填：設為 true 時不參與構建
---
```

---

## 注意事項（什麼情況下主題可能失效）

在以下情境中，本主題的樣式、建置或互動功能可能會失效或出現異常：

1. **Astro 版本過低或殘留舊版 Content Collections 設定**
   - 本主題依賴 Astro 5+ 的 Content Layer API（`src/content.config.ts`、`glob()` 與 `astro/zod`）。若專案為 Astro 4.x，或目錄中仍保留舊版 `src/content/config.ts`，編譯會失敗或無法讀取文章集合。
2. **未維持純靜態輸出（`output: 'static'`）**
   - 主題內的文章頁、標籤頁、分頁、`/rss.xml` 與 `/search.json` 均預設為靜態預渲染。若切換為 `output: 'server'`（SSR）而未在對應頁面補上 `export const prerender = true`，路由或站內搜尋索引可能無法生成。
3. **在 `astro.config.mjs` 設定了非根路徑 `base` 或遺漏 `site`**
   - 主題的樣式、字體與連結預設以根路徑 `/` 載入（如 `/assets/css/style.css`、`/search.json`、`/blog/...`）。若將站點掛載在子路徑（例如 `base: '/blog'`），靜態資源與站內導航會出現 404。
   - 若未設定 `site`，`@astrojs/sitemap` 將略過 Sitemap 生成，RSS 與 Canonical URL 亦會退回預設佔位網域。
4. **遺漏 `public/assets/` 或改動靜態資源目錄層級**
   - `style.css` 與 `han.min.css` 內部以相對路徑引用 `../font/icon.*` 與 `./font/han.*`；若缺少 `public/assets/` 或改變子目錄結構，會導致樣式遺失、圖示變成方塊或選單／搜尋／主題切換失效。
5. **文章目錄或 Frontmatter 不符合 Schema 校驗**
   - 文章須置於 `src/content/blog/` 且包含合法的 `title` 與 `pubDate`。缺少必填欄位、日期格式無法解析，或 `heroImage` 指向不存在的本地圖片檔案時，建置會直接中止。
6. **移除或修改 Shiki 雙主題設定**
   - 深色模式的代碼高亮依賴 `markdown.shikiConfig.themes: { light, dark }` 輸出的 `--shiki-dark` 變數；若停用高亮、改為單一主題，或將 `wrap` 設為 `true`，深色代碼配色或左側 `.lines` 行號可能無法正確對齊。
7. **同時引入會改寫根字號（`html { font-size }`）的全域 CSS 框架**
   - 原版 Akira 樣式基於 `html { font-size: 62.5%; }`（`1rem = 10px`）換算。若專案額外載入 Tailwind CSS（含 Preflight）或其他覆寫 `html` 字號的全域樣式，整站字體大小與留白比例會嚴重走樣。
8. **嚴格 CSP 限制內聯腳本，或瀏覽器停用 JavaScript**
   - 若伺服器設定禁止 `unsafe-inline` 的嚴格 CSP，`<head>` 中的防閃爍腳本與強調色樣式可能被阻擋。
   - 瀏覽器停用 JavaScript 時，文章正文與基本連結仍可正常閱讀，但行動端下拉選單、三態外觀切換、閱讀進度條、代碼行號、站內搜尋與懶載入評論將無法互動。

---

## 致謝

誠摯感謝原主題作者的傑出作品：

* **[Yale Ling](https://github.com/zoomyale)** — 原版 Ghost 中文主題 [Akira](https://github.com/zoomyale/akira) 作者
* **[Peter Amende](https://github.com/zutrinken)** — 經典 Ghost 主題 [Attila](https://github.com/zutrinken/attila) 作者

## License

本專案採用 [MIT License with No-Claude Clause](./LICENSE)。
