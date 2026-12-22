import { atom } from 'jotai';

/**
 * Whether the player has started the game (left the title/start menu and entered gameplay).
 *
 * `GameLoader` uses this as the menu↔game gate: the start menu flips it to `true`, and flows
 * like a game-over flip it back to `false` to return the player to the start menu.
 */
export const isGameStartedAtom = atom(false);

/**
 * Whether "Press Start" has been passed this session. Coming back to the title after that (a game
 * over) lands on the main menu instead.
 */
export const isPressStartDismissedAtom = atom(false);

/** True while the map loading screen covers the map. Blocks the pause menu like a dialogue does. */
export const isMapLoadingScreenActiveAtom = atom(false);
