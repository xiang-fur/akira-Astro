import type { AstroIntegration } from 'astro';

export interface NavItem {
  label: string;
  href: string;
  slug: string;
  matchPrefix?: boolean;
}

export interface SocialItem {
  label: string;
  href: string;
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

export interface AkiraCommentsConfig {
  disqusShortname: string;
  gitalk: GitalkConfig | null;
}

export interface AkiraSiteConfig {
  title: string;
  description: string;
  author: string;
  authorAvatar: string;
  logo: string;
  coverImage: string;
  lang: string;
  colorScheme: 'System' | 'Light' | 'Dark';
  accentColor: string;
  darkAccentColor: string;
  postsPerPage: number;
  postShare: 'Native' | 'Default' | 'Disabled';
  nav: NavItem[];
  socials: SocialItem[];
  comments: AkiraCommentsConfig;
}

export type AkiraSiteOptions = Partial<
  Omit<AkiraSiteConfig, 'comments'> & {
    comments?: Partial<AkiraCommentsConfig>;
  }
>;

export interface AkiraComponentOverrides {
  BaseHead?: string;
  Header?: string;
  Footer?: string;
  PostCard?: string;
  Pagination?: string;
  SearchModal?: string;
}

export interface AkiraRouteToggle {
  home?: boolean;
  notFound?: boolean;
  about?: boolean;
  archive?: boolean;
  blog?: boolean;
  blogPost?: boolean;
  page?: boolean;
  tags?: boolean;
  tag?: boolean;
  rss?: boolean;
  search?: boolean;
}

export interface AkiraOptions extends AkiraSiteOptions {
  /** Override built-in theme components with paths relative to project root */
  components?: AkiraComponentOverrides;
  /** Explicitly disable specific injected routes by setting them to false */
  routes?: AkiraRouteToggle;
}

export declare function akira(options?: AkiraOptions): AstroIntegration;
export default akira;
