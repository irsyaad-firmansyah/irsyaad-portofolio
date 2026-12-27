import { getCollection } from 'astro:content';

// Hanya file dengan draft: false yang ikut di-build.
export async function getPublishedProjects() {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getPublishedWork() {
  const all = await getCollection('work', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}
