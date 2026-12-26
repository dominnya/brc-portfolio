import { Cell } from '~/features/stack/Cell';
import * as styles from '~/features/stack/dot.styles';
import { media } from '~/utils/media';

import type { JSX } from '@solidjs/web';
import type { Tech } from '~/features/stack/techs';

interface DotProps {
  readonly tech: Tech;
  readonly on: boolean;
  /** Nothing was built with this and everything that is on already, so it can't be picked. */
  readonly dead: boolean;
  readonly onStart: (event: PointerEvent, name: string) => void;
  readonly onToggle: (name: string) => void;
}

/** A technology around the circle. A mouse starts a line on it, keyboards and phones just toggle it. */
export function Dot(props: DotProps): JSX.Element {
  const { name, uses, seat, out, turn, label } = props.tech;

  // The mouse has toggled it on the way down already. This is for the keyboard, and for fingers on phones.
  const click = ({ detail }: MouseEvent): void => {
    if (detail === 0 || media.small.matches) props.onToggle(name);
  };

  return (
    <button
      class={styles.dot}
      style={{ '--x': `${seat[0]}%`, '--y': `${seat[1]}%`, '--across': out[0], '--down': out[1] }}
      type="button"
      title={uses === 1 ? '1 project' : `${uses} projects`}
      aria-pressed={props.on ? 'true' : 'false'}
      disabled={props.dead}
      onPointerDown={event => props.onStart(event, name)}
      onClick={click}>
      <Cell turn={turn} />
      <span class={styles.names[label]}>{name}</span>
    </button>
  );
}
