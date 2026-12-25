import type { Governor } from '~/liquid/governor';
import type { Pointer } from '~/liquid/pointer';
import type { PassName } from '~/liquid/shaders';
import type { MarbleName, OutfitName } from '~/theme/outfits';

/** A texture that a pass can draw into. */
export interface Target {
  readonly texture: WebGLTexture;
  readonly buffer: WebGLFramebuffer;
  readonly width: number;
  readonly height: number;
}

export interface Program {
  readonly handle: WebGLProgram;
  readonly uniforms: ReadonlyMap<string, WebGLUniformLocation>;
}

/** How far every point of a window is from its lettering. */
export interface DistanceField {
  readonly width: number;
  readonly height: number;
  readonly data: Float32Array;
  /** CSS px in one step of `data`. */
  readonly unit: number;
}

/** What a window asks for. */
export interface ViewOptions {
  /** Pattern size. */
  readonly zoom?: number;
  /** Pattern pick. */
  readonly seed?: number;
  /** Which of the middle three paints gets the most room: 0, 1 or 2. */
  readonly turn?: number;
  /** Paint of its own, if not the current outfit's. */
  readonly marble?: MarbleName;
  /** With a dance floor. */
  readonly floor?: boolean;
  /** Drawn once and never again. */
  readonly still?: boolean;
}

/** A window onto the liquid. Its <canvas> in the markup is only a marker. */
export interface View extends Required<Omit<ViewOptions, 'marble'>> {
  readonly mark: HTMLCanvasElement;
  readonly marble: MarbleName | undefined;
  readonly width: number;
  readonly height: number;
  /** Where it was on screen in the last frame. */
  readonly box: DOMRect | null;
  readonly engine: Engine | null;
  /** Worth having a canvas. */
  readonly near: boolean;
  /** Has a canvas ahead of time, see `prepare`. */
  readonly held: boolean;
  /** Worth drawing. */
  readonly seen: boolean;
  /** The lettering has to be measured again. */
  readonly stale: boolean;
  readonly field: DistanceField | null;
  /** The word it is melting from, how far along it is, and the paints on their way to the new ones. */
  readonly previous: Float32Array | null;
  readonly mix: number;
  readonly paints: Float32Array | null;
}

/** One WebGL canvas of the pool. */
export interface Engine {
  readonly canvas: HTMLCanvasElement;
  readonly gl: WebGL2RenderingContext;
  readonly software: boolean;
  /** Full floats can be read smoothly here. */
  readonly full: boolean;
  readonly programs: Readonly<Record<PassName, Program>>;
  /** The fluid field, now and next. */
  readonly sides: readonly [Target, Target];
  readonly grid: Target;
  readonly fine: Target;
  readonly words: WebGLTexture;
  readonly dpr: number;
  readonly view: View | null;
  readonly lost: boolean;
}

/** Everything the liquid keeps between frames. */
export interface World {
  readonly tick: FrameRequestCallback;
  readonly onHold: () => void;
  readonly outfit: OutfitName;
  readonly software: boolean;
  readonly frozen: boolean;
  readonly views: readonly View[];
  readonly engines: readonly Engine[];
  /** The next engine, while its shaders compile. */
  readonly building: Promise<void> | null;
  readonly pointer: Pointer;
  readonly governor: Governor;
  /** The liquid's own clock, in seconds. */
  readonly time: number;
  /** When a window last slid, the page was last touched, and a frame was last drawn. 0 is asleep. */
  readonly movedAt: number;
  readonly touchedAt: number;
  readonly drawnAt: number;
  readonly frame: number;
  readonly dirty: boolean;
}
