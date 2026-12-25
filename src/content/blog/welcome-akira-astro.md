---
title: 歡迎使用 Akira-Astro
pubDate: 2026-12-25
description: 一款專注內容與中文排版的 Astro 靜態博客主題，支援三態主題切換、即時站內搜尋、閱讀進度條與雙庫部署工作流。
tags:
  - Astro
  - 主題
  - 排版
featured: true
draft: false
---

**Akira-Astro** 是經典 Ghost 中文主題 [Akira](https://github.com/zoomyale/akira) 的 Astro 移植版本，延續了強調內容、克制留白與舒適中文閱讀的排版傳統。

> 好的閱讀體驗，會讓文字自然成為畫面的主角。

## 主要交互體驗

- **三態外觀切換**：在頁尾點擊按鈕即可在「跟隨系統 / 深色模式 / 淺色模式」間自由切換，並以 `localStorage` 持久化避免載入閃爍。
- **即時站內搜尋**：點擊頂欄放大鏡或按下快捷鍵 `Ctrl/Cmd + K`，即可打開原生對話框檢索標題、摘要與標籤。
- **閱讀進度條與時間估算**：文章頂部提供流暢的進度條，並針對中英文混排自動估算閱讀時間。
- **移動端抽屜導航**：小螢幕下自動切換為側滑選單與置頂控制列，支援 `Esc` 關閉。

*這段文字展示了 Akira 標誌性的中文著重號樣式。*

## 代碼高亮範例

```js
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://example.com',
  output: 'static',
  integrations: [mdx(), sitemap()],
});
```

所有設定集中在 `src/consts.ts`，你可以自由調整標題、簡介、導航欄、社交圖示與評論系統（Disqus / Gitalk）。
