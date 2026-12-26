// Structured data (schema.org JSON-LD) and link-preview images. Search engines
// read this to work out who we are, who is on each team, and when our
// tournament is. Everything comes from src/data, so it stays in step with the pages.

import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { eventUrl, instagram, site, vexTeamUrl } from '../data/site';
import { latestRosterSeason, memberPath, rosterSeasons, seasonLabel, teamName, teamPath, teamsForSeason } from './data';

type Node = Record<string, unknown>;

export const absolute = (path: string) => new URL(path, import.meta.env.SITE).href;
const ORG = `${absolute('/')}#organization`;
const WEBSITE = `${absolute('/')}#website`;

export type ShareImage = { url: string; width: number; height: number };
/** A JPG for link previews, cropped around the people in the photo. 1200×630, or smaller if the photo is. */
export async function shareImage({ src, share = 'attention' }: { src: ImageMetadata; share?: string }): Promise<ShareImage> {
  const scale = Math.min(1, src.width / 1200, src.height / 630);
  const [width, height] = [Math.floor(1200 * scale), Math.floor(630 * scale)];
  const img = await getImage({ src, width, height, fit: 'cover', position: share, format: 'jpg', quality: 80 });
  return { url: absolute(img.src), width, height };
}

/** The whole photo as a JPG, for the image entries in the sitemap. */
export async function photoUrl(src: ImageMetadata) {
  return absolute((await getImage({ src, width: Math.min(1200, src.width), format: 'jpg', quality: 80 })).src);
}

const address = {
  '@type': 'PostalAddress',
  streetAddress: site.address.street,
  addressLocality: site.address.city,
  addressRegion: site.address.state,
  postalCode: site.address.zip,
  addressCountry: 'US',
};
const school = { '@type': 'HighSchool', name: site.school, alternateName: 'SBHS', address };
/** Short form, for pages that only need to point at the club. */
export const orgRef = { '@type': 'SportsOrganization', '@id': ORG, name: site.name, url: absolute('/') };

const teamLabel = (id: string, season = latestRosterSeason) => [id, teamName(season, id)].filter(Boolean).join(' ');

/** The club and the website. On every page. */
export const siteNodes = (): Node[] => [
  {
    '@type': 'WebSite',
    '@id': WEBSITE,
    url: absolute('/'),
    name: site.name,
    alternateName: site.alsoKnownAs,
    inLanguage: 'en-US',
    publisher: { '@id': ORG },
  },
  {
    '@type': ['SportsOrganization', 'EducationalOrganization'],
    '@id': ORG,
    name: site.name,
    alternateName: site.alsoKnownAs,
    url: absolute('/'),
    logo: { '@type': 'ImageObject', url: absolute('/SB-Robotics.png'), width: 512, height: 512 },
    image: absolute('/og-image.jpg'),
    description: site.description,
    foundingDate: String(site.founded),
    email: site.email,
    address,
    sport: 'VEX V5 Robotics Competition',
    knowsAbout: ['Robotics', 'VEX V5 Robotics Competition', 'STEM education', 'CAD', 'Programming', 'Engineering design'],
    parentOrganization: school,
    sameAs: [instagram.club],
    subOrganization: teamsForSeason(latestRosterSeason).map((t) => ({
      '@type': 'SportsTeam',
      '@id': `${absolute(teamPath(t.id))}#team`,
      name: teamLabel(t.id),
      url: absolute(teamPath(t.id)),
    })),
  },
];

export const breadcrumbNode = (trail: { name: string; path: string }[]): Node => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: absolute(c.path),
  })),
});

export function teamNode(id: string, image?: string, awards: string[] = []): Node {
  const members = teamsForSeason(latestRosterSeason).find((t) => t.id === id)?.members ?? [];
  const names = rosterSeasons.map((s) => teamName(s, id)).filter(Boolean);
  const name = teamLabel(id);
  return {
    '@type': 'SportsTeam',
    '@id': `${absolute(teamPath(id))}#team`,
    name,
    alternateName: [...new Set([id, `VEX ${id}`, ...names.flatMap((n) => [`${id} ${n}`, `${site.organization} ${n}`])])].filter((n) => n !== name),
    url: absolute(teamPath(id)),
    sport: 'VEX V5 Robotics Competition',
    image,
    memberOf: orgRef,
    location: school,
    sameAs: [instagram.teams[id], vexTeamUrl(id)].filter(Boolean),
    award: awards,
    athlete: members.map((m) => {
      const path = memberPath(m.name);
      return { '@type': 'Person', name: m.name, ...(path && { url: absolute(path) }) };
    }),
  };
}

export const personNode = (name: string, path: string, team?: { id: string; season: string }): Node => ({
  '@type': 'Person',
  '@id': `${absolute(path)}#person`,
  name,
  url: absolute(path),
  affiliation: orgRef,
  ...(team && {
    memberOf: {
      '@type': 'SportsTeam',
      '@id': `${absolute(teamPath(team.id))}#team`,
      name: teamLabel(team.id, team.season),
      url: absolute(teamPath(team.id)),
    },
  }),
});

export const faqNode = (questions: { q: string; a: string }[]): Node => ({
  '@type': 'FAQPage',
  mainEntity: questions.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

type HostedEvent = (typeof import('./data').hostedEvents)[number];
/** A tournament we host. `start` and `end` are full ISO times with the UTC offset. */
export const tournamentNode = (e: HostedEvent, start: string, end: string, images: string[]): Node => ({
  '@type': 'SportsEvent',
  name: e.name,
  description: `${e.program} tournament for ${e.gradeLevel.toLowerCase()} teams at ${e.venue} in New Jersey, playing the ${seasonLabel(e.season)} game, ${e.game}.`,
  sport: e.program,
  startDate: start,
  endDate: end,
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: { '@type': 'Place', name: e.venue, address },
  image: images,
  url: absolute('/competition'),
  organizer: orgRef,
  sameAs: eventUrl(e.eventCode),
  ...(e.registration && {
    offers: {
      '@type': 'Offer',
      name: 'Team registration',
      price: e.registration.fee,
      priceCurrency: 'USD',
      url: eventUrl(e.eventCode),
      validFrom: e.registration.opens,
      validThrough: e.registration.deadline,
    },
  }),
});
