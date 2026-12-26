import type { APIRoute } from 'astro';
import {
  formatDate,
  getExcerpt,
  getPostSlug,
  getPublishedPosts,
} from '../themes/akira/utils/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const payload = posts.map((post) => ({
    title: post.data.title,
    url: `/blog/${getPostSlug(post)}/`,
    date: formatDate(post.data.pubDate),
    tags: post.data.tags,
    description: getExcerpt(post, 110),
  }));

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
