/** One moment in the life of a piece. */
export interface Moment {
  /** Seconds since it came to life, since the last frame, and since it was sprayed on. */
  readonly time: number;
  readonly seconds: number;
  readonly age: number;
  /** The pointer, in the piece's own units, and whether it is over the piece. */
  readonly hand: { readonly across: number; readonly down: number; readonly over: boolean };
}

/** A piece that moves: a drawing that takes its state in and hands back the next one. */
export interface LivePiece<State> {
  readonly start: State;
  readonly draw: (context: CanvasRenderingContext2D, moment: Moment, state: State) => State;
}
