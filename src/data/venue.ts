// The tournament map on /competition. Positions are in meters from the map's
// top left corner. Inside the school, use at() and box() instead: they measure
// from the top of the gym, down its long wall and then across toward the
// courtyard, so every room stays square with the building.
// A schedule item in hostedEvents.json points to a spot with "place": "gym".

export type PlaceId = 'parking' | 'drop-off' | 'team-entrance' | 'alcove' | 'blue-cafe' | 'red-cafe' | 'gym' | 'side-entrance';
type Point = [number, number];

const at = (down: number, across: number): Point => [
  Math.round((150.6 + 0.5878 * down + 0.809 * across) * 10) / 10,
  Math.round((62.8 + 0.809 * down - 0.5878 * across) * 10) / 10,
];
const pts = (...points: Point[]) => points.map((p) => at(...p).join(' ')).join(' ');
/** A line through points inside the school. */
const path = (...points: Point[]) => `M${pts(...points)}`;
/** A rectangle: from and to going down, then from and to going across. */
const box = (d0: number, d1: number, a0: number, a1: number) => `${path([d0, a0], [d0, a1], [d1, a1], [d1, a0])}Z`;
/** A playing field with its tiles. */
const field = (down: number, across: number, size = 6) => {
  const [d, a, s] = [down - size / 2, across - size / 2, size / 3];
  return [box(d, d + size, a, a + size), ...[1, 2].flatMap((i) => [path([d + s * i, a], [d + s * i, a + size]), path([d, a + s * i], [d + size, a + s * i])])].join(' ');
};

export interface Place {
  id: PlaceId;
  name: string;
  /** What happens here, in a sentence or two. */
  text: string;
  /** Where the pin goes. */
  pin: Point;
  /** Which side of the pin its name sits on. */
  label?: 'right' | 'left' | 'below';
  /** The outline that lights up. */
  area?: string;
  /** The walk drawn when this is picked. */
  walk?: string;
  /** For the "Get directions" link: "latitude,longitude". */
  drive?: string;
}

const toDoor = `250 212.5 ${pts([163, -0.5], [149, 5])}`;
const inLot: Point = [-6, -107.5];
const fromLot = `${path(inLot, [90, -107.2], [90, -88], [108, -88])} 150 208 157 217 159 227 166 231.5 ${toDoor}`;
const nearSide: Point[] = [inLot, [51.5, -107.2], [52.5, -80], [61.7, -66]];
/** Splits at the end, one way to each set of doors. */
const toSide = `${path(...nearSide, [54.8, -59])} ${path([61.7, -66], [68.7, -59])}`;
/** The curb where the lot meets the side entrance. */
const curb = `${pts([50.7, -58], [50.7, -66.3])}C${pts([57, -66.6], [62.5, -72.6], [65.8, -78.8], [69.5, -85.7], [73.5, -89.6], [82, -89.8])}L`;
const fromCurb = `M232 221 234 216.2 ${toDoor}`;
/** In the team entrance and up the hall. */
const inside = (...points: Point[]) => `${fromCurb} ${path([146.5, 5], ...points).slice(1)}`;

export const places: Place[] = [
  {
    id: 'parking',
    name: 'Parking',
    text: 'Park in the big lot by the gym. Teams check in at the front, and the side entrance is closest to the gym.',
    pin: at(...inLot),
    area: `${path([-41, -134], [-41, -58])} ${curb}${pts([95, -89.8], [95, -134])}Z`,
    walk: `${fromLot} ${toSide}`,
    drive: '40.37368,-74.56564',
  },
  {
    id: 'drop-off',
    name: 'Drop-off',
    text: 'Buses and parents can pull up here, right in front of the team entrance. You can’t park in this lane.',
    pin: [222, 227.5],
    area: 'M166.3 234.6 177 232.3 179 230.3 302.3 204 304.8 216.7 165.5 245.2Z',
    walk: fromCurb,
    drive: '40.37295,-74.56395',
  },
  {
    id: 'team-entrance',
    name: 'Team entrance',
    text: 'Teams come in here first to check in. Doors open at 7:00 AM.',
    pin: at(161, 0.3),
    walk: fromCurb,
  },
  {
    id: 'alcove',
    name: 'Alcove',
    text: 'The open area inside the team entrance that leads to both cafes. Check-in, inspection, the snack tables, and a practice field are here.',
    pin: at(143, 7),
    area: `${path([99.5, 2], [99.5, 11.5], [147.5, 11.5], [147.5, 2], [124, 2], [124, -9.5], [106, -9.5], [106, 2])}Z`,
    walk: inside([122, 5]),
  },
  {
    id: 'blue-cafe',
    name: 'Blue Cafe',
    text: 'Team pits, on the side of the alcove closest to the team entrance.',
    pin: at(133, -13),
    label: 'below',
    area: box(124, 147.5, -26, 2),
    walk: inside([144.5, 5], [144.5, 0.5]),
  },
  {
    id: 'red-cafe',
    name: 'Red Cafe',
    text: 'More team pits, on the side of the alcove closest to the gym.',
    pin: at(92.5, -12),
    label: 'below',
    area: box(84.5, 106, -26, 2),
    walk: inside([103, 5], [103, 0.5]),
  },
  {
    id: 'gym',
    name: 'Gym',
    text: 'Every match and skills run is in here, along with the opening ceremony, alliance selection, and awards. Sit in the stands to watch.',
    pin: at(45.5, -13.5),
    label: 'below',
    area: box(0, 78.5, -33.5, 4),
    walk: `${inside([97, 5], [94.2, 7.8], [72.5, 7.8], [72.5, 2.5])} ${path(...nearSide, [54.8, -59], [54.8, -37.2], [46.6, -37.2], [46.6, -32])}`,
  },
  {
    id: 'side-entrance',
    name: 'Side entrance',
    text: 'Two sets of doors, and the closest ones to the parking lot and the gym.',
    pin: at(61.7, -64.5),
    label: 'left',
    walk: toSide,
  },
];

export const placeName = (id: string) => places.find((p) => p.id === id)?.name;

export interface Setup {
  /** The room it's in. */
  of: PlaceId;
  name: string;
  /** Where its name goes, which way the name runs from there, and the line to it. */
  tag: Point;
  side: 'left' | 'right';
  line: string;
  d: string;
  /** Where people line up. */
  queue?: string;
}

const lineTo = (from: Point, tag: Point) => `M${at(...from).join(' ')} ${tag.join(' ')}`;
const setup = (from: Point, s: Omit<Setup, 'line'>): Setup => ({ ...s, line: lineTo(from, s.tag) });

/** What's set up inside the rooms. */
export const setups: Setup[] = [
  setup([113.6, -0.5], { of: 'alcove', name: 'Practice field', tag: [243, 122], side: 'right', d: field(115, -3.5) }),
  setup([114, 10.6], {
    of: 'alcove', name: 'Snacks', tag: [251, 146], side: 'right',
    d: [box(100.5, 107.5, 8.2, 10.6), box(110.5, 117.5, 8.2, 10.6), box(120.5, 127.5, 8.2, 10.6)].join(' '),
  }),
  setup([10, 2], {
    of: 'gym', name: 'Stands', tag: [180, 71], side: 'right',
    d: [box(2, 18, -31.5, 2), ...[5.2, 8.4, 11.6, 14.8].map((d) => path([d, -31.5], [d, 2]))].join(' '),
  }),
  setup([28, -1], { of: 'gym', name: 'Match fields', tag: [188, 90], side: 'right', d: [-25.5, -14.75, -4].map((a) => field(28, a)).join(' ') }),
  setup([38.7, -24], {
    of: 'gym', name: 'Tech table and screens', tag: [118, 96], side: 'left',
    d: [box(37.5, 40, -24, -5.5), ...[-25.5, -14.75, -4].map((a) => box(33.4, 34.2, a - 2.2, a + 2.2))].join(' '),
  }),
  setup([60, 1.8], {
    of: 'gym', name: 'Match queue', tag: [207, 112], side: 'right',
    d: [53.5, 61].flatMap((d) => [-7.5, -2].map((a) => box(d, d + 5.5, a, a + 3.8))).join(' '),
  }),
  setup([73, -25.5], {
    of: 'gym', name: 'Skills fields and lines', tag: [171, 177], side: 'left',
    d: [field(58, -25.5), field(70, -25.5)].join(' '),
    queue: `${path([59, -21], [70, -12.5])} ${path([71, -21], [71, 0])}`,
  }),
];

/** Rooms along the halls. The ones without a name are closed. */
export const rooms: { name?: string; pin?: Point; d: string }[] = [
  { name: 'M', pin: at(31.9, -45.9), d: box(26.5, 37.3, -50.8, -41) },
  { name: 'F', pin: at(41.8, -45.9), d: box(37.3, 46.3, -50.8, -41) },
  { name: 'F', pin: at(96.5, 16.1), d: box(91.5, 101.5, 11.5, 20.7) },
  { name: 'M', pin: at(136.5, 16.1), d: box(131.5, 141.5, 11.5, 20.7) },
  { d: box(1.2, 26.5, -50.8, -41) },
  { d: box(11.9, 80, 11.5, 20.7) },
  { d: box(57.3, 66, -58, -51) },
  { d: `${path([78.2, -73.8], [78.2, -48], [77, -48], [84.5, -48], [84.5, -41], [100.6, -41], [100.6, -73.8])}Z` },
  { d: `${path([84.5, -41], [84.5, -26], [106, -26], [106, -9.5], [124, -9.5], [124, -26], [125, -26], [125, -41])}Z` },
];

const door = (down: number, across: number, wall: 'long' | 'short' = 'long') =>
  wall === 'long' ? path([down - 1.5, across], [down + 1.5, across]) : path([down, across - 1.5], [down, across + 1.5]);

/** The ways into the school, the gym, the cafes, and the restrooms by the gym. */
export const doors = [
  door(149, 5, 'short'), door(54.8, -58), door(68.7, -58),
  ...[10, 21.7, 33, 46.6, 60.4, 72.5].flatMap((d) => [door(d, 4), door(d, -33.5)]),
  door(84.5, -11.5, 'short'), door(88, 2), door(103, 2),
  door(126.5, 2), door(144.5, 2),
  door(34.3, -41), door(40.6, -41),
].join(' ');

/** The part of the map that's drawn: left, top, width, height. */
export const frame = { x: 8, y: 56, w: 308, h: 206 };

/** Everything that's only there to look at. */
export const scenery = {
  /** The lots, the roads, and the court behind the kitchen. */
  pavement: `M0 133 0 98.6 18.5 86.6 22 90 26 89 30 84 0 84 0 74.4 32.5 73C35.5 72.8 36.4 70 34.6 67.5 31.2 63 30.8 57.5 33.6 53.6L37.7 50 ${pts([-36.5, -28.4], [-36.5, -58])} ${curb}${pts([108, -89.8], [114, -88.5], [118, -84], [118, -75], [101.8, -75], [101.8, -42], [125.6, -42], [125.6, -84], [128, -88.5], [141, -91.2])} 166 233.5 300 204.5 334 196 334 234.5 283 245 281.5 239.5 264.3 242.6 264.3 248.8 176 266 175.5 270 105 270 102.5 254 100.3 247 91 233 94 229 92.5 228 84.5 233.5 85 236 78 239.7Z`,
  islands: [
    // Above the lot
    'M47 51C43 54 41.6 58 42.4 61.5 43.5 66 49 69.5 56.8 65.2L50.6 57Z',
    'M80.6 67.2 81 64 84 59.5 89.5 54 92 58 86 63.5Z',
    'M32.5 95 35 92 40 90.2 45 88.6 46 91 42.5 93.6 37 93.6 34.5 95.8Z',
    box(-45, -42.5, -151.5, -140.5), box(-44.5, -42, -131.5, -120),
    // Below it, around the side lot and the road in
    'M119 211.5C122 208 127 205.8 131 207.5L140 220 146 227.5 150 241 153 258C153.5 261.5 151 262.5 142 263L139.5 260 144.5 253 142.5 245 140 232 137 223.5 134 218 126.5 215.3Z',
    'M101 223.5 109 217C112 217.5 115 222.5 120 224L120 226 116.8 229 119.3 235 121.7 243 125 270 123.6 270 120 243 118 237.5 107 221.7 102 225Z',
    'M166.5 247 169.5 245.8 171 249 174 261 175.5 270 169.5 270Z',
    // In front of the school
    'M180.5 243 261 226.3 264 227 264 234.5 261.7 234 260.8 229 184 245.3 184 251 180.5 250.5Z',
    'M276.5 224.5 334 211.5 334 214.5 280 226.5 280 231.5 278 231Z',
    // In the lot
    'M68 70.8C61.5 71 58.8 75 58.6 80L60 86.5 67.5 98.3 73 94.3 69 88.5 63 79.2 69.5 74.3Z',
    box(-33, -19.5, -106.5, -98.5), box(-33, -22.5, -65, -58),
    box(51, 54, -88, -75.5), box(89, 91.5, -154.5, -142), box(89, 91.5, -135, -122), box(89, 91.5, -114.5, -103),
  ],
  /** Rows of parking spots with a spot on each side of the line. */
  rows: [
    path([-41, -146.2], [88, -148.5]), path([-41, -126.7], [88, -128.8]),
    path([-19, -106], [9.7, -106.3]), path([13.7, -106.3], [84, -107.2]),
    path([-20, -81.2], [9.7, -81.4]), path([13.7, -81.4], [50, -81.8]),
    path([-61.7, -77], [-61.7, -58]),
  ],
  /** Rows with spots on one side only. */
  edges: [
    path([-21.5, -61.2], [9.7, -61.2]), path([13.7, -61.2], [49, -61.2]), path([-33, -109.3], [-19, -109.3]),
    path([-39.3, -43.5], [-39.3, -26]), 'M1.5 101 20 89',
    'M93.3 231.5 102.8 245.6 105.2 253.5 107.8 269.6', 'M104.7 223.3 115.7 239.1 117.3 244 120.8 270',
    'M119.8 229 121.9 234 124.4 242.4 125.9 253.2', 'M131.5 219.3 134.4 224.6 137.3 232.8 139.8 245.4 141.6 253',
    'M186 246.9 259 231.6', 'M178 261 262 243', 'M292 225.6 334 216.4', 'M284 241.3 334 230.4',
  ],
  crosswalks: ['M51 91.2 59.5 85.4', 'M70.5 77.4 80 71.2', 'M122.8 194.8 130.5 189.6', 'M143.5 223.3 154.5 217.5', 'M163.3 235 163.3 248.5', 'M264.5 226.4 276 224', 'M275.2 209.5 277.6 222'],
  walks: [
    path([-35, 20], [-35, -60.5]), path([-35, -56.4], [1, -56.4]),
    'M0 83.6 30 83.2 40 83 45 88 51.5 92.8 46.5 97.3', 'M84 237.6 88 236.8 93 241.4 98.4 249.4 101 261 102.4 270', 'M164.7 249.5 169.3 270',
    path([11.7, -106.3], [11.7, -99]), path([11.7, -88], [11.7, -75]), path([11.7, -65], [11.7, -57]),
    path([71, -88], [109, -88], [117, -84.5]),
    `${path([127, -86.5], [140, -89.4])} 166 231.5 250 212.5 300 202 334 194`,
    `M${toDoor}`,
    `M273 207 272.5 190 ${pts([158, 31])}`,
  ],
  /** The brick along the lot and the patio at the side entrance. */
  plaza: `${path([0.5, -52], [0.5, -58])} ${curb}${pts([72.3, -88.5], [72.3, -48], [47, -48])}Z`,
  /** The part of the school the tournament uses, with the courtyard cut out. */
  open: `${path([0, -52], [0, 4], [10.7, 4], [10.7, 21.8], [170.8, 21.8], [169, 17.2], [162.5, 1.8], [149, 6.8], [149, 2], [147.5, 2], [147.5, -26], [126.2, -26], [126.2, -42], [101.8, -42], [101.8, -75], [77, -75], [77, -48], [71.4, -48], [71.4, -58], [51.8, -58], [51.8, -48], [47.5, -48], [47.5, -52])}Z ${box(101.5, 131.5, 11.5, 21.8)}`,
  /** The rest of it, with its courtyard cut out. */
  closed: `${path([-29, -9.5], [-29, 20], [-22.4, 20], [-22.4, 32.3], [-20, 32.3], [-20, 45.7], [15.5, 45.7], [15.5, 70.8], [-14, 70.8], [-14, 96.5], [39.5, 96.5], [39.5, 72], [55.8, 72], [55.8, 93], [80.4, 93], [80.4, 97.7], [127.3, 97.7], [127.3, 108], [96, 108], [96, 129.5], [127.3, 129.5], [127.3, 140], [185, 140], [185, 84], [170.7, 84], [162, 76], [162, 69.7], [186.3, 60], [181, 46.6], [184.6, 46.6], [172, 31], [159.6, 38], [159.6, 28.4], [171.6, 23.9], [170.8, 21.8], [70, 21.8], [70, 25.4], [60.4, 25.4], [60.4, 31.5], [55.8, 31.5], [55.8, 68.5], [39.5, 68.5], [39.5, 21.8], [10.7, 21.8], [10.7, 7.5], [-6.5, 7.5], [-6.5, -9.5])}Z ${box(81.2, 121.9, 46.6, 64.3)}`,
  /** Nobody goes past this during the tournament. */
  limit: path([-13, -17], [-2.5, -17], [-2.5, 6.5], [10.7, 6.5], [10.7, 21.8], [170.8, 21.8]),
};
