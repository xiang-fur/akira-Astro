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
   * 支援的社交圖示 slug：
   * github | x (相容 twitter) | telegram | instagram | threads | mastodon |
   * bluesky | tiktok | youtube | globe | mail | douban | xiaohongshu (xhs / rednote) |
   * linkedin | facebook | weibo | wechat | reddit | gitlab | stackoverflow |
   * dribbble | behance | slack | steam | tumblr | podcast
   */
  slug: string;
}

export interface GitalkConfig {
  clientID: string;
  clientSecret: string;
  repo: string;
  owner: string;
  admin: string[];
  language?: string;
}

export interface AkiraSiteConfig {
  title: string;
  description: string;
  author: string;
  authorAvatar: string;
  logo: string;
  coverImage: string;
  lang: string;
  /** 對應原版 Akira custom.color_scheme: 'System' | 'Light' | 'Dark' */
  colorScheme: 'System' | 'Light' | 'Dark';
  /** 淺色模式強調色（原版 Akira 預設 #e05431；zoomyale.com 使用 #15171A） */
  accentColor: string;
  /** 深色模式強調色（原版 Akira 預設 #ff6633） */
  darkAccentColor: string;
  /** 每頁顯示文章數（對應原版 Akira posts_per_page: 8） */
  postsPerPage: number;
  /** 對應原版 Akira custom.post_share: 'Native' | 'Default' | 'Disabled' */
  postShare: 'Native' | 'Default' | 'Disabled';
  /** 頂欄主導航（對應 Ghost Primary Navigation） */
  nav: NavItem[];
  /** 頂欄右側社交連結（對應 Ghost Secondary Navigation） */
  socials: SocialItem[];
  /** 評論配置（可選，預設關閉） */
  comments: {
    disqusShortname: string;
    gitalk: GitalkConfig | null;
  };
}

/**
 * 主題預設配置（當專案根目錄的 src/consts.ts 未提供對應條目時自動回退至此處）。
 */
export const THEME_DEFAULTS: AkiraSiteConfig = {
  title: 'Akira',
  description: '強調內容、專注中文排版體驗的 Astro 靜態博客主題。',
  author: 'xiang-fur',
  authorAvatar: '',
  logo: '',
  coverImage: '',
  lang: 'zh-Hant',
  colorScheme: 'System',
  accentColor: '#e05431',
  darkAccentColor: '#ff6633',
  postsPerPage: 8,
  postShare: 'Native',
  nav: [
    { label: '首頁', href: '/', slug: 'home' },
    { label: '歸檔', href: '/archive/', slug: 'archive', matchPrefix: true },
    { label: '標籤', href: '/tags/', slug: 'tags', matchPrefix: true },
    { label: '關於', href: '/about/', slug: 'about' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/xiang-fur', slug: 'github' },
  ],
  comments: {
    disqusShortname: '',
    gitalk: null,
  },
};

import pluginConfig from 'virtual:akira/config';
import userConstsModule from 'virtual:akira/user-consts';

interface AstroConstsModule {
  SITE_TITLE?: string;
  SITE_DESCRIPTION?: string;
  SITE_AUTHOR?: string;
  SITE_AUTHOR_AVATAR?: string;
  SITE_LOGO?: string;
  SITE_COVER_IMAGE?: string;
  SITE_LANG?: string;
  SITE?: Partial<
    Omit<AkiraSiteConfig, 'comments'> & {
      comments?: Partial<AkiraSiteConfig['comments']>;
    }
  >;
}

/**
 * 合併順序：
 * 1. astro.config.mjs 中傳入 akira({ ... }) 的顯式選項
 * 2. Astro 專案根目錄 src/consts.{ts,js,mjs}（支援 SITE 物件與預設 SITE_* 常數）
 * 3. 主題內建 THEME_DEFAULTS
 */
const userConsts: AstroConstsModule =
  (userConstsModule as AstroConstsModule) ?? {};
const userSite = userConsts.SITE ?? {};
const opts = (pluginConfig as AstroConstsModule['SITE']) ?? {};

export const SITE: AkiraSiteConfig = {
  title:
    opts.title ?? userSite.title ?? userConsts.SITE_TITLE ?? THEME_DEFAULTS.title,
  description:
    opts.description ??
    userSite.description ??
    userConsts.SITE_DESCRIPTION ??
    THEME_DEFAULTS.description,
  author:
    opts.author ??
    userSite.author ??
    userConsts.SITE_AUTHOR ??
    THEME_DEFAULTS.author,
  authorAvatar:
    opts.authorAvatar ??
    userSite.authorAvatar ??
    userConsts.SITE_AUTHOR_AVATAR ??
    THEME_DEFAULTS.authorAvatar,
  logo:
    opts.logo ?? userSite.logo ?? userConsts.SITE_LOGO ?? THEME_DEFAULTS.logo,
  coverImage:
    opts.coverImage ??
    userSite.coverImage ??
    userConsts.SITE_COVER_IMAGE ??
    THEME_DEFAULTS.coverImage,
  lang:
    opts.lang ?? userSite.lang ?? userConsts.SITE_LANG ?? THEME_DEFAULTS.lang,
  colorScheme:
    opts.colorScheme ?? userSite.colorScheme ?? THEME_DEFAULTS.colorScheme,
  accentColor:
    opts.accentColor ?? userSite.accentColor ?? THEME_DEFAULTS.accentColor,
  darkAccentColor:
    opts.darkAccentColor ??
    userSite.darkAccentColor ??
    THEME_DEFAULTS.darkAccentColor,
  postsPerPage:
    opts.postsPerPage ?? userSite.postsPerPage ?? THEME_DEFAULTS.postsPerPage,
  postShare: opts.postShare ?? userSite.postShare ?? THEME_DEFAULTS.postShare,
  nav: opts.nav ?? userSite.nav ?? THEME_DEFAULTS.nav,
  socials: opts.socials ?? userSite.socials ?? THEME_DEFAULTS.socials,
  comments: {
    disqusShortname:
      opts.comments?.disqusShortname ??
      userSite.comments?.disqusShortname ??
      THEME_DEFAULTS.comments.disqusShortname,
    gitalk:
      opts.comments?.gitalk !== undefined
        ? opts.comments.gitalk
        : userSite.comments?.gitalk !== undefined
          ? userSite.comments.gitalk
          : THEME_DEFAULTS.comments.gitalk,
  },
};

export const SITE_TITLE = SITE.title;
export const SITE_DESCRIPTION = SITE.description;
export const SITE_AUTHOR = SITE.author;
export const SITE_LANG = SITE.lang;
