/** Pacing of the DEFEAT card and the game over book that follows it. */
export const DEFEAT_EPILOGUE_TIMING = {
  /**
   * The DEFEAT card ignores Continue and Enter for this long after it appears, so the tile clicks
   * still landing as the party falls can't dismiss it unseen.
   */
  cardInputDelayMs: 1000,
  /** Battle and DEFEAT card fade to black. */
  fadeToBlackMs: 600,
  /** The library fades in from black, and later back out to it. */
  sceneFadeMs: 600,
  /** The closed book rests on the desk this long before it opens. */
  bookRestMs: 700,
  /** What's written on a page fades in over this long. */
  pageFadeInMs: 350,
  /** ...and is gone this soon after the page starts to turn. */
  pageFadeOutMs: 150,
  /** A page ignores input for this long after it settles, so a double-click can't pick from it. */
  pageInputDelayMs: 350,
  /** A pressed choice dips and flashes, and the others fade, before the book moves. */
  pressMs: 240,
  /** Loading a save riffles the pages (`BOOK_CLIPS.riffle`); the fade to black starts this far in. */
  riffleFadeDelayMs: 350,
} as const;
