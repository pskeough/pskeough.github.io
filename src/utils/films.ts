import { getCollection } from 'astro:content';

// Every video, split into the groups shown on /films. The home page shows the first two.
export async function getFilmGroups() {
  const films = (await getCollection('films')).sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
  return {
    featured: films
      .filter((f) => f.data.featured !== undefined)
      .sort((a, b) => a.data.featured! - b.data.featured!),
    shortFilms: films.filter((f) => f.data.featured === undefined && f.data.kind === 'Adaptation'),
    more: films.filter((f) => f.data.featured === undefined && f.data.kind !== 'Adaptation'),
  };
}
