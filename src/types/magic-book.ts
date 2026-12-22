/** One animation of the magic book: a grid of equal frames, read left to right, top to bottom. */
export interface BookClip {
  sheet: string;
  frameCount: number;
  cols: number;
  /** One pass through every frame. */
  durationMs: number;
  /** Passes played back to back. Default 1. */
  passes?: number;
}

export type BookClipName = 'open' | 'turn' | 'riffle';

/** A single run of a clip. A new object starts a new run. */
export interface BookPlayback {
  clip: BookClipName;
  /** Plays last frame to first: `open` closes the book, `turn` flips a page back. */
  isReversed: boolean;
  /** Holds the first frame this long before moving. */
  delayMs?: number;
}
