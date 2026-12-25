import { For } from 'solid-js';
import { css, cva } from 'styled-system/css';

import type { JSX } from '@solidjs/web';
import type { Link } from '~/content/links';

const row = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 'sm', marginTop: 'lg' });

/** The same bulge as the selected row on the phone: round on the left, cut on the right. */
const button = cva({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: '48px',
    paddingInline: 'lg',
    border: '2px solid {colors.accent}',
    borderRadius: '24px 4px 4px 24px',
    fontFamily: 'menu',
    fontSize: 'sm',
    lineHeight: '1',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    transition: 'transform 260ms {easings.out}',
    _hover: { transform: 'translateX(6px)' },
    _active: { transform: 'translateX(2px)' },
  },
  variants: {
    look: {
      solid: { background: 'accent', color: 'accentInk' },
      hollow: { background: 'transparent', color: 'accent' },
    },
  },
});

/** A row of links. The first one stands out. */
export function Actions(props: { readonly links: readonly Link[] }): JSX.Element {
  return (
    <p class={row}>
      <For each={props.links}>
        {(link, index) => (
          <a class={button({ look: index() === 0 ? 'solid' : 'hollow' })} href={link.href}>
            {link.label}
          </a>
        )}
      </For>
    </p>
  );
}
