import blog from '~/assets/img/blog.webp';
import brcPortfolio from '~/assets/img/brc-portfolio.webp';
import keyboard from '~/assets/img/keyboard.webp';
import profileCard from '~/assets/img/profile-card.webp';
import rankBronze from '~/assets/img/rank-bronze-2.webp';
import rankGold from '~/assets/img/rank-gold-3.webp';
import rankIron from '~/assets/img/rank-iron-1.webp';
import rankMaster from '~/assets/img/rank-master.webp';
import rankSilver from '~/assets/img/rank-silver-2.webp';
import shakespeare from '~/assets/img/shakespeare.webp';
import storona from '~/assets/img/storona.webp';
import tetris from '~/assets/img/tetris.webp';
import { source } from '~/content/links';

import type { Link } from '~/content/links';

export interface Picture {
  readonly src: string;
  readonly alt: string;
}

/** What shows in a car's window. */
export type CarWindow =
  | { readonly kind: 'shot'; readonly picture: Picture; readonly height?: number }
  | { readonly kind: 'ranks'; readonly pictures: readonly Picture[] }
  | { readonly kind: 'code'; readonly code: string };

/** One whole car of the train per featured project. */
export interface Car {
  readonly id: string;
  readonly name: string;
  /** The name as painted. Every part gets its own line on phones. */
  readonly lettering: readonly string[];
  /** The width of the lettering in ems, and of its wider part. */
  readonly em: readonly [whole: number, part: number];
  /** Short names stand next to the window instead of above it. */
  readonly side?: boolean;
  readonly flipped?: boolean;
  readonly paint: { readonly seed: number; readonly turn: number };
  readonly window: CarWindow;
  readonly sign: readonly [stack: string, since: string];
  readonly text: string;
  readonly links: readonly Link[];
}

const shot = (src: string, alt: string, height = 600): CarWindow => ({ kind: 'shot', picture: { src, alt }, height });

export const CARS: readonly Car[] = [
  {
    id: 'shakespeare',
    name: 'Shakespeare',
    lettering: ['Shake', 'speare'],
    em: [10.06, 5.7],
    paint: { seed: 7, turn: 0 },
    window: shot(shakespeare, 'Shakespeare login screen'),
    sign: ['TypeScript, Vue, Go', 'since 2023'],
    text: 'Self-hosted file sharing. Upload screenshots, videos and other files to your own server and share them with short links. Works with ShareX.',
    links: [source('shakespeare')],
  },
  {
    id: 'storona',
    name: 'Storona',
    lettering: ['Storona'],
    em: [6.65, 6.65],
    flipped: true,
    paint: { seed: 11.4, turn: 1 },
    window: shot(storona, 'Storona documentation home page'),
    sign: ['TypeScript, esbuild, Turbo', 'since 2024'],
    text: 'A simple, opinionated file-based router for Express, Fastify and grammY. I use it in production.',
    links: [{ label: 'Docs', href: 'https://storona.domin.zip/' }, source('storona')],
  },
  {
    id: 'civ6ranked',
    name: 'Civ6ranked',
    lettering: ['Civ6', 'ranked'],
    em: [8.77, 5.6],
    paint: { seed: 15.1, turn: 2 },
    window: {
      kind: 'ranks',
      pictures: [
        { src: rankIron, alt: 'Iron rank badge' },
        { src: rankBronze, alt: 'Bronze rank badge' },
        { src: rankMaster, alt: 'Master rank badge' },
        { src: rankGold, alt: 'Gold rank badge' },
        { src: rankSilver, alt: 'Silver rank badge' },
      ],
    },
    sign: ['Fastify, PostgreSQL, PaddleOCR', 'since 2026'],
    text: 'An Elo ranking system for Civilization VI. Players use a Discord bot, while a separate service runs the game window.',
    links: [source('civ6ranked')],
  },
  {
    id: 'omut',
    name: 'omut',
    lettering: ['omut'],
    em: [4.05, 4.05],
    side: true,
    flipped: true,
    paint: { seed: 2.6, turn: 0 },
    window: {
      kind: 'code',
      code: ['git add .', 'omut commit', 'omut branch', 'omut commit --test', '  "feat(ui): refresh cards"'].join('\n'),
    },
    sign: ['Rust', 'since 2026'],
    text: 'Easier Git from the command line. It writes commit messages and branch names with AI, and checks them against your repo’s rules.',
    links: [source('omut')],
  },
  {
    id: 'profile-card',
    name: 'Profile Card',
    lettering: ['Profile ', 'Card'],
    em: [9.69, 5.66],
    paint: { seed: 4.9, turn: 1 },
    window: shot(profileCard, 'Discord-style profile card for dominnya'),
    sign: ['Astro, Sass', 'since 2022'],
    text: 'A Discord-style profile card anyone can host. It was my first web project, and it’s still my most starred.',
    links: [{ label: 'Open it', href: 'https://card.domin.zip/' }, source('profile-card')],
  },
  {
    id: 'keyboard',
    name: 'Keyboard',
    lettering: ['Key', 'board.'],
    em: [7.9, 4.7],
    flipped: true,
    paint: { seed: 9.2, turn: 2 },
    window: shot(keyboard, 'Keyboard tester showing the keys K, A, M, I, L and Enter'),
    sign: ['Remix, UnoCSS', 'since 2024'],
    text: 'A tiny utility for testing the keys on a keyboard. Press one and it lights up.',
    links: [{ label: 'Open it', href: 'https://keyboard.domin.zip/' }, source('keyboard')],
  },
  {
    id: 'tetris',
    name: 'Tetris',
    lettering: ['Tetris'],
    em: [4.83, 4.83],
    side: true,
    paint: { seed: 13.3, turn: 0 },
    window: shot(tetris, 'Tetris running in a terminal', 599),
    sign: ['C, ncurses', 'since 2025'],
    text: 'Tetris for the terminal, written in C.',
    links: [source('tetris')],
  },
  {
    id: 'blog',
    name: 'Blog',
    lettering: ['Blog'],
    em: [3.69, 3.69],
    side: true,
    flipped: true,
    paint: { seed: 17.8, turn: 1 },
    window: shot(blog, 'Home page of my blog'),
    sign: ['Next.js, Firebase', 'since 2023'],
    text: 'A small fullstack blog. I write about Astro, typography and the tools I use.',
    links: [{ label: 'Read it', href: 'https://blog.domin.zip/' }, source('blog')],
  },
  {
    id: 'brc-portfolio',
    name: 'Portfolio',
    lettering: ['Port', 'folio'],
    em: [7.69, 4],
    paint: { seed: 20.3, turn: 2 },
    window: shot(brcPortfolio, 'Home screen of this site in its Trip outfit'),
    sign: ['SolidJS, Panda CSS, WebGL', 'since 2026'],
    text: 'The site you’re on, styled after Bomb Rush Cyberfunk. The liquid is hand-written WebGL that wraps around real text.',
    links: [source('brc-portfolio')],
  },
];
