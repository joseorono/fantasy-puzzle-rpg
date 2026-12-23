import { useEffect, useRef, useState } from 'react';
import { isReducedMotion } from '~/lib/reduced-motion';
import type { ExpGainTimeline } from '~/lib/leveling-system';
import { soundService } from '~/services/sound-service';
import {
  EXP_FILL_TICK_SOUND,
  EXP_FILL_TICK_VOLUME,
  EXP_FILL_TICK_INTERVAL_MS,
  EXP_FILL_TICK_SPEED_START,
  EXP_FILL_TICK_SPEED_END,
} from '~/constants/audio';

/** Milliseconds of fill time per percent travelled (a full 0→100 fill ≈ 600ms before clamping). */
const FILL_MS_PER_PERCENT = 6;
/** Clamp so tiny fills still read and huge multi-level chains stay snappy. */
const MIN_SEGMENT_MS = 250;
const MAX_SEGMENT_MS = 600;
/** How long the bar holds at 100% (badge popped) before resetting for the next level. */
const LEVEL_UP_PAUSE_MS = 320;

/** Ease-out so each fill decelerates as it lands. */
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export interface ExpGainAnimationOptions {
  /**
   * Fired once each time the bar crosses a level threshold, at the moment the level
   * ticks up and the bar lands on 100% (just before the badge pops). Use for level-up SFX.
   * @param newLevel - The level just reached.
   */
  onLevelUp?: (newLevel: number) => void;
  /**
   * Fast-forwards to the finished state. Flipping this true mid-flight cancels the running
   * animation and jumps to the same end state Reduced Motion produces.
   */
  skip?: boolean;
}

export interface ExpGainAnimationState {
  /** Current bar fill (0–100). */
  percentage: number;
  /** Currently displayed level (ticks up as the bar crosses each threshold). */
  level: number;
  /** Increments on every level-up — use as a React `key` to re-trigger the badge pop. */
  badgeKey: number;
  /** True once at least one level-up has occurred (gates the badge). */
  hasLeveledUp: boolean;
  /** True once the whole timeline has finished animating. */
  isComplete: boolean;
}

/**
 * The state the bar settles on once the whole timeline has played: the last segment's fill,
 * the fully-gained level, and the badge popped once per level. Shared by the Reduced Motion
 * and skip paths so both land on exactly the same frame.
 *
 * @param timeline - The character's animation timeline (must have at least one segment)
 * @returns The finished animation state
 */
function getFinalAnimationState(timeline: ExpGainTimeline): ExpGainAnimationState {
  const last = timeline.segments[timeline.segments.length - 1];
  return {
    percentage: last.toPercent,
    level: timeline.startLevel + timeline.totalLevelUps,
    badgeKey: timeline.totalLevelUps,
    hasLeveledUp: timeline.totalLevelUps > 0,
    isComplete: true,
  };
}

/**
 * Drives a single character's EXP-bar animation from a pre-computed {@link ExpGainTimeline}.
 * Fills the bar to its real position; on each level crossing it fills to 100%, pops the
 * badge, holds briefly, resets to 0%, and refills — once per level gained.
 *
 * Honours the Reduced Motion setting — and {@link ExpGainAnimationOptions.skip} — by jumping
 * straight to the final state.
 *
 * @param timeline - The pure animation timeline for this character (stable identity expected)
 * @param options - Optional callbacks (e.g. {@link ExpGainAnimationOptions.onLevelUp} for SFX)
 * @returns The live animation state to render
 */
export function useExpGainAnimation(
  timeline: ExpGainTimeline,
  options?: ExpGainAnimationOptions,
): ExpGainAnimationState {
  // Held in a ref so a changing callback identity never re-runs the rAF effect below.
  const onLevelUpRef = useRef(options?.onLevelUp);
  onLevelUpRef.current = options?.onLevelUp;
  const skip = options?.skip ?? false;

  const [state, setState] = useState<ExpGainAnimationState>(() => ({
    percentage: timeline.segments[0]?.fromPercent ?? 0,
    level: timeline.startLevel,
    badgeKey: 0,
    hasLeveledUp: false,
    isComplete: timeline.segments.length === 0,
  }));

  useEffect(() => {
    const segments = timeline.segments;
    if (segments.length === 0) return;

    // Skipping mid-flight re-runs this effect; the cleanup below has already cancelled the rAF.
    if (skip || isReducedMotion()) {
      const finalState = getFinalAnimationState(timeline);
      setState(finalState);
      if (timeline.totalLevelUps > 0) onLevelUpRef.current?.(finalState.level);
      return;
    }

    let rafId = 0;
    let cancelled = false;
    let segmentIndex = 0;
    let levelUpsSoFar = 0;
    let segmentStart = -1;
    let pauseUntil = 0;
    let lastTickAt = 0;

    const step = (now: number) => {
      if (cancelled) return;
      const segment = segments[segmentIndex];

      // Hold at 100% after a level-up so the badge pop reads, then reset for the next level.
      if (pauseUntil > 0) {
        if (now < pauseUntil) {
          rafId = requestAnimationFrame(step);
          return;
        }
        pauseUntil = 0;
        segmentStart = now;
        setState((prev) => ({ ...prev, percentage: segment.fromPercent }));
      }

      if (segmentStart < 0) segmentStart = now;

      const span = Math.abs(segment.toPercent - segment.fromPercent);
      const duration = Math.min(MAX_SEGMENT_MS, Math.max(MIN_SEGMENT_MS, span * FILL_MS_PER_PERCENT));
      const t = Math.min(1, (now - segmentStart) / duration);
      const percentage = segment.fromPercent + (segment.toPercent - segment.fromPercent) * easeOutCubic(t);

      if (t < 1) {
        // Charge-up rattle while the bar is moving: a tick every interval, pitch climbing
        // with the fill. The pause branch above returns before this, so the level-up hold
        // stays silent for the badge moment.
        if (EXP_FILL_TICK_SOUND && now - lastTickAt >= EXP_FILL_TICK_INTERVAL_MS) {
          lastTickAt = now;
          const tickSpeed = EXP_FILL_TICK_SPEED_START + t * (EXP_FILL_TICK_SPEED_END - EXP_FILL_TICK_SPEED_START);
          soundService.playSound(EXP_FILL_TICK_SOUND, EXP_FILL_TICK_VOLUME, 0, 0, tickSpeed);
        }
        setState((prev) => ({ ...prev, percentage }));
        rafId = requestAnimationFrame(step);
        return;
      }

      // Segment finished.
      if (segment.levelsUp) {
        levelUpsSoFar += 1;
        const newLevel = segment.level + 1;
        setState((prev) => ({
          ...prev,
          percentage: 100,
          level: newLevel,
          badgeKey: levelUpsSoFar,
          hasLeveledUp: true,
        }));
        // Sound fires with the level tick, while the bar holds at 100% (LEVEL_UP_PAUSE_MS).
        onLevelUpRef.current?.(newLevel);
        segmentIndex += 1;
        if (segmentIndex >= segments.length) {
          setState((prev) => ({ ...prev, isComplete: true }));
          return;
        }
        // Hold at 100% for a beat; the pause branch resets the bar and starts the next fill.
        pauseUntil = now + LEVEL_UP_PAUSE_MS;
        segmentStart = -1;
        rafId = requestAnimationFrame(step);
        return;
      }

      // Final, non-level-up segment: settle at the real partial fill.
      setState((prev) => ({ ...prev, percentage: segment.toPercent, isComplete: true }));
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [timeline, skip]);

  return state;
}
