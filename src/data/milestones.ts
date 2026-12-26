// Every year an SB team won an award at the New Jersey state championship
// or qualified for the VEX Robotics World Championship. Add a year only with
// an official source. `state` and `worlds` hold VEX Events codes.

export type Milestone = {
  year: number;
  /** Awards at the state championship, grouped by team. */
  awards?: { team: string; won: string[] }[];
  worlds?: { teams: string[]; place: string; note?: string; event?: string };
  /** Event code of the state championship. */
  state?: string;
  press?: { label: string; href: string };
};

export const milestones: Milestone[] = [
  {
    year: 2013,
    awards: [{ team: '750C', won: ['Excellence Award'] }],
    state: 'RE-VRC-13-9193',
    worlds: { teams: ['750C'], place: 'Anaheim, CA', note: 'Qualified through the Excellence Award' },
    press: { label: 'The Sun, Feb 27, 2013', href: 'https://thesunpapers.com/2013/02/27/east-robotics-team-crowned-state-champions-yet-again/' },
  },
  {
    year: 2014,
    awards: [{ team: '750R', won: ['Judges Award'] }],
    state: 'RE-VRC-14-0185',
  },
  {
    year: 2015,
    awards: [
      { team: '750E', won: ['Robot Skills Champion', 'Tournament Semifinalists'] },
      { team: '750C', won: ['Think Award'] },
    ],
    state: 'RE-VRC-15-1529',
    worlds: { teams: ['750E'], place: 'Louisville, KY', event: 'RE-VRC-15-1717' },
  },
  {
    year: 2016,
    awards: [
      { team: '750C', won: ['Tournament Champions', 'Robot Skills 2nd Place'] },
      { team: '750W', won: ['Tournament Champions', 'Innovate Award'] },
      { team: '750E', won: ['Create Award'] },
    ],
    state: 'RE-VRC-16-3554',
    worlds: { teams: ['750C', '750W'], place: 'Louisville, KY', event: 'RE-VRC-16-3279' },
  },
  {
    year: 2018,
    awards: [{ team: '750W', won: ['Robot Skills 2nd Place'] }],
    state: 'RE-VRC-17-3473',
  },
  {
    year: 2019,
    awards: [
      { team: '750E', won: ['Tournament Finalists', 'Amaze Award'] },
      { team: '750W', won: ['Judges Award'] },
    ],
    state: 'RE-VRC-19-7004',
    worlds: { teams: ['750E', '750R'], place: 'Louisville, KY', event: 'RE-VRC-18-6082' },
  },
  {
    year: 2020,
    awards: [{ team: '750S', won: ['Design Award'] }],
    state: 'RE-VRC-19-1286',
    worlds: { teams: ['750S'], place: 'Qualified', note: 'Event canceled because of COVID-19' },
  },
  {
    year: 2023,
    awards: [{ team: '750B', won: ['Robot Skills Champion', 'Tournament Finalists'] }],
    state: 'RE-VRC-22-0654',
    worlds: { teams: ['750B'], place: 'Dallas, TX', event: 'RE-VRC-22-9725' },
  },
  {
    year: 2025,
    awards: [
      { team: '750B', won: ['Tournament Finalists', 'Think Award'] },
      { team: '750C', won: ['Sportsmanship Award'] },
    ],
    state: 'RE-V5RC-24-9258',
    worlds: { teams: ['750B'], place: 'Dallas, TX', event: 'RE-V5RC-24-8909' },
  },
  {
    year: 2026,
    awards: [{ team: '750B', won: ['Judges Award'] }],
    state: 'RE-V5RC-25-2959',
    worlds: { teams: ['750S'], place: 'St. Louis, MO', note: 'Qualified through robot skills', event: 'RE-V5RC-26-4025' },
  },
];

/** Years an SB team earned a place at Worlds. */
export const worldsYears = milestones.filter((m) => m.worlds).map((m) => m.year);
