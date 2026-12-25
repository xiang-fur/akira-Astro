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

---

## 安裝主題

本倉庫僅包含**獨立主題檔案**，可直接套用到任何標準 Astro（純靜態輸出）專案中：

### 1. 安裝所需整合

在你的 Astro 專案根目錄執行：

```bash
npm install @astrojs/mdx @astrojs/rss @astrojs/sitemap
```

### 2. 複製主題檔案

下載或複製本倉庫中的 `public/` 與 `src/` 目錄覆蓋到你的 Astro 專案中：

```text
public/
└── assets/               # 原版 Akira CSS、Han.css、字體與互動腳本
src/
├── components/           # BaseHead、Header、Footer、PostCard、Pagination、SearchModal、Icon 等
├── layouts/              # BaseLayout、BlogPost
├── pages/                # 首頁、分頁、文章、歸檔、標籤、關於、404、RSS、搜尋索引
├── styles/               # astro-compat.css（Shiki 雙主題與搜尋視窗適配）
├── utils/                # posts.ts（排序、摘要、閱讀時長、分組）
├── consts.ts             # 主題設定入口
└── content.config.ts     # Content Collections Schema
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

所有主題選項集中在 `src/consts.ts`：

* **站點資訊**：`title`、`description`、`author`、`authorAvatar`、`logo`、`coverImage`、`lang`
* **外觀與強調色**：
  * `colorScheme`：`'System'`（預設，頁尾顯示三態切換按鈕）、`'Light'` 或 `'Dark'`
  * `accentColor`：淺色模式強調色（預設 `#e05431`）
  * `darkAccentColor`：深色模式強調色（預設 `#ff6633`）
* **分頁與分享**：`postsPerPage`（預設 `8`）、`postShare`（`'Native'` / `'Default'` / `'Disabled'`）
* **主導航**：在 `nav` 陣列中增減頁面連結

### 社交帳號圖示配置

在 `src/consts.ts` 的 `socials` 陣列中填寫 `label`、`href` 與 `slug`，完整支援原版 Akira 圖示集：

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

在 `src/consts.ts` 的 `comments` 中填入設定後，文章頁會自動顯示「展示評論」按鈕（點擊時才載入外部腳本）：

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

## 致謝

誠摯感謝原主題作者的傑出作品：

* **[Yale Ling](https://github.com/zoomyale)** — 原版 Ghost 中文主題 [Akira](https://github.com/zoomyale/akira) 作者
* **[Peter Amende](https://github.com/zutrinken)** — 經典 Ghost 主題 [Attila](https://github.com/zutrinken/attila) 作者

## License

本專案採用 [MIT License with No-Claude Clause](./LICENSE)。
