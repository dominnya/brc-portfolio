export interface Link {
  readonly label: string;
  readonly href: string;
}

export const GITHUB = 'https://github.com/dominnya';
export const TELEGRAM = 'https://t.me/dominnya';

/** The source of one of my repositories. */
export const source = (repo: string): Link => ({ label: 'Source', href: `${GITHUB}/${repo}` });
