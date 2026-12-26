import type { Repository } from '~/content/repositories';

const FILES = import.meta.glob<string>('/src/assets/pieces/*.svg', {
  eager: true,
  query: '?no-inline',
  import: 'default',
});

/** The graffiti of a project, as links. Nothing loads before it is needed. */
export const piecesOf = ({ repo }: Repository): readonly string[] =>
  [1, 2].flatMap(number => FILES[`/src/assets/pieces/${repo}-${number}.svg`] ?? []);
