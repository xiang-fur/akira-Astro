import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

/**
 * 獲取所有已發布文章（過濾 draft: true），並按 pubDate 倒序排列。
 */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
}

/**
 * 獲取用於 URL 路徑的標準 slug。
 */
export function getPostSlug(post: BlogPost): string {
  return post.id.replace(/\.(md|mdx)$/i, '');
}

/**
 * 格式化日期為 YYYY-MM-DD。
 */
export function formatDate(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 格式化月日為 MM-DD。
 */
export function formatMonthDay(date: Date): string {
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${month}-${day}`;
}

/**
 * 估算文章閱讀時間（兼顧中文字符與英文單詞）。
 */
export function getReadingTimeMinutes(body?: string): number {
  const text = (body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .trim();
  if (!text) return 1;
  const cjkChars = (text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) ?? []).length;
  const nonCjkWords = text
    .replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.ceil(cjkChars / 320 + nonCjkWords / 200);
  return Math.max(1, minutes);
}

/**
 * 優先使用 Frontmatter 中的 description；否則提取簡短純文字摘要。
 */
export function getExcerpt(post: BlogPost, maxLength = 120): string {
  if (post.data.description?.trim()) {
    return post.data.description.trim();
  }
  const raw = post.body ?? '';
  const plain = raw
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_~|-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (plain.length <= maxLength) return plain;
  return `${plain.slice(0, maxLength).trimEnd()}…`;
}

/**
 * 統計所有標籤及其對應文章數。
 */
export function getAllTags(posts: BlogPost[]): Array<{ tag: string; count: number }> {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'zh-Hant'));
}

/**
 * 按年份分組文章（年份降序）。
 */
export function groupPostsByYear(
  posts: BlogPost[]
): Array<{ year: number; posts: BlogPost[] }> {
  const groups = new Map<number, BlogPost[]>();
  for (const post of posts) {
    const year = post.data.pubDate.getUTCFullYear();
    const list = groups.get(year) ?? [];
    list.push(post);
    groups.set(year, list);
  }
  return [...groups.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([year, yearPosts]) => ({ year, posts: yearPosts }));
}
