// Helpers that turn the JSON files in src/data into page-ready data.
// Every number shown on the site is computed here from those files,
// so updating the JSON updates the counts everywhere.

import rosterJson from '../data/roster.json';
import achievementsJson from '../data/achievements.json';
import seasonsJson from '../data/seasons.json';
import hostedJson from '../data/hostedEvents.json';
import recordsJson from '../data/records.json';
import { eventUrl, noMemberPage } from '../data/site';
import { milestones } from '../data/milestones';

export type Member = { name: string; role: string };
// A season holds divisions of teams, plus an optional "leadership" list for
// club roles that were announced without a team.
type RosterSeason = { leadership?: Member[] } & Record<string, Record<string, { members: Member[] }> | Member[] | undefined>;
type RosterFile = Record<string, RosterSeason>;
type AwardRow = { award: string; team: string };
type Competition = {
  date: string;
  endDate?: string;
  name: string;
  location: string;
  eventCode: string;
  hosted?: boolean;
  awards: AwardRow[];
};
type AchievementsFile = Record<string, { competitions: Competition[] }>;
type Milestone = {
  date: string;
  endDate?: string;
  name: string;
  location: string;
  eventCode: string;
  teams: string[];
  summary: string;
};
type SeasonMeta = {
  label: string;
  game: string;
  teamNames: Record<string, string>;
  milestones: Milestone[];
  /** true when only leadership (not full teams) is on record for the season */
  partialRoster?: boolean;
  rosterNote?: string;
};

const roster = rosterJson as RosterFile;
const achievements = achievementsJson as AchievementsFile;
const seasons = seasonsJson as Record<string, SeasonMeta>;
export const hostedEvents = hostedJson as Array<{
  season: string;
  name: string;
  game: string;
  date: string;
  eventCode: string;
  venue: string;
  address: string;
  program: string;
  format: string;
  gradeLevel: string;
  capacity: number | null;
  skills: boolean | null;
  judging?: string;
  /** Who to email about it, from the VEX Events listing. The club's email if left out. */
  contact?: string;
  /** Only for upcoming events. Dates are ISO; fee is in US dollars. */
  registration?: { priorityOpens?: string; opens: string; deadline: string; fee: number; maxPerOrganization?: number };
  /** The last count from VEX Events. The page shows it until api/signups.js has a newer one. */
  signedUp?: { teams: number; asOf: string };
  /** In order. lane: what it runs alongside (the main event if left out); place: a spot on the map, from venue.ts. */
  schedule: { time: string; item: string; note?: string; lane?: 'skills' | 'food'; place?: string; break?: boolean }[];
  /** qualifies: what the award qualifies for, null if nothing, omitted if not known yet. */
  awardsOffered: { award: string; qualifies?: string | null }[];
}>;

/* ---------- Seasons ---------- */

const byYearDesc = (a: string, b: string) => b.localeCompare(a);

/** "2025" → "2024–25" */
export function seasonLabel(key: string): string {
  if (seasons[key]?.label) return seasons[key].label;
  const y = parseInt(key, 10);
  return `${y - 1}–${String(y).slice(2)}`;
}
export const seasonGame = (key: string) => seasons[key]?.game ?? '';
export const seasonMeta = (key: string) => seasons[key];
export const teamName = (season: string, team: string) => seasons[season]?.teamNames?.[team] ?? '';

export const rosterSeasons = Object.keys(roster).sort(byYearDesc);
export const awardSeasons = Object.keys(achievements).sort(byYearDesc);
export const isPartialRoster = (season: string) => !!seasons[season]?.partialRoster;
export const rosterNote = (season: string) => seasons[season]?.rosterNote ?? '';
/** Newest season with full team lists (partial, leadership-only seasons are skipped). */
export const latestRosterSeason = rosterSeasons.find((s) => !isPartialRoster(s)) ?? rosterSeasons[0];

/* ---------- Roster ---------- */

// The team letters spell SB CREW, so that's the order everywhere on the site.
const TEAM_ORDER = ['750S', '750B', '750C', '750R', '750E', '750W'];
const sortTeams = (a: string, b: string) => {
  const ia = TEAM_ORDER.indexOf(a);
  const ib = TEAM_ORDER.indexOf(b);
  if (ia === -1 && ib === -1) return a.localeCompare(b);
  if (ia === -1) return 1;
  if (ib === -1) return -1;
  return ia - ib;
};

// Sort order for roles. Anything not listed (e.g. workshop leads) sits
// after Vice-Captain and before Member.
const ROLE_ORDER = [
  'President',
  'Co-President',
  'Vice-President',
  'Captain',
  'Co-Captain',
  'Vice-Captain',
  'Overall Workshop Lead',
  'Build Workshop Lead',
  'Notebook Workshop Lead',
  'Programming Workshop Lead',
  'VLA Representative',
];
const roleRank = (role: string) => {
  if (role === 'Member') return ROLE_ORDER.length + 1;
  const i = ROLE_ORDER.indexOf(role);
  return i === -1 ? ROLE_ORDER.length : i;
};
/** Club-wide roles (as opposed to team roles like Captain). */
export const isClubRole = (role: string) => /President|Workshop Lead|VLA Representative/i.test(role);

/** Every season each person is on a team, oldest first. */
const seasonsOnTeam = new Map<string, number[]>();
for (const season of [...rosterSeasons].reverse())
  for (const group of Object.values(roster[season])) {
    if (!group || Array.isArray(group)) continue;
    for (const m of Object.values(group).flatMap((t) => t.members)) {
      const mine = seasonsOnTeam.get(m.name) ?? [];
      if (!mine.includes(Number(season))) seasonsOnTeam.set(m.name, [...mine, Number(season)]);
    }
  }
const firstRoster = Number(rosterSeasons.at(-1));
/** People who joined after the rest of their grade, and by how many years, so they're listed with their grade. */
const joinedLater: Record<string, number> = { 'Ram Viswanathan': 1, 'Rohan Kunala': 1 };

/**
 * How many years someone had been on the team in a season, counting that season.
 * People in our oldest roster may have joined before it, so theirs is counted
 * back from their last season, which is senior year (year four).
 */
function yearsOnTeam(name: string, season: string): number {
  const mine = seasonsOnTeam.get(name)!;
  if (mine[0] === firstRoster) return 4 - (mine.at(-1)! - Number(season));
  return mine.filter((s) => s <= Number(season)).length + (joinedLater[name] ?? 0);
}

const lastName = (name: string) => name.trim().split(/\s+/).at(-1)!;

/** Leaders first, by role. Then everyone else by years on the team (most first), then last name. */
const sortMembers = (season: string) => (a: Member, b: Member) => {
  const byRole = roleRank(a.role) - roleRank(b.role);
  if (byRole || a.role !== 'Member') return byRole;
  return (
    yearsOnTeam(b.name, season) - yearsOnTeam(a.name, season) ||
    lastName(a.name).localeCompare(lastName(b.name)) ||
    a.name.localeCompare(b.name)
  );
};

export type Team = {
  id: string;
  letter: string;
  division: string;
  members: Member[];
  leaders: Member[];
};

export function teamsForSeason(season: string): Team[] {
  const divisions = roster[season] ?? {};
  const teams: Team[] = [];
  for (const [division, group] of Object.entries(divisions)) {
    if (division === 'leadership' || !group || Array.isArray(group)) continue;
    for (const [id, data] of Object.entries(group)) {
      const members = [...data.members].sort(sortMembers(season));
      teams.push({
        id,
        letter: id.replace(/^\d+/, ''),
        division,
        members,
        leaders: members.filter((m) => m.role !== 'Member'),
      });
    }
  }
  return teams.sort((a, b) => sortTeams(a.id, b.id));
}

/** Everyone listed in a season, including club officers without a team. */
export function memberCount(season: string): number {
  const names = [...teamsForSeason(season).flatMap((t) => t.members), ...seasonLeadership(season)].map((m) => m.name);
  return new Set(names).size;
}

/** Club roles announced without a team in a season. */
export const seasonLeadership = (season: string): Member[] => roster[season]?.leadership ?? [];

/** Club leadership in a season: presidents, workshop leads, etc. Team is '' when none was given. */
export function officers(season: string) {
  const onTeams = teamsForSeason(season).flatMap((t) =>
    t.members.filter((m) => isClubRole(m.role)).map((m) => ({ ...m, team: t.id })),
  );
  const noTeam = seasonLeadership(season).map((m) => ({ ...m, team: '' }));
  return [...onTeams, ...noTeam].sort((a, b) => roleRank(a.role) - roleRank(b.role));
}

/** Every season/team/role a person appears in (team is '' for club-only roles). */
export function memberHistory(name: string) {
  const out: { season: string; team: string; role: string }[] = [];
  for (const season of rosterSeasons) {
    for (const t of teamsForSeason(season)) {
      const m = t.members.find((x) => x.name === name);
      if (m) out.push({ season, team: t.id, role: m.role });
    }
    for (const m of seasonLeadership(season)) {
      if (m.name === name) out.push({ season, team: '', role: m.role });
    }
  }
  return out;
}

/* ---------- Page addresses ---------- */

const slug = (text: string) =>
  text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
export const teamPath = (team: string) => `/teams/${team.toLowerCase()}`;
/** "Samuel Asefa" → "/roster/samuel-asefa", or undefined if they have no page. */
export const memberPath = (name: string) => (noMemberPage.includes(name) ? undefined : `/roster/${slug(name)}`);
/** Everyone in roster.json who has a page, newest season first. */
export const memberNames = () => [
  ...new Set(rosterSeasons.flatMap((s) => [...teamsForSeason(s).flatMap((t) => t.members), ...seasonLeadership(s)].map((m) => m.name))),
].filter((n) => memberPath(n));

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

/* ---------- Awards ----------
   Counting rule used everywhere: one "team award" = one team receiving
   one award at one event. Two alliance partners who both win
   Tournament Champions count as two team awards.                    */

export type AwardKind =
  | 'excellence'
  | 'champions'
  | 'finalists'
  | 'skills'
  | 'design'
  | 'innovate'
  | 'think'
  | 'amaze'
  | 'judges'
  | 'sportsmanship'
  | 'create'
  | 'build'
  | 'service'
  | 'semifinalists'
  | 'skills2'
  | 'other';

export function awardKind(name: string): AwardKind {
  const n = name.toLowerCase();
  if (n.includes('excellence')) return 'excellence';
  if (n.includes('tournament champion')) return 'champions';
  if (n.includes('semifinalist')) return 'semifinalists';
  if (n.includes('finalist')) return 'finalists';
  if (n.includes('skills')) return n.includes('champion') ? 'skills' : 'skills2';
  if (n.includes('design')) return 'design';
  if (n.includes('innovate')) return 'innovate';
  if (n.includes('think')) return 'think';
  if (n.includes('amaze')) return 'amaze';
  if (n.includes('judges')) return 'judges';
  if (n.includes('sportsmanship')) return 'sportsmanship';
  if (n.includes('create')) return 'create';
  if (n.includes('build')) return 'build';
  if (n.includes('service')) return 'service';
  return 'other';
}

/** Display order and one-line descriptions for the trophy case. */
export const AWARD_KINDS: { kind: AwardKind; label: string; blurb: string }[] = [
  { kind: 'excellence', label: 'Excellence Award', blurb: 'Best overall team. The top award at any VEX event.' },
  { kind: 'champions', label: 'Tournament Champions', blurb: 'Won the whole bracket.' },
  { kind: 'finalists', label: 'Tournament Finalists', blurb: 'Made it to the last match.' },
  { kind: 'skills', label: 'Robot Skills Champion', blurb: 'Top driver + auton score of the day.' },
  { kind: 'design', label: 'Design Award', blurb: 'For the notebook and the design process in it.' },
  { kind: 'innovate', label: 'Innovate Award', blurb: 'For a design idea that stood out.' },
  { kind: 'think', label: 'Think Award', blurb: 'Best programming at the event.' },
  { kind: 'amaze', label: 'Amaze Award', blurb: 'A robot that scored a lot and held up all day.' },
  { kind: 'judges', label: 'Judges Award', blurb: 'The judges’ pick for a team that stood out to them.' },
  { kind: 'build', label: 'Build Award', blurb: 'A robot that’s really well put together.' },
  { kind: 'create', label: 'Create Award', blurb: 'A creative way to play that year’s game.' },
  { kind: 'sportsmanship', label: 'Sportsmanship Award', blurb: 'For how the team treats everyone else there.' },
  { kind: 'skills2', label: 'Robot Skills 2nd Place', blurb: '' },
  { kind: 'semifinalists', label: 'Tournament Semifinalists', blurb: '' },
  { kind: 'service', label: 'Service Award', blurb: '' },
  { kind: 'other', label: 'Other awards', blurb: '' },
];

export type EventRecord = Competition & {
  season: string;
  url: string;
  teams: string[];
};

export type AwardRecord = AwardRow & {
  season: string;
  kind: AwardKind;
  date: string;
  eventName: string;
  eventCode: string;
};

export function allEvents(): EventRecord[] {
  return awardSeasons
    .flatMap((season) =>
      (achievements[season]?.competitions ?? []).map((c) => ({
        ...c,
        season,
        url: eventUrl(c.eventCode),
        teams: [...new Set(c.awards.map((a) => a.team))].sort(sortTeams),
      })),
    )
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function allAwards(): AwardRecord[] {
  return allEvents().flatMap((e) =>
    e.awards.map((a) => ({
      ...a,
      season: e.season,
      kind: awardKind(a.award),
      date: e.date,
      eventName: e.name,
      eventCode: e.eventCode,
    })),
  );
}

export function countByKind(records: AwardRecord[]) {
  const counts = new Map<AwardKind, number>();
  for (const r of records) counts.set(r.kind, (counts.get(r.kind) ?? 0) + 1);
  return counts;
}

export function awardsForTeam(team: string, season?: string) {
  return allAwards().filter((a) => a.team === team && (!season || a.season === season));
}

/** What one team won in one season, in trophy-case order, with repeat wins of an award grouped. */
export function seasonAwards(season: string, team: string) {
  const order = AWARD_KINDS.map((k) => k.kind);
  const out: { award: string; kind: AwardKind; events: { name: string; code: string; date: string }[] }[] = [];
  for (const a of awardsForTeam(team, season).sort((x, y) => order.indexOf(x.kind) - order.indexOf(y.kind))) {
    const event = { name: a.eventName, code: a.eventCode, date: a.date };
    const same = out.find((x) => x.award === a.award);
    if (same) same.events.push(event);
    else out.push({ award: a.award, kind: a.kind, events: [event] });
  }
  return out;
}

/** Years a team earned a spot at Worlds, newest first. */
export const worldsFor = (team: string) =>
  milestones.filter((m) => m.worlds?.teams.includes(team)).map((m) => m.year).reverse();
/** True if the team earned a spot at Worlds in that season. */
export const wentToWorlds = (season: string, team: string) =>
  milestones.some((m) => String(m.year) === season && m.worlds?.teams.includes(team));

export const awardTeams = () => [...new Set(allAwards().map((a) => a.team))].sort(sortTeams);
export const allTeamIds = () =>
  [...new Set([...rosterSeasons.flatMap((s) => teamsForSeason(s).map((t) => t.id)), ...awardTeams()])].sort(sortTeams);

/** Every season from the first award to the newest one, oldest first, with no gaps. */
export const awardSpan = (() => {
  const years = awardSeasons.map(Number);
  const first = Math.min(...years);
  return Array.from({ length: Math.max(...years) - first + 1 }, (_, i) => String(first + i));
})();
/** Oldest season a student on this year's teams could have been here for (four years of high school). */
export const currentStudentsFrom = String(Number(latestRosterSeason) - 3);
/** One team's awards in each season of awardSpan. `current` marks seasons today's students could have been part of. */
export function awardsBySeason(team: string) {
  const mine = awardsForTeam(team);
  return awardSpan.map((season) => {
    const won = mine.filter((a) => a.season === season);
    return { season, count: won.length, won, current: season >= currentStudentsFrom };
  });
}
/** Most awards any team has won in one season, so every team's bars share a scale. */
export const mostInOneSeason = Math.max(...awardTeams().flatMap((t) => awardsBySeason(t).map((s) => s.count)));

/* ---------- Match records ----------
   records.json holds each team's qualification matches at every tournament,
   newest first, copied from the Rankings tab of its VEX Events page.  */

type MatchResult = { rank: number; wins: number; losses: number; ties: number };
/** `at` is the short name used in a sentence, like "3rd at SBHS". */
type RecordEvent = { at: string; eventCode: string; results: Record<string, MatchResult | undefined> };
const records = recordsJson as Record<string, RecordEvent[]>;

/** A team's wins, losses, ties and percent of matches won in each season it played, newest first, with its best ranking that season. */
export function matchRecords(team: string) {
  return Object.keys(records).sort(byYearDesc).flatMap((season) => {
    const played = records[season].flatMap(({ at, results }) => (results[team] ? [{ at, ...results[team] }] : []));
    if (!played.length) return [];
    const sum = (key: 'wins' | 'losses' | 'ties') => played.reduce((n, e) => n + e[key], 0);
    const [wins, losses, ties] = [sum('wins'), sum('losses'), sum('ties')];
    const best = played.reduce((a, b) => (b.rank < a.rank ? b : a));
    return [{ season, wins, losses, ties, percent: Math.round((100 * wins) / (wins + losses + ties)), best }];
  });
}

const ordinals = new Intl.PluralRules('en-US', { type: 'ordinal' });
/** 1 → "1st", 12 → "12th" */
export const ordinal = (n: number) => `${n}${({ one: 'st', two: 'nd', few: 'rd' } as Record<string, string>)[ordinals.select(n)] ?? 'th'}`;

/* ---------- Dates ---------- */

const parse = (iso: string) => new Date(`${iso}T12:00:00Z`);

export function formatDate(iso: string, style: 'long' | 'short' | 'month' = 'long') {
  const d = parse(iso);
  const opts: Intl.DateTimeFormatOptions =
    style === 'short'
      ? { month: 'short', day: 'numeric', timeZone: 'UTC' }
      : style === 'month'
        ? { month: 'short', year: 'numeric', timeZone: 'UTC' }
        : { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' };
  return new Intl.DateTimeFormat('en-US', opts).format(d);
}

export function formatRange(start: string, end?: string) {
  if (!end) return formatDate(start);
  const a = parse(start);
  const b = parse(end);
  const sameMonth = a.getUTCMonth() === b.getUTCMonth();
  const month = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' }).format(a);
  if (sameMonth) return `${month} ${a.getUTCDate()}–${b.getUTCDate()}, ${b.getUTCFullYear()}`;
  return `${formatDate(start, 'short')} – ${formatDate(end)}`;
}

export const pad2 = (n: number) => String(n).padStart(2, '0');
