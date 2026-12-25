export const SITE = {
  title: 'Akira',
  description: '強調內容、專注中文排版體驗的 Astro 靜態博客主題。',
  author: 'xiang-fur',
  lang: 'zh-Hant',
  /** 頂欄左側主導航 */
  nav: [
    { label: '首頁', href: '/' },
    { label: '文章', href: '/blog/', matchPrefix: true },
    { label: '歸檔', href: '/archive/', matchPrefix: true },
    { label: '標籤', href: '/tags/', matchPrefix: true },
    { label: '關於', href: '/about/' },
  ],
  /** 頂欄右側社交連結（可留空或按需增減） */
  socials: [
    { label: 'GitHub', href: 'https://github.com/xiang-fur', icon: 'github' as const },
  ],
  /**
   * 評論配置（可選，預設關閉）
   * - disqusShortname: 填入你的 Disqus shortname
   * - gitalk: 填入 GitHub OAuth App 資訊後自動啟用「顯示評論」按鈕
   */
  comments: {
    disqusShortname: '',
    gitalk: null as null | {
      clientID: string;
      clientSecret: string;
      repo: string;
      owner: string;
      admin: string[];
      language?: string;
    },
  },
  /** 文章底部是否啟用原生分享 / 複製連結按鈕 */
  enableShare: true,
} as const;

export const SITE_TITLE = SITE.title;
export const SITE_DESCRIPTION = SITE.description;
export const SITE_AUTHOR = SITE.author;
export const SITE_LANG = SITE.lang;
