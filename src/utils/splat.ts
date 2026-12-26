import { range } from '~/utils/math';

import type { Point } from '~/utils/math';

const CORNERS = 180;

/** A blob of paint as a `clip-path`. Blobs always have the same number of points, so one can grow into another. */
export function splat([left, top]: Point, radius: number): string {
  const points = range(CORNERS).map(corner => {
    const angle = (corner / CORNERS) * Math.PI * 2;
    const reach = radius * (1 + 0.1 * Math.sin(angle * 7 + 1) + 0.06 * Math.sin(angle * 17));

    return `${(left + Math.cos(angle) * reach).toFixed(1)}px ${(top + Math.sin(angle) * reach).toFixed(1)}px`;
  });

  return `polygon(${points.join(',')})`;
}

/** Grows an element out of a blob of paint. */
export function growSplat(target: Element, from: Point, radius: number, options: KeyframeAnimationOptions): Animation {
  return target.animate({ clipPath: [splat(from, 0), splat(from, radius)] }, options);
}

const grow = { easing: 'cubic-bezier(0.3, 0.6, 0.3, 1)', fill: 'backwards' } as const;

/** Sprays a piece on a wall: a flat coat grows from one side, and the picture right behind it. They are its first and last child. */
export async function sprayOn(wall: HTMLElement, fromRight: boolean): Promise<void> {
  const [coat, picture] = [wall.firstElementChild!, wall.lastElementChild!];
  const { clientWidth: width, clientHeight: height } = wall;
  const from = [width * (fromRight ? 0.85 : 0.15), height * 0.6] as const;
  const reach = Math.hypot(width * 0.85, height) * 1.12;

  growSplat(coat, from, reach, { ...grow, duration: 420 });
  await growSplat(picture, from, reach, { ...grow, delay: 230, duration: 620 }).finished;
}
