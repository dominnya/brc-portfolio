export interface Repository {
  readonly name: string;
  readonly repo: string;
  readonly stack: readonly string[];
}

/**
 * Public repositories on github.com/dominnya with an emoji in the description, 25 December 2026. Forks are left out,
 * except slova, where most of the commits are mine. So are five small ones: package, blurry-layout, korob-docs,
 * cvet-types and config. Featured ones come first. Each stack was read from the repo's own manifests.
 */
export const REPOSITORIES: readonly Repository[] = [
  { name: 'Shakespeare', repo: 'shakespeare', stack: ['TypeScript', 'Vue', 'Go', 'PostgreSQL'] },
  {
    name: 'Storona',
    repo: 'storona',
    stack: ['TypeScript', 'Fastify', 'Express', 'discord.js', 'Biome', 'Turborepo', 'tsup', 'Vitest'],
  },
  { name: 'Civ6ranked', repo: 'civ6ranked', stack: ['TypeScript', 'Fastify', 'discord.js', 'PostgreSQL', 'Turborepo'] },
  { name: 'omut', repo: 'omut', stack: ['Rust'] },
  { name: 'Profile Card', repo: 'profile-card', stack: ['Astro', 'Sass'] },
  { name: 'Keyboard', repo: 'keyboard', stack: ['TypeScript', 'React', 'UnoCSS'] },
  { name: 'Tetris', repo: 'tetris', stack: ['C'] },
  { name: 'Blog', repo: 'blog', stack: ['TypeScript', 'React', 'Next.js', 'Firebase'] },
  { name: 'brc-portfolio', repo: 'brc-portfolio', stack: ['TypeScript', 'SolidJS', 'Vite', 'Panda CSS', 'Oxc'] },
  { name: 'krosh', repo: 'krosh', stack: ['TypeScript', 'tsup'] },
  { name: 'korob', repo: 'korob', stack: ['TypeScript', 'Biome', 'Turborepo', 'tsup'] },
  { name: 'todo-tracker', repo: 'todo-tracker', stack: ['TypeScript', 'Vue', 'Vite', 'Tailwind CSS', 'Firebase'] },
  { name: 'gym-backend', repo: 'gym-backend', stack: ['TypeScript', 'Express', 'PostgreSQL', 'Biome'] },
  { name: 'cuta', repo: 'cuta', stack: ['TypeScript', 'Biome', 'tsup', 'Vitest'] },
  { name: 'cvet', repo: 'cvet', stack: ['TypeScript', 'Vitest'] },
  { name: 'slova', repo: 'slova', stack: ['TypeScript', 'Vitest'] },
  { name: 'portfolio', repo: 'portfolio', stack: ['TypeScript', 'React', 'Next.js', 'Three.js'] },
  { name: 'cv', repo: 'cv', stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'] },
  {
    name: 'nikita-2016',
    repo: 'nikita-2016',
    stack: ['TypeScript', 'Fastify', 'discord.js', 'PostgreSQL', 'Turborepo'],
  },
  { name: 'ikota', repo: 'ikota', stack: ['TypeScript'] },
  {
    name: 'knrtu-kai-docx',
    repo: 'knrtu-kai-docx',
    stack: ['TypeScript', 'Svelte', 'Sass', 'Vite', 'Biome', 'Turborepo', 'tsup', 'Vitest'],
  },
];

/** The technologies that get a dot in the circle, clockwise from the top. Between them they lead to very different projects. */
export const DOTS = ['TypeScript', 'React', 'PostgreSQL', 'discord.js', 'Vue', 'Three.js', 'Go', 'Rust', 'C'];
