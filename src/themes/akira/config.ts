export interface NavItem {
  label: string;
  href: string;
  slug: string;
  matchPrefix?: boolean;
}

export interface SocialItem {
  label: string;
  href: string;
  /**
   * 支援原版 Akira 所有圖示 slug：
   * github | twitter | weibo | wechat | telegram | instagram | douban | xiaohongshu |
   * linkedin | facebook | reddit | gitlab | stackoverflow | dribbble | behance |
   * slack | steam | tumblr | podcast
   */
  slug: string;
}

export const SITE = {
  title: 'Akira',
  description: '強調內容、專注中文排版體驗的 Astro 靜態博客主題。',
  author: 'xiang-fur',
  authorAvatar: '',
  logo: '',
  coverImage: '',
  lang: 'zh-Hant',
  /** 對應原版 Akira custom.color_scheme: 'System' | 'Light' | 'Dark' */
  colorScheme: 'System' as 'System' | 'Light' | 'Dark',
  /** 淺色模式強調色（原版 Akira 預設 #e05431；zoomyale.com 使用 #15171A） */
  accentColor: '#e05431',
  /** 深色模式強調色（原版 Akira 預設 #ff6633） */
  darkAccentColor: '#ff6633',
  /** 每頁顯示文章數（對應原版 Akira posts_per_page: 8） */
  postsPerPage: 8,
  /** 對應原版 Akira custom.post_share: 'Native' | 'Default' | 'Disabled' */
  postShare: 'Native' as 'Native' | 'Default' | 'Disabled',
  /** 頂欄主導航（對應 Ghost Primary Navigation） */
  nav: [
    { label: '首頁', href: '/', slug: 'home' },
    { label: '歸檔', href: '/archive/', slug: 'archive', matchPrefix: true },
    { label: '標籤', href: '/tags/', slug: 'tags', matchPrefix: true },
    { label: '關於', href: '/about/', slug: 'about' },
  ] as NavItem[],
  /** 頂欄右側社交連結（對應 Ghost Secondary Navigation） */
  socials: [
    { label: 'GitHub', href: 'https://github.com/xiang-fur', slug: 'github' },
  ] as SocialItem[],
  /** 評論配置（可選，預設關閉） */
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
};

export const SITE_TITLE = SITE.title;
export const SITE_DESCRIPTION = SITE.description;
export const SITE_AUTHOR = SITE.author;
export const SITE_LANG = SITE.lang;
