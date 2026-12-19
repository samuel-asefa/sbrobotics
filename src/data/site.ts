// Site-wide facts and navigation. Update contact details here only.

export const site = {
  name: 'South Brunswick Robotics',
  shortName: 'SB Robotics',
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
    'South Brunswick Robotics is the VEX V5 robotics program at South Brunswick High School in Monmouth Junction, New Jersey, competing as teams 750B, 750C, 750E, 750R, 750S, and 750W.',
  credit: { name: 'Sammy', href: 'https://samuelasefa.vercel.app' },
};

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

// Instagram accounts: the club account and one per team.
export const instagram = {
  club: 'https://www.instagram.com/sbhs750/',
  teams: {
    '750B': 'https://www.instagram.com/750blitz/',
    '750C': 'https://www.instagram.com/750cobras/',
    '750E': 'https://www.instagram.com/750ember_vex/',
    '750R': 'https://www.instagram.com/750royals/',
    '750S': 'https://www.instagram.com/750sentinels/',
    '750W': 'https://www.instagram.com/750wolves/',
  } as Record<string, string>,
};

/** "https://www.instagram.com/750blitz/" → "@750blitz" */
export const instagramHandle = (url: string) => `@${url.split('/').filter(Boolean).pop()}`;

export const eventUrl = (code: string) =>
  `https://events.vex.com/robot-competitions/vex-robotics-competition/${code}.html`;

export const mailto = (subject?: string) =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
