/**
 * Volume for each copy of a sound that starts several times at once, so the group stays close to
 * the level of a single one instead of piling up.
 *
 * @param volume Volume the sound plays at on its own.
 * @param count How many copies start together.
 * @returns The volume to play each copy at.
 */
export function getStackedVolume(volume: number, count: number): number {
  return volume / Math.sqrt(Math.max(1, count));
}
