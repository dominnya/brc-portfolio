import { patch } from '~/utils/patch';

/** Runs `task` once calls have stopped coming for `delay` milliseconds. */
export function debounce(task: () => void, delay: number): () => void {
  const timer = { id: 0 };

  return () => {
    clearTimeout(timer.id);
    patch(timer, { id: window.setTimeout(task, delay) });
  };
}
