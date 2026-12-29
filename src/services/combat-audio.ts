/**
 * Combat Audio Feedback System
 * Resolves and plays per-class action sounds for match-3 hero actions.
 * All tuning lives in `CLASS_ATTACK_SOUNDS` (~/constants/audio) — edit there to
 * reassign sounds or retune gains and pitches without touching logic.
 */

import { soundService } from './sound-service';
import {
  CLASS_ATTACK_SOUNDS,
  CLASS_DEATH_VOICES,
  CLASS_SKILL_SOUNDS,
  HEAVY_ATTACK_MIN_ORBS,
  MEDIUM_ATTACK_MIN_ORBS,
  SKILL_SOUND_OVERRIDES,
  type MatchIntensity,
} from '~/constants/audio';
import type { CharacterClass } from '~/types/rpg-elements';

/** Default humanizing variance applied when a spec doesn't override it. */
const DEFAULT_VOLUME_VARIANCE = 0.06;
const DEFAULT_SPEED_VARIANCE = 0.04;

/**
 * Classifies a cleared-orb count into an attack intensity tier.
 * Ordinary matches (3 orbs) are light; big lines and bomb-boosted clears climb.
 *
 * @param orbCount - Orbs the move cleared (the same count damage scales off)
 * @returns The tier indexing `CLASS_ATTACK_SOUNDS`
 */
export function getMatchIntensity(orbCount: number): MatchIntensity {
  if (orbCount >= HEAVY_ATTACK_MIN_ORBS) return 'heavy';
  if (orbCount >= MEDIUM_ATTACK_MIN_ORBS) return 'medium';
  return 'light';
}

/**
 * Plays the match action sound for one hero: their class's attack at the intensity the
 * orb count earns. The healer's row is a heal, because matching yellow never deals damage.
 *
 * @param characterClass - The acting hero's class
 * @param orbCount - Orbs the move cleared, driving the intensity tier
 * @param volumeScale - Share of the usual volume to play at, for combos and heroes acting together
 */
export function playClassActionSound(characterClass: CharacterClass, orbCount: number, volumeScale: number = 1): void {
  const spec = CLASS_ATTACK_SOUNDS[characterClass][getMatchIntensity(orbCount)];
  soundService.playSound(
    spec.sound,
    spec.volume * volumeScale,
    spec.volumeVariance ?? DEFAULT_VOLUME_VARIANCE,
    spec.speedVariance ?? DEFAULT_SPEED_VARIANCE,
    spec.speed ?? 1,
  );
}

/**
 * Plays the ultimate-activation sound for one hero: their class's skill sound, unless the
 * skill itself has an override (the rogue's single-target shots fire one arrow, not the
 * class volley).
 *
 * @param characterClass - The acting hero's class
 * @param skillId - The fired skill's stable id, e.g. `rogue-aimed-shot`
 */
export function playClassSkillSound(characterClass: CharacterClass, skillId: string): void {
  const spec = SKILL_SOUND_OVERRIDES[skillId] ?? CLASS_SKILL_SOUNDS[characterClass];
  soundService.playSound(
    spec.sound,
    spec.volume,
    spec.volumeVariance ?? DEFAULT_VOLUME_VARIANCE,
    spec.speedVariance ?? DEFAULT_SPEED_VARIANCE,
    spec.speed ?? 1,
  );
}

/**
 * Plays the death voice for one fallen hero. Two recordings cover the party — the pitch
 * offset baked into `CLASS_DEATH_VOICES` is what makes two heroes sharing a recording
 * sound like different people.
 *
 * @param characterClass - The fallen hero's class
 */
export function playClassDeathVoice(characterClass: CharacterClass): void {
  const spec = CLASS_DEATH_VOICES[characterClass];
  soundService.playSound(
    spec.sound,
    spec.volume,
    spec.volumeVariance ?? DEFAULT_VOLUME_VARIANCE,
    spec.speedVariance ?? DEFAULT_SPEED_VARIANCE,
    spec.speed ?? 1,
  );
}
