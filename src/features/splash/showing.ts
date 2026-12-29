const KEY = 'warned';

/** How long the warning stays, in ms: enough to read it slowly. */
const READING = 4500;

/**
 * Runs in the <head>, and marks the <html> as warned where the warning isn't needed: not twice in one visit, and not
 * where the system asks for less motion, because then the patterns stand still anyway.
 */
export const RECALL = `(root => {
  let saved;

  try { saved = sessionStorage.getItem('${KEY}'); } catch {}

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || !window.HTMLDialogElement;

  if (saved || calm) root.dataset.warned = '';
})(document.documentElement)`;

/**
 * Runs inside the <dialog>, before the browser has read any further. The time counts from the first frame, which a tab in
 * the background only gets once somebody looks at it. Escape closes the dialog early. The words go first, and the page
 * starts behind the black. Then the black goes too.
 */
export const SHOW = `((root, splash) => {
  if ('warned' in root.dataset) return;

  const leave = () => {
    if ('warned' in root.dataset) return;

    root.dataset.warned = '';

    try { sessionStorage.setItem('${KEY}', 'yes'); } catch {}

    dispatchEvent(new Event('warned'));

    splash.firstElementChild.animate(
      { opacity: [1, 0], translate: ['0 0', '0 -16px'] },
      { duration: 350, easing: 'ease-in', fill: 'forwards' }
    );

    splash
      .animate({ opacity: [1, 0] }, { duration: 700, delay: 550, easing: 'ease-in-out', fill: 'forwards' })
      .finished.then(() => splash.close());
  };

  splash.addEventListener('close', leave);
  splash.showModal();
  requestAnimationFrame(() => setTimeout(leave, ${READING}));
})(document.documentElement, document.currentScript.parentElement)`;

/** Resolves once the visitor has had the time to read the warning, or right away if there is none. */
export function warned(): Promise<void> {
  return new Promise(resolve => {
    if ('warned' in document.documentElement.dataset) {
      resolve();

      return;
    }

    addEventListener('warned', () => resolve(), { once: true });
  });
}
