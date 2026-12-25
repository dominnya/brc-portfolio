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
