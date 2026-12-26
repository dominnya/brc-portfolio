import { createEffect, createSignal, onSettled } from 'solid-js';

import type { Accessor } from 'solid-js';

type Cleanup = () => void;

/** An element as a signal. Use the setter as its `ref`. */
export function createRef<Node extends Element>(): readonly [Accessor<Node | undefined>, (element: Node) => void] {
  const [element, setElement] = createSignal<Node | undefined>(undefined, { ownedWrite: true });

  const ref = (node: Node): void => {
    setElement(() => node);
  };

  return [element, ref];
}

/** A ref that runs `setup` once its element is on the page, and whatever `setup` returned when it leaves. */
export function whenMounted<Node extends Element>(setup: (element: Node) => Cleanup | void): (element: Node) => void {
  const [mounted, ref] = createRef<Node>();

  createEffect(mounted, element => (element ? setup(element) : undefined));

  return ref;
}

/** Listens on the window for as long as the component lives. */
export function onWindow<Type extends keyof WindowEventMap>(
  type: Type,
  handler: (event: WindowEventMap[Type]) => void
): void {
  onSettled(() => {
    addEventListener(type, handler, { passive: true });

    return () => removeEventListener(type, handler);
  });
}

/** Watches one element cross the screen. The newest entry is the only one that counts. Returns what stops it. */
export function watchCrossing(
  element: Element,
  onCross: (entry: IntersectionObserverEntry) => void,
  options?: IntersectionObserverInit
): Cleanup {
  const observer = new IntersectionObserver(entries => onCross(entries.at(-1)!), options);

  observer.observe(element);

  return () => observer.disconnect();
}

/** Runs `step` on every frame until the returned function is called. */
export function everyFrame(step: (now: number) => void): Cleanup {
  const stop = new AbortController();

  const next = (): number =>
    requestAnimationFrame(now => {
      if (stop.signal.aborted) return;

      next();
      step(now);
    });

  next();

  return () => stop.abort();
}
