import { useEffect, useState } from 'react';
import { useSetAtom } from 'jotai';
import { MAP_LOADING_MIN_DURATION_MS } from '~/constants/loading-screen';
import {
  LOADING_TICK_SOUND,
  LOADING_TICK_VOLUME,
  LOADING_TICK_INTERVAL_MS,
  LOADING_TICK_SPEED,
  LOADING_TOCK_SPEED,
} from '~/constants/audio';
import { soundService } from '~/services/sound-service';
import { isMapLoadingScreenActiveAtom } from '~/stores/app-atoms';

interface UseMapLoadingScreenOptions {
  /** Whether this mount gets a loading screen at all (map entry, not a return from battle). */
  isEnabled: boolean;
  /** The map has finished drawing. */
  isReady: boolean;
}

/**
 * Holds the map loading screen up until the map is ready AND `MAP_LOADING_MIN_DURATION_MS`
 * has passed, whichever comes last.
 */
export function useMapLoadingScreen({ isEnabled, isReady }: UseMapLoadingScreenOptions) {
  const [hasMinElapsed, setHasMinElapsed] = useState(!isEnabled);
  const setIsActive = useSetAtom(isMapLoadingScreenActiveAtom);

  useEffect(() => {
    if (!isEnabled) return;
    const timeoutId = setTimeout(() => setHasMinElapsed(true), MAP_LOADING_MIN_DURATION_MS);
    return () => clearTimeout(timeoutId);
  }, [isEnabled]);

  const isVisible = isEnabled && !(isReady && hasMinElapsed);

  useEffect(() => {
    setIsActive(isVisible);
    return () => setIsActive(false);
  }, [isVisible, setIsActive]);

  // The gears turn for as long as the screen is up: one tick a second, alternating
  // pitch for the tick-tock. Stops when the fade-out starts, not when it ends.
  useEffect(() => {
    if (!isVisible || !LOADING_TICK_SOUND) return;
    const tickSound = LOADING_TICK_SOUND;
    let isTock = false;
    const tick = () => {
      isTock = !isTock;
      soundService.playSound(tickSound, LOADING_TICK_VOLUME, 0, 0, isTock ? LOADING_TOCK_SPEED : LOADING_TICK_SPEED);
    };
    tick();
    const intervalId = setInterval(tick, LOADING_TICK_INTERVAL_MS);
    return () => clearInterval(intervalId);
  }, [isVisible]);

  return { isVisible };
}
