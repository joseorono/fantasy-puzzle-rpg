import { SIMULTANEOUS_SOUND_EXPONENT } from '~/constants/audio';
import type { ComboFade } from '~/types/audio-types';

/**
 * Volume for each copy of a sound that starts several times at once, so the group stays close to
 * the level of a single one instead of piling up.
 *
 * @param volume Volume the sound plays at on its own.
 * @param count How many copies start together.
 * @returns The volume to play each copy at.
 */
export function getStackedVolume(volume: number, count: number): number {
  return volume / Math.max(1, count) ** SIMULTANEOUS_SOUND_EXPONENT;
}

/**
 * Share of its volume a repeated sound keeps at a given step of a combo.
 *
 * @param fade How fast the sound fades and how low it goes.
 * @param cascadeLevel Chain depth: 0 is the player's own move, which always plays in full.
 * @returns A multiplier for the sound's volume.
 */
export function getComboFade(fade: ComboFade, cascadeLevel: number): number {
  if (cascadeLevel <= 0) return 1;
  return Math.max(fade.floor, fade.rate ** cascadeLevel);
}
