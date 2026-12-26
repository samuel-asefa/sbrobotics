// Photos used across the site, with alt text and captions in one place.
// Team photos come from each team's public Instagram account. Record the
// source post when you add a photo.

import states750B from '../assets/photos/2025-nj-states-750b.png';
import robot750B from '../assets/photos/2025-750b-robot-studio.jpg';
import team750B from '../assets/photos/2025-750b-team-sbhs.jpg';
import team750C from '../assets/photos/2026-750c-team.jpg';
import team750E from '../assets/photos/2026-750e-team.jpg';
import team750R from '../assets/photos/2025-750r-team.jpg';
import worlds750SSign from '../assets/photos/2026-worlds-750s-vex-sign.jpg';
import team750W from '../assets/photos/2026-750w-team-amaze.jpg';
import worlds750SBanner from '../assets/photos/2026-worlds-750s-st-louis-banner.jpg';
import worldsRobotNight from '../assets/photos/2026-worlds-750s-robot-night.jpg';
import sbhsAwards from '../assets/photos/2026-sbhs-tournament-awards.jpg';
import sbhsVikings from '../assets/photos/2026-sbhs-tournament-vikings-banner.jpg';
import excellence750C from '../assets/photos/2026-sbhs-tournament-750c-excellence.jpg';
import worldsDallas from '../assets/photos/2025-worlds-dallas.jpeg';
import tournamentCrowd2024 from '../assets/photos/2024-sbhs-tournament-crowd.jpg';
import tournamentMatch2024 from '../assets/photos/2024-sbhs-tournament-match.jpg';
import tournamentCommons2024 from '../assets/photos/2024-sbhs-tournament-commons.jpg';
import tournamentField2025 from '../assets/photos/2025-sbhs-tournament-field.jpg';
import tournament750CTeam2026 from '../assets/photos/2026-sbhs-tournament-750c-team.jpg';
import tournament750STeam2026 from '../assets/photos/2026-sbhs-tournament-750s-team.jpg';
import gpLibrary from '../assets/photos/girl-powered-library.png';
import gpWorkshop from '../assets/photos/girl-powered-workshop.png';

/** `share` is the crop for link previews: 'top', 'center', 'bottom', or leave it out to let the image library pick. */
type Photo = { src: ImageMetadata; alt: string; caption: string; position?: string; share?: string; source?: string };

/** One photo per team for the homepage team tiles. */
export const teamPhotos: Record<string, Photo> = {
  '750B': {
    src: team750B,
    alt: 'Members of 750B with their robot and award plaques in the South Brunswick High School gym.',
    caption: '750B at our tournament, Feb 2025',
    position: '50% 62%',
    source: 'https://www.instagram.com/750blitz/p/DGJPZ3mx03Z/',
  },
  '750C': {
    src: team750C,
    alt: 'Members of 750C standing together in a school gym in front of championship banners.',
    caption: '750C, Feb 2026',
    position: '50% 40%',
    share: 'center',
    source: 'https://www.instagram.com/750cobras/p/DVFtS6JjWgs/',
  },
  '750E': {
    src: team750E,
    alt: 'Members of 750E posing arm in arm in a school gym.',
    caption: '750E, Feb 2026',
    position: '50% 35%',
    share: 'top',
    source: 'https://www.instagram.com/750ember_vex/p/DVC3ZbEDK_U/',
  },
  '750R': {
    src: team750R,
    alt: 'Members of 750R holding an award in a gym during a tournament.',
    caption: '750R, Jan 2025',
    position: '50% 45%',
    source: 'https://www.instagram.com/750royals/p/DFTrO-ZOatP/',
  },
  '750S': {
    src: worlds750SSign,
    alt: 'Members of 750S with their robot in front of a large VEX Robotics sign at the 2026 World Championship.',
    caption: '750S at Worlds, Apr 2026',
    position: '50% 55%',
    source: 'https://www.instagram.com/750sentinels/p/DXsGzN1gXE2/',
  },
  '750W': {
    src: team750W,
    alt: 'Members of 750W holding their Amaze Award certificate in a gym.',
    caption: '750W, Feb 2026',
    position: '50% 40%',
    share: 'center',
    source: 'https://www.instagram.com/750wolves/p/DVEJvzPEfe7/',
  },
};

/** Girl Powered workshop photos. Both originals are small, so they're shown as a pair (PhotoPair). */
export const girlPowered = {
  photos: [
    {
      src: gpLibrary,
      alt: 'Middle school girls seated at tables in a school library during a Girl Powered workshop, with a presentation slide on a monitor in the foreground.',
    },
    {
      src: gpWorkshop,
      alt: 'Middle school students working on designs at tables in a school library during a Girl Powered workshop, with slides projected at the front of the room.',
    },
  ] as [{ src: ImageMetadata; alt: string }, { src: ImageMetadata; alt: string }],
  caption: 'Girl Powered workshops at South Brunswick middle schools',
};

export const photos = {
  worlds2026Banner: {
    src: worlds750SBanner,
    alt: 'Members of 750S standing under a “Welcome to St. Louis” banner at the 2026 VEX Robotics World Championship.',
    caption: '750S at the World Championship in St. Louis, April 2026',
    position: '50% 45%',
    source: 'https://www.instagram.com/750sentinels/p/DXsGzN1gXE2/',
  },
  worlds2026RobotNight: {
    src: worldsRobotNight,
    alt: '750S’s robot on a St. Louis street at night, with the Gateway Arch in the distance.',
    caption: '750S robot in St. Louis, April 2026',
    position: '50% 70%',
    source: 'https://www.instagram.com/750sentinels/p/DXsGzN1gXE2/',
  },
  robot750B: {
    src: robot750B,
    alt: '750B’s robot lit by a single spotlight in a dark room.',
    caption: '750B’s robot from the 2024–25 season',
    position: '50% 58%',
    source: 'https://www.instagram.com/750blitz/p/DJQbLgQRfK1/',
  },
  worlds2025Dallas: {
    src: worldsDallas,
    alt: 'A group of South Brunswick Robotics members standing outside the 2025 VEX Robotics World Championship beneath a banner that reads ‘Welcome to the largest robotics competition in the world’.',
    caption: 'SB Robotics members at the World Championship in Dallas, May 2025',
    position: '50% 0%',
  },
  sbhsAwards: {
    src: sbhsAwards,
    alt: '750S and 750C robots on a table with their Robot Skills Champion, Tournament Finalist, and Excellence Award certificates.',
    caption: '750S and 750C awards at our tournament, Feb 21, 2026',
    position: '50% 50%',
    source: 'https://www.instagram.com/750sentinels/p/DVHuEqPkc-s/',
  },
  sbhsVikings: {
    src: sbhsVikings,
    alt: 'Two robots in front of a “Welcome to SBHS, Home of the Vikings” banner at South Brunswick High School.',
    caption: 'Our tournament at South Brunswick High School, Feb 21, 2026',
    position: '50% 80%',
    source: 'https://www.instagram.com/750sentinels/p/DVHuEqPkc-s/',
  },
  excellence750C: {
    src: excellence750C,
    alt: '750C’s robot next to its Excellence Award certificate.',
    caption: '750C’s robot and Excellence Award, Feb 21, 2026',
    position: '50% 55%',
    share: 'center',
    source: 'https://www.instagram.com/750cobras/p/DVFtS6JjWgs/',
  },
} satisfies Record<string, Photo>;

/** Photos for tournaments we hosted, keyed by event code. */
/** Photos from the tournaments we host at SBHS, oldest first within each season. */
export const tournamentPhotos = {
  crowd2024: {
    src: tournamentCrowd2024,
    alt: 'A large crowd of students and families packed around the competition fields in the South Brunswick High School commons, some cheering, during our Over Under tournament.',
    caption: 'Our Over Under tournament, Feb 2024',
    position: '50% 62%',
    source: 'https://www.instagram.com/sbhs750/p/C3f1oyUuDBi/',
  },
  match2024: {
    src: tournamentMatch2024,
    alt: 'Drivers and spectators lined up around an Over Under field while two robots play a match, with the match timer projected behind them.',
    caption: 'A match at our Over Under tournament, Feb 2024',
    source: 'https://www.instagram.com/sbhs750/p/C3f1oyUuDBi/',
  },
  commons2024: {
    src: tournamentCommons2024,
    alt: 'Teams working at their pit tables in the South Brunswick High School commons during our Over Under tournament.',
    caption: 'Team pits in the SBHS commons, Feb 2024',
    source: 'https://www.instagram.com/sbhs750/p/C3f1oyUuDBi/',
  },
  field2025: {
    src: tournamentField2025,
    alt: 'A High Stakes field set up on the South Brunswick High School gym floor, with a robot on the field and students walking past carrying robots.',
    caption: 'A High Stakes field in the SBHS gym, Feb 2025',
    source: 'https://www.instagram.com/750blitz/p/DGJPZ3mx03Z/',
  },
  team750C2026: {
    src: tournament750CTeam2026,
    alt: 'The eight members of 750C in the South Brunswick High School gym, holding their Excellence Award certificates.',
    caption: '750C with the Excellence Award, Feb 2026',
    position: '50% 60%',
    source: 'https://www.instagram.com/750cobras/p/DVFtS6JjWgs/',
  },
  team750S2026: {
    src: tournament750STeam2026,
    alt: 'Members of 750S in the South Brunswick High School gym holding their Robot Skills Champion and Tournament Finalists certificates.',
    caption: '750S with their awards, Feb 2026',
    position: '50% 60%',
    source: 'https://www.instagram.com/750sentinels/p/DVHuEqPkc-s/',
  },
} satisfies Record<string, Photo>;

/**
 * One wide photo per team for the homepage hero slideshow.
 * `position` is the crop; `zoom` enlarges photos where the team is small in the frame,
 * and `light` brightens dark ones (1 = no change).
 */
export const heroPhotos: (Photo & { team: string; zoom?: number; light?: number })[] = [
  { team: '750S', ...tournamentPhotos.team750S2026, position: '50% 62%', light: 1.35 },
  {
    team: '750B',
    src: states750B,
    alt: 'Members of 750B in matching black 750 sweatshirts holding their robot and two trophies at the 2025 New Jersey State Championship at NJIT.',
    caption: '750B at the NJ State Championship, Mar 2025',
    position: '50% 14%',
  },
  { team: '750C', ...tournamentPhotos.team750C2026, position: '50% 60%', light: 1.3 },
  { team: '750R', ...teamPhotos['750R'], caption: '750R at a tournament, Jan 2025', position: '44% 72%', zoom: 1.4, light: 1.15 },
  { team: '750E', ...teamPhotos['750E'], position: '50% 0%', light: 1.75 },
  { team: '750W', ...teamPhotos['750W'], caption: '750W with the Amaze Award, Feb 2026', position: '50% 85%' },
];

/** Hero and results photos per hosted event, keyed by event code. */
export const eventPhotos: Record<string, { hero?: Photo; results?: Photo }> = {
  'VE-V5-27-66292': { hero: tournamentPhotos.crowd2024 },
  'RE-V5RC-25-0079': { hero: photos.sbhsVikings, results: photos.sbhsAwards },
};
