import * as z from 'zod'; // This leads to a smaller bundle size somehow

/** Volume as shown in the options sliders: an integer percentage from 0 to 100. */
export const volumePercentSchema = z.number().int().min(0).max(100);
export type VolumePercent = z.infer<typeof volumePercentSchema>;

export const mutedSchema = z.boolean();

/** The audio settings persisted to localStorage by the options menu. */
export const audioSettingsSchema = z.object({
  masterVolume: volumePercentSchema,
  musicVolume: volumePercentSchema,
  sfxVolume: volumePercentSchema,
  muted: mutedSchema,
});
export type AudioSettings = z.infer<typeof audioSettingsSchema>;

/** Which track a battle plays; the tracks live in `BATTLE_MUSIC`. */
export type BattleMusicKey = 'standard' | 'foe' | 'boss';

/** Sounds that repeat on every step of a combo; each has its own row in `COMBO_SOUND_FADE`. */
export type ComboSoundKey = 'attack' | 'crit' | 'bomb' | 'match';

/** How a repeated sound gets quieter as a combo grows. */
export interface ComboFade {
  /** Share of the volume kept on each further step: 0.85 is 15% quieter every time, 1 never fades. */
  rate: number;
  /** Lowest share of the volume it fades to. */
  floor: number;
}

/** The part of a recording to play, in seconds from its start. */
export interface SoundClip {
  startSeconds: number;
  endSeconds: number;
}
