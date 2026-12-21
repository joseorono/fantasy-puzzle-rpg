import { useEffect, useState } from 'react';
import type { AnimationEvent, CSSProperties } from 'react';
import { cn, getRandomElement } from '~/lib/utils';
import { DEFEAT_EPILOGUE_TIMING } from '~/constants/defeat-epilogue';
import { DEFEAT_GM_LINES } from '~/constants/flavor-text/defeat-lines';
import { GM_CHAR } from '~/constants/dialogue/characters';
import { KeyboardKeys, isConfirmKey } from '~/constants/keyboard';
import { useWindowKeyDown } from '~/hooks/use-window-keydown';
import { IndigolayDivider } from '~/components/dividers/indigolay-divider';

type EpiloguePhase = 'fading' | 'speaking' | 'leaving';

interface DefeatEpilogueProps {
  /** Called once the line has faded out and the screen is black again. */
  onDone: () => void;
}

/** Fades the defeated battle to black and lets the Game Master say a line before the title screen. */
export function DefeatEpilogue({ onDone }: DefeatEpilogueProps) {
  const [line] = useState(() => getRandomElement(DEFEAT_GM_LINES));
  const [phase, setPhase] = useState<EpiloguePhase>('fading');

  // A JS timer, not a keyframe, so reduced motion drops the fades but keeps the hold.
  useEffect(() => {
    if (phase !== 'speaking') return;
    const timeoutId = setTimeout(() => setPhase('leaving'), DEFEAT_EPILOGUE_TIMING.holdMs);
    return () => clearTimeout(timeoutId);
  }, [phase]);

  function skip() {
    if (phase === 'speaking') setPhase('leaving');
  }

  useWindowKeyDown((event) => {
    if (!isConfirmKey(event.key) && event.key !== KeyboardKeys.Escape) return;
    event.preventDefault();
    skip();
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
