/** Pacing of the black Game Master beat between the DEFEAT card and the title screen. */
export const DEFEAT_EPILOGUE_TIMING = {
  /** Battle and DEFEAT card fade to black. */
  fadeToBlackMs: 600,
  /** The GM line fades in, and later out, over this long. */
  textFadeMs: 500,
  /** How long the line holds before moving on by itself (any click or key skips it). */
  holdMs: 2500,
} as const;
