import { getCollection } from 'astro:content';

export async function getPosts() {
  const all = await getCollection('posts');
  return all
    .map(p => ({
      slug: p.data.slug ?? p.id,
      title: p.data.title,
      date: p.data.date.toISOString().slice(0, 10),
      category: p.data.category,
      oldPath: p.data.oldPath,
      entry: p,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}
