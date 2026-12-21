/** Pacing of the DEFEAT card and the black Game Master beat between it and the title screen. */
export const DEFEAT_EPILOGUE_TIMING = {
  /**
   * The DEFEAT card ignores every click (Continue included) for this long after it appears, so the
   * tile clicks still landing as the party falls can't dismiss it unseen.
   */
  cardInputDelayMs: 1000,
  /** Battle and DEFEAT card fade to black. */
  fadeToBlackMs: 600,
  /** The GM line fades in, and later out, over this long. */
  textFadeMs: 500,
  /** Once the line is up, a click or key can skip the hold only after this long. */
  lineSkipDelayMs: 1000,
  /** How long the line holds before moving on by itself. */
  holdMs: 2500,
} as const;
