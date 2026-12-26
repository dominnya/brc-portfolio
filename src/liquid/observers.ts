import { refit, release, serve } from '~/liquid/pool';
import { redraw, wake } from '~/liquid/schedule';
import { patch } from '~/utils/patch';

import type { View, World } from '~/liquid/types';

/** How far off screen a window gets its canvas. */
const MARGIN = '240px';

export interface Observers {
  readonly watch: (view: View) => void;
  readonly unwatch: (view: View) => void;
  readonly disconnect: () => void;
}

/** Keeps every window's `near`, `seen` and size up to date. */
export function createObservers(world: World): Observers {
  const viewsOf = (entries: readonly { readonly target: Element }[]): readonly View[] =>
    entries.flatMap(({ target }) => world.views.find(view => view.mark === target) ?? []);

  const near = new IntersectionObserver(
    entries => {
      viewsOf(entries.filter(entry => !entry.isIntersecting)).forEach(view => {
        patch(view, { near: false });

        if (!view.held) release(view);
      });

      viewsOf(entries.filter(entry => entry.isIntersecting)).forEach(view => patch(view, { near: true }));
      serve(world);
      wake(world);
    },
    { rootMargin: MARGIN, scrollMargin: MARGIN }
  );

  const seen = new IntersectionObserver(entries => {
    entries.forEach(entry => viewsOf([entry]).forEach(view => patch(view, { seen: entry.isIntersecting })));
    redraw(world);
  });

  const sized = new ResizeObserver(entries => viewsOf(entries).forEach(view => refit(world, view)));

  const all = [near, seen, sized];

  return {
    watch: ({ mark }) => all.forEach(observer => observer.observe(mark)),
    unwatch: ({ mark }) => all.forEach(observer => observer.unobserve(mark)),
    disconnect: () => all.forEach(observer => observer.disconnect()),
  };
}
