/**
 * Shared `KeyboardEvent.key` values, centralized so key strings aren't duplicated
 * across keydown handlers. Use a `const` map (not an enum, per project rules).
 */
export const KeyboardKeys = {
  Enter: 'Enter',
  Escape: 'Escape',
  Space: ' ',
  Control: 'Control',
  /** Dismisses transient, non-blocking surfaces. Claimed by nothing else, so it never
   *  competes with the confirm key a view is already using. */
  Backspace: 'Backspace',
  Help: 'h',
  /** Opens and closes the pause menu's Tutorial tab, alongside Help. */
  Tutorial: '?',
  /** Opens and closes the map overview. Its focus traversal is suppressed only when it does. */
  Tab: 'Tab',
  /** Step through a menu's actions where the arrows and WASD are taken, as on the map. */
  CyclePrevious: 'q',
  CycleNext: 'e',
  ArrowUp: 'ArrowUp',
  ArrowDown: 'ArrowDown',
  ArrowLeft: 'ArrowLeft',
  ArrowRight: 'ArrowRight',
} as const;

export type KeyboardKey = (typeof KeyboardKeys)[keyof typeof KeyboardKeys];

/** A directional intent shared by the arrow keys and their WASD equivalents. */
export type NavDirection = 'up' | 'down' | 'left' | 'right';

/**
 * Maps a `KeyboardEvent.key` to a navigation direction. Arrow keys and WASD are
 * treated as equivalents so callers get consistent navigation for free. Single
 * letters are lowercased first so `Shift`-held WASD still resolves.
 */
const NAV_KEY_TO_DIRECTION: Record<string, NavDirection> = {
  [KeyboardKeys.ArrowUp]: 'up',
  [KeyboardKeys.ArrowDown]: 'down',
  [KeyboardKeys.ArrowLeft]: 'left',
  [KeyboardKeys.ArrowRight]: 'right',
  w: 'up',
  s: 'down',
  a: 'left',
  d: 'right',
};

/**
 * Resolves a `KeyboardEvent.key` to a {@link NavDirection}, or `null` when the
 * key isn't a navigation key. Use this instead of comparing key strings directly
 * so WASD and the arrow keys always behave the same.
 */
export function getNavDirection(key: string): NavDirection | null {
  const normalized = key.length === 1 ? key.toLowerCase() : key;
  return NAV_KEY_TO_DIRECTION[normalized] ?? null;
}

/** Whether a key opens a help surface: the town help panel, or the Tutorial tab. Shift+H is accepted as well. */
export function isHelpKey(key: string): boolean {
  return key.length === 1 && key.toLowerCase() === KeyboardKeys.Help;
}

/** Whether a key toggles the pause menu's Tutorial tab: H or ?. */
export function isTutorialKey(key: string): boolean {
  return key === KeyboardKeys.Tutorial || isHelpKey(key);
}

/** Whether a key toggles the map overview. */
export function isMinimapKey(key: string): boolean {
  return key === KeyboardKeys.Tab;
}

/** The step a key takes through a menu's actions: Q back, E forward, `null` for any other key. */
export function getCycleStep(key: string): 1 | -1 | null {
  const normalized = key.toLowerCase();
  if (normalized === KeyboardKeys.CycleNext) return 1;
  if (normalized === KeyboardKeys.CyclePrevious) return -1;
  return null;
}

/** Whether a key confirms/activates the current selection (Enter or Space). */
export function isConfirmKey(key: string): boolean {
  return key === KeyboardKeys.Enter || key === KeyboardKeys.Space;
}

/**
 * Whether a key backs out of the current surface (Escape or Backspace). Both are
 * offered everywhere "back" is meant, so players reaching for either one get it.
 * Callers that also treat Escape as "open" must check for Escape explicitly —
 * Backspace only ever unwinds.
 */
export function isCancelKey(key: string): boolean {
  return key === KeyboardKeys.Escape || key === KeyboardKeys.Backspace;
}

/**
 * Detects whether the running modifier (Shift) is held during a keyboard event.
 * Used by character movement to toggle walk ↔ run speed.
 */
export function isRunModifier(event: KeyboardEvent): boolean {
  return event.shiftKey;
}
