// Site-wide facts and navigation. Update contact details here only.

export const site = {
  name: 'South Brunswick Robotics',
  shortName: 'SB Robotics',
  /** Other names people search for. Used in the structured data. */
  alsoKnownAs: ['SB Robotics', 'SBHS Robotics', 'sbrobotics', 'South Brunswick High School Robotics', 'SB CREW', 'VEX Team 750'],
  organization: '750',
  school: 'South Brunswick High School',
  email: 'robotics@sbschools.org',
  address: {
    street: '750 Ridge Road',
    city: 'Monmouth Junction',
    state: 'NJ',
    zip: '08852',
  },
  founded: 2012,
  description:
    'We’re the VEX robotics club at South Brunswick High School (SBHS) in Monmouth Junction, NJ. Six V5 teams: 750S, 750B, 750C, 750R, 750E, and 750W.',
  credit: { name: 'Sammy', href: 'https://samuelasefa.vercel.app' },
};

// Codes from Google Search Console and Bing Webmaster Tools that prove the site
// is ours. Paste only the part inside content="…".
export const verification = { google: 'ZS9qT9Q0eaQe0GyUdbL14xlJrhSv3LWljfJ9KugIZxM', bing: '' };

// Every member gets a page at /roster/their-name. Add a name here (spelled the
// way it is in roster.json) to leave that person without one.
export const noMemberPage: string[] = [];

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Roster', href: '/roster' },
  { label: 'Awards', href: '/achievements' },
  { label: 'Competition', href: '/competition' },
  { label: 'Outreach', href: '/outreach' },
];

export const contactNav = { label: 'Contact us', href: '/contact' };

export const externalLinks = [
  { label: 'VEX Robotics', href: 'https://www.vexrobotics.com/' },
  { label: 'VEX Events', href: 'https://events.vex.com/' },
  { label: 'REC Foundation', href: 'https://recf.org/' },
];

// Instagram accounts: the club account and one per team, in SB CREW order.
export const instagram = {
  club: 'https://www.instagram.com/sbhs750/',
  teams: {
    '750S': 'https://www.instagram.com/750sentinels/',
    '750B': 'https://www.instagram.com/750blitz/',
    '750C': 'https://www.instagram.com/750cobras/',
    '750R': 'https://www.instagram.com/750royals/',
    '750E': 'https://www.instagram.com/750ember_vex/',
    '750W': 'https://www.instagram.com/750wolves/',
  } as Record<string, string>,
};

/** "https://www.instagram.com/750blitz/" → "@750blitz" */
export const instagramHandle = (url: string) => `@${url.split('/').filter(Boolean).pop()}`;

/** A team's official page on VEX Events. */
export const vexTeamUrl = (team: string) => `https://events.vex.com/teams/V5RC/${team}`;

export const eventUrl = (code: string) =>
  `https://events.vex.com/robot-competitions/vex-robotics-competition/${code}.html`;

export const mailto = (subject?: string) =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
