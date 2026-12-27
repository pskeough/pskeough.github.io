import { getCollection } from 'astro:content';

// The two groups of listed videos, in the order they appear on /films and the home page.
export async function getFilmGroups() {
  const films = (await getCollection('films', (f) => f.data.listed)).sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );
  const place = (f: (typeof films)[number]) => f.data.order ?? Infinity;
  return {
    experiments: films
      .filter((f) => f.data.kind === 'Experiment')
      .sort((a, b) => (place(a) === place(b) ? 0 : place(a) - place(b))),
    shortFilms: films.filter((f) => f.data.kind === 'Adaptation'),
  };
}
