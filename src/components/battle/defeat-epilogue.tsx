import { useEffect, useState } from 'react';
import type { AnimationEvent, CSSProperties } from 'react';
import { cn, getRandomElement } from '~/lib/utils';
import { DEFEAT_EPILOGUE_TIMING } from '~/constants/defeat-epilogue';
import { DEFEAT_GM_LINES_BY_SETTING } from '~/constants/flavor-text/defeat-lines';
import { GM_CHAR } from '~/constants/dialogue/characters';
import { KeyboardKeys, isConfirmKey } from '~/constants/keyboard';
import { useWindowKeyDown } from '~/hooks/use-window-keydown';
import { IndigolayDivider } from '~/components/dividers/indigolay-divider';
import type { DefeatEpiloguePhase, DefeatSetting } from '~/types/defeat-epilogue';

interface DefeatEpilogueProps {
  /** Where the party fell; picks the pool the line is drawn from. */
  setting: DefeatSetting;
  /** Called once the line has faded out and the screen is black again. */
  onDone: () => void;
}

/** Fades the defeated battle to black and lets the Game Master say a line before the title screen. */
export function DefeatEpilogue({ setting, onDone }: DefeatEpilogueProps) {
  const [line] = useState(() => getRandomElement(DEFEAT_GM_LINES_BY_SETTING[setting]));
  const [phase, setPhase] = useState<DefeatEpiloguePhase>('fading');
  const [isSkipArmed, setIsSkipArmed] = useState(false);

  // JS timers, not keyframes, so reduced motion drops the fades but keeps the hold and the skip delay.
  useEffect(() => {
    if (phase !== 'speaking') return;
    const armId = setTimeout(() => setIsSkipArmed(true), DEFEAT_EPILOGUE_TIMING.lineSkipDelayMs);
    const holdId = setTimeout(() => setPhase('leaving'), DEFEAT_EPILOGUE_TIMING.holdMs);
    return () => {
      clearTimeout(armId);
      clearTimeout(holdId);
    };
  }, [phase]);

  function skip() {
    if (phase === 'speaking' && isSkipArmed) setPhase('leaving');
  }

  useWindowKeyDown((event) => {
    if (!isConfirmKey(event.key) && event.key !== KeyboardKeys.Escape) return;
    event.preventDefault();
    // The Enter that pressed Continue, if held, must not auto-repeat through the line.
    if (!event.repeat) skip();
  });

  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (event.animationName === 'defeat-epilogue-cover-in') setPhase('speaking');
    if (event.animationName === 'defeat-epilogue-text-out') onDone();
  }

  return (
    <div
      className="defeat-epilogue"
      style={
        {
          '--defeat-epilogue-cover-ms': `${DEFEAT_EPILOGUE_TIMING.fadeToBlackMs}ms`,
          '--defeat-epilogue-text-ms': `${DEFEAT_EPILOGUE_TIMING.textFadeMs}ms`,
        } as CSSProperties
      }
      onAnimationEnd={handleAnimationEnd}
      onClick={skip}
      role="status"
      aria-live="polite"
    >
      {phase !== 'fading' && (
        <div className={cn('defeat-epilogue__text', phase === 'leaving' && 'defeat-epilogue__text--leaving')}>
          <p className="defeat-epilogue__speaker pixel-font">{GM_CHAR.name}</p>
          <IndigolayDivider variant="defeat" className="my-2" />
          <p className="defeat-epilogue__line pixel-font">{line}</p>
        </div>
      )}
    </div>
  );
}
