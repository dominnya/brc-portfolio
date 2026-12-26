import { PEAKS, ROUTE, ROUTE_KM } from '~/features/phone/flight/map-data';
import { clamp, mix, range } from '~/utils/math';

import type { Point } from '~/utils/math';

/** "window" follows the plane, zooming out over the steppe. "strip" is the slice you see while the phone is tucked away. */
export type MapKind = 'window' | 'strip';

interface Camera {
  readonly zoom: number;
  /** The place on the map that ends up at `origin` on screen. */
  readonly centre: Point;
  readonly origin: Point;
}

/** Every moving attribute of the map, ready for the SVG. */
export interface FlightView {
  readonly world: string;
  readonly shore: string;
  readonly peaks: readonly string[];
  readonly ahead: string;
  readonly flown: string;
  readonly airports: readonly {
    readonly at: Point;
    readonly place: string;
    readonly passed: boolean;
    readonly named: boolean;
  }[];
  readonly plane: string;
  readonly left: string;
}

export const MAP_SIZE: Record<MapKind, Point> = { window: [220, 122], strip: [34, 385] };

/** Where the plane is after a share of the route. */
export function positionAt(progress: number): Point {
  const reach = clamp(progress) * (ROUTE.length - 1);
  const leg = Math.min(ROUTE.length - 2, Math.floor(reach));
  const [from, to] = [ROUTE[leg]!, ROUTE[leg + 1]!];

  return [mix(from[0], to[0], reach - leg), mix(from[1], to[1], reach - leg)];
}

/** The way the plane points, in degrees clockwise from north. */
export function headingAt(progress: number): number {
  const start = Math.min(progress, 0.98);
  const [from, to] = [positionAt(start), positionAt(start + 0.02)];

  return (Math.atan2(to[0] - from[0], from[1] - to[1]) * 180) / Math.PI;
}

const CAMERAS: Record<MapKind, (progress: number) => Camera> = {
  window: progress => ({
    zoom: 1.6 - 1.05 * Math.sin(Math.PI * progress) ** 1.3,
    centre: positionAt(0.07 + progress * 0.86),
    origin: [MAP_SIZE.window[0] / 2, MAP_SIZE.window[1] / 2],
  }),
  // North on top, the plane going down.
  strip: progress => {
    const [top, end] = [ROUTE[0]![1], ROUTE.at(-1)![1]];
    const [, height] = MAP_SIZE.strip;

    return {
      zoom: (height - 110) / (end - top),
      centre: [positionAt(progress)[0], (top + end) / 2],
      origin: [11, height / 2],
    };
  },
};

const round = (point: Point): string => point.map(value => value.toFixed(1)).join(' ');
const move = (point: Point): string => `translate(${point.map(value => value.toFixed(1)).join(',')})`;

/** Draws the map for one moment of the flight. */
export function flightView(kind: MapKind, progress: number): FlightView {
  const { zoom, centre, origin } = CAMERAS[kind](progress);

  const project = ([east, south]: Point): Point => [
    origin[0] + (east - centre[0]) * zoom,
    origin[1] + (south - centre[1]) * zoom,
  ];

  const line = (from: number, to: number): string => {
    const steps = Math.max(1, Math.ceil((to - from) * 40));

    return `M${range(steps + 1)
      .map(step => round(project(positionAt(mix(from, to, step / steps)))))
      .join('L')}`;
  };

  const corner = [origin[0] - centre[0] * zoom, origin[1] - centre[1] * zoom].map(value => value.toFixed(2)).join(' ');
  const [, height] = MAP_SIZE[kind];

  return {
    world: `translate(${corner}) scale(${zoom.toFixed(4)})`,
    shore: `translate(0 ${(4 / zoom).toFixed(2)})`,
    peaks: PEAKS.map(peak => `${move(project(peak))} scale(${(0.45 + zoom * 0.4).toFixed(2)})`),
    ahead: line(progress, 1),
    flown: line(0, progress),
    airports: [0, 1].map(end => {
      const at = project(positionAt(end));

      return { at, place: move(at), passed: end <= progress + 0.01, named: at[1] > 14 && at[1] < height - 8 };
    }),
    plane: `${move(project(positionAt(progress)))} rotate(${headingAt(progress).toFixed(1)}) scale(${kind === 'strip' ? 0.85 : 1.05})`,
    left: progress > 0.995 ? 'Landed' : `${Math.round((ROUTE_KM * (1 - progress)) / 10) * 10} km to go`,
  };
}
