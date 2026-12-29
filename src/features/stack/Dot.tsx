import { Cell } from '~/features/stack/Cell';
import * as styles from '~/features/stack/dot.styles';

import type { JSX } from '@solidjs/web';
import type { Tech } from '~/features/stack/techs';

interface DotProps {
  readonly tech: Tech;
  readonly on: boolean;
  /** Nothing was built with this and everything that is on already, so it can't be picked. */
  readonly dead: boolean;
  readonly onStart: (event: PointerEvent, name: string) => void;
  readonly onClick: (event: MouseEvent, name: string) => void;
}

/** A technology: a target around the circle, or a slab to fill in on phones, where there is nothing to draw around. */
export function Dot(props: DotProps): JSX.Element {
  const { name, uses, seat, out, turn, label } = props.tech;

  return (
    <button
      class={styles.dot}
      style={{ '--x': `${seat[0]}%`, '--y': `${seat[1]}%`, '--across': out[0], '--down': out[1] }}
      type="button"
      title={uses === 1 ? '1 project' : `${uses} projects`}
      aria-pressed={props.on ? 'true' : 'false'}
      disabled={props.dead}
      onPointerDown={event => props.onStart(event, name)}
      onClick={event => props.onClick(event, name)}>
      <Cell turn={turn} />
      <span class={styles.names[label]}>{name}</span>
    </button>
  );
}
