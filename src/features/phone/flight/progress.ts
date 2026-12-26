import { clamp } from '~/utils/math';

/** Measures how far down the page the visitor is, with one equal leg per section, however tall the section is. */
export function watchFlight(): () => number {
  const between = [...document.querySelectorAll<HTMLElement>('main > section')].slice(1, -1);

  return () => {
    const end = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const starts = between.map(section => Math.min(end, section.offsetTop - innerHeight * 0.15));

    return legProgress([0, ...starts, end], scrollY);
  };
}

/** Where `here` lies between the marks, as a share of all the legs. */
export function legProgress(marks: readonly number[], here: number): number {
  const legs = marks.length - 1;

  const leg = Math.max(
    0,
    marks.findLastIndex(mark => mark <= here)
  );

  if (leg >= legs) return 1;

  const [from, to] = [marks[leg]!, marks[leg + 1]!];

  return clamp((leg + (here - from) / Math.max(1, to - from)) / legs);
}
