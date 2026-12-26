import { createEffect, createSignal, Show } from 'solid-js';

import { piecesOf } from '~/features/stack/pieces';
import * as styles from '~/features/stack/ring.styles';
import { whenMounted } from '~/utils/dom';
import { media } from '~/utils/media';
import { patch } from '~/utils/patch';
import { sprayOn } from '~/utils/splat';
import { pause } from '~/utils/time';

import type { JSX } from '@solidjs/web';
import type { Accessor } from 'solid-js';
import type { Repository } from '~/content/repositories';

/** The pointer has to rest on a project this long, in ms. Running down the list doesn't spray everything on the way. */
const REST = 90;

/** Loads a picture before it goes on the page, so it never shows in halves. */
const load = (src: string): Promise<void> =>
  Object.assign(new Image(), { src })
    .decode()
    .catch(() => {});

/** The picture to show for a project, once it has loaded. Whoever comes back to a project gets the next one it has. */
function createPiece(repository: Accessor<Repository | undefined>): Accessor<string | undefined> {
  const [source, setSource] = createSignal<string | undefined>(undefined);
  const visits: Readonly<Record<string, number>> = {};

  const show = async (project: Repository, signal: AbortSignal): Promise<void> => {
    const pieces = piecesOf(project);
    const visit = visits[project.repo] ?? 0;
    const next = pieces[visit % pieces.length];

    await pause(REST);

    if (signal.aborted || !next) return;

    await load(next);

    if (signal.aborted) return;

    patch(visits, { [project.repo]: visit + 1 });
    setSource(next);
  };

  createEffect(
    repository,
    project => {
      if (!project) {
        setSource(undefined);

        return undefined;
      }

      const stop = new AbortController();

      void show(project, stop.signal);

      return () => stop.abort();
    },
    { defer: true }
  );

  return source;
}

/** The graffiti of a project, sprayed over the empty spot. */
export function RingPiece(props: { readonly repository: Repository | undefined }): JSX.Element {
  const source = createPiece(() => props.repository);

  const spray = whenMounted<HTMLElement>(wall => {
    if (!media.still.matches) void sprayOn(wall, false);
  });

  return (
    <Show when={source()} keyed>
      {src => (
        <div class={styles.piece} ref={spray} aria-hidden="true">
          <div class={styles.coat} style={{ '--piece': `url("${src}")` }} />
          <img class={styles.picture} src={src} alt="" />
        </div>
      )}
    </Show>
  );
}
