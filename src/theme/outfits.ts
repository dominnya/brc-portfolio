/** The five paints of a marble, darkest first and lightest last. */
export type Paints = readonly [string, string, string, string, string];

/** How the marble behaves: pattern size, warp, number of bands and drift speed. */
export interface Temper {
  readonly scale: number;
  readonly warp: number;
  readonly bands: number;
  readonly speed: number;
}

export interface Marble {
  readonly paints: Paints;
  readonly temper: Temper;
}

export interface Outfit extends Marble {
  readonly scheme: 'dark' | 'light';
  readonly page: Record<'paper' | 'ink' | 'muted' | 'rule' | 'accent' | 'accentInk' | 'focus', string>;
  readonly phone: Record<'shell' | 'stripe' | 'line', string>;
  readonly screen: Record<'base' | 'bar' | 'ink' | 'tab' | 'mark' | 'map' | 'badge', string>;
}

/** Every look of the site. Panda turns them into CSS variables, the liquid reads its paints straight from here. */
export const OUTFITS = {
  // The in-game outfit menu: black letterbox, yellow list, orange marble.
  locker: {
    scheme: 'dark',
    page: {
      paper: '#0a0b08',
      ink: '#f4f3ea',
      muted: '#b9b8a6',
      rule: '#3a3b2f',
      accent: '#e6df2c',
      accentInk: '#12120a',
      focus: '#fefdfb',
    },
    paints: ['#0b0805', '#f08a12', '#f7de7c', '#dc4a26', '#fff8dc'],
    temper: { scale: 1, warp: 0.92, bands: 1.9, speed: 1 },
    phone: { shell: '#d25b3d', stripe: '#e6f03c', line: '#1d0d08' },
    screen: {
      base: '#1f1c50',
      bar: '#3a499a',
      ink: '#fefdfb',
      tab: '#fefdfb',
      mark: '#ff7a4d',
      map: '#a3152f',
      badge: '#c4122f',
    },
  },
  // The phone screen, blown up: navy, cobalt, terracotta, white.
  navi: {
    scheme: 'dark',
    page: {
      paper: '#17143f',
      ink: '#f4f5ff',
      muted: '#b7bae6',
      rule: '#3a3f86',
      accent: '#ff8661',
      accentInk: '#17143f',
      focus: '#e6f03c',
    },
    paints: ['#100d33', '#3f52b5', '#e2593a', '#7f93e6', '#fefdfb'],
    temper: { scale: 0.8, warp: 0.8, bands: 1.6, speed: 0.8 },
    phone: { shell: '#dcec3e', stripe: '#e2593a', line: '#100d33' },
    screen: {
      base: '#100d33',
      bar: '#c4452a',
      ink: '#fefdfb',
      tab: '#fefdfb',
      mark: '#dcec3e',
      map: '#3f52b5',
      badge: '#3f52b5',
    },
  },
  // The liquid-sky dream levels: petrol, denim, acid lime.
  trip: {
    scheme: 'dark',
    page: {
      paper: '#062833',
      ink: '#ebfbf1',
      muted: '#a5cbc9',
      rule: '#1c5262',
      accent: '#a4ec4f',
      accentInk: '#062833',
      focus: '#fefdfb',
    },
    paints: ['#14475c', '#1f73a8', '#8fe04a', '#8ab4d6', '#effbd8'],
    temper: { scale: 1.25, warp: 1.08, bands: 2.5, speed: 1.5 },
    phone: { shell: '#f0920f', stripe: '#b51f12', line: '#2a0c04' },
    screen: {
      base: '#0a3547',
      bar: '#1d6a9b',
      ink: '#fefdfb',
      tab: '#effbd8',
      mark: '#a4ec4f',
      map: '#3c9a3a',
      badge: '#b51f12',
    },
  },
  // Noon in the mint-green city, with a purple and amber piece on the wall.
  plaza: {
    scheme: 'light',
    page: {
      paper: '#82e4bd',
      ink: '#06251c',
      muted: '#164a3b',
      rule: '#4fb893',
      accent: '#43249f',
      accentInk: '#f3fff9',
      focus: '#06251c',
    },
    paints: ['#0c3329', '#f0a81c', '#7263e3', '#e5491c', '#fff4dd'],
    temper: { scale: 0.95, warp: 0.86, bands: 2, speed: 0.9 },
    phone: { shell: '#7263e3', stripe: '#f0a81c', line: '#0c1a29' },
    screen: {
      base: '#0c3329',
      bar: '#125f48',
      ink: '#fefdfb',
      tab: '#fff4dd',
      mark: '#f0a81c',
      map: '#1f9a75',
      badge: '#c93a10',
    },
  },
  // A clean white train: cool white, safety orange, window teal.
  railcar: {
    scheme: 'light',
    page: {
      paper: '#e8edef',
      ink: '#10232a',
      muted: '#41565e',
      rule: '#b4c1c6',
      accent: '#b13a00',
      accentInk: '#fefdfb',
      focus: '#10232a',
    },
    paints: ['#17343d', '#f3f6f6', '#f08c1e', '#209aa0', '#fefdfb'],
    temper: { scale: 0.7, warp: 0.7, bands: 1.4, speed: 0.6 },
    phone: { shell: '#fbfcfc', stripe: '#f08c1e', line: '#10232a' },
    screen: {
      base: '#123640',
      bar: '#155f66',
      ink: '#fefdfb',
      tab: '#fefdfb',
      mark: '#ffa63d',
      map: '#b8560a',
      badge: '#b13a00',
    },
  },
  // A fast fill-in: crimson everywhere, bubblegum and ultramarine.
  throwie: {
    scheme: 'dark',
    page: {
      paper: '#b80d3a',
      ink: '#fff4ee',
      muted: '#ffdcd3',
      rule: '#e2587a',
      accent: '#ffe867',
      accentInk: '#2a0412',
      focus: '#fefdfb',
    },
    paints: ['#190b3b', '#ff6aa8', '#3a2fe0', '#ff3b52', '#fff0e2'],
    temper: { scale: 1.1, warp: 1, bands: 2.2, speed: 1.25 },
    phone: { shell: '#2d22b8', stripe: '#ff6aa8', line: '#0d0522' },
    screen: {
      base: '#190b3b',
      bar: '#9a0a30',
      ink: '#fefdfb',
      tab: '#fff0e2',
      mark: '#ff8dbd',
      map: '#4a3cf0',
      badge: '#d1144a',
    },
  },
} as const satisfies Record<string, Outfit>;

export type OutfitName = keyof typeof OUTFITS;

export const OUTFIT_NAMES = Object.keys(OUTFITS) as readonly OutfitName[];
export const DEFAULT_OUTFIT: OutfitName = 'locker';

/** Paint that is not an outfit: it runs inside the Gratio piece in Jobs, in their colours. */
const GRATIO: Marble = {
  paints: ['#ffb656', '#fff6e6', '#c9580f', '#ff4b1f', '#0e0e0e'],
  temper: { scale: 1, warp: 0.86, bands: 1.7, speed: 1 },
};

export const MARBLES = { ...OUTFITS, gratio: GRATIO };

export type MarbleName = keyof typeof MARBLES;
