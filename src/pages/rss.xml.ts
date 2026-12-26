import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../themes/akira/config';
import { getExcerpt, getPostSlug, getPublishedPosts } from '../themes/akira/utils/posts';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? 'https://example.com',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: getExcerpt(post, 180),
      link: `/blog/${getPostSlug(post)}/`,
    })),
    customData: `<language>${SITE.lang}</language>`,
  });
}
