// Lists every page for search engines, with the main photos on each one.
// Add new top-level pages to `pages`. Team and member pages add themselves.
import type { APIRoute } from 'astro';
import { eventPhotos, girlPowered, heroPhotos, photos, teamPhotos, tournamentPhotos } from '../data/photos';
import { hostedEvents, latestRosterSeason, memberNames, memberPath, teamPath, teamsForSeason } from '../lib/data';
import { absolute, photoUrl } from '../lib/seo';

type Img = { src: ImageMetadata };
const upcoming = [...hostedEvents].sort((a, b) => b.date.localeCompare(a.date))[0];

const pages: { path: string; images?: Img[] }[] = [
  { path: '/', images: [...heroPhotos, photos.worlds2026Banner, photos.worlds2025Dallas] },
  { path: '/about', images: [photos.robot750B] },
  { path: '/roster' },
  { path: '/achievements', images: [photos.excellence750C, photos.sbhsAwards, photos.worlds2026RobotNight] },
  { path: '/competition', images: [eventPhotos[upcoming.eventCode]?.hero, ...Object.values(tournamentPhotos)].filter((p): p is NonNullable<typeof p> => !!p) },
  { path: '/outreach', images: girlPowered.photos },
  { path: '/contact' },
  ...teamsForSeason(latestRosterSeason).map((t) => ({ path: teamPath(t.id), images: teamPhotos[t.id] ? [teamPhotos[t.id]] : [] })),
  ...memberNames().map((n) => ({ path: memberPath(n)! })),
];

export const GET: APIRoute = async () => {
  const urls = await Promise.all(
    pages.map(async ({ path, images = [] }) => {
      const found = [...new Set(await Promise.all(images.map((p) => photoUrl(p.src))))];
      return `<url><loc>${absolute(path)}</loc>${found.map((u) => `<image:image><image:loc>${u}</image:loc></image:image>`).join('')}</url>`;
    }),
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
