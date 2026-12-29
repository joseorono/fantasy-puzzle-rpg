import { useEffect, useRef, useState } from 'react';
import type { AnimationEvent, CSSProperties, KeyboardEvent, PointerEvent } from 'react';
import { cn, getRandomElement } from '~/lib/utils';
import {
  SoundNames,
  LIBRARY_AMBIENCE_SOUND,
  LIBRARY_AMBIENCE_VOLUME,
  QUILL_WRITE_SOUND,
  QUILL_WRITE_VOLUME,
  JOURNAL_TICK_SOUND,
  JOURNAL_TICK_VOLUME,
  JOURNAL_TICK_SPEED,
} from '~/constants/audio';
import { BOOK_LIBRARY_IMAGE, BOOK_MAP_IMAGE } from '~/constants/magic-book';
import { DEFEAT_EPILOGUE_TIMING } from '~/constants/defeat-epilogue';
import { DEFEAT_GM_LINES_BY_SETTING } from '~/constants/flavor-text/defeat-lines';
import { GM_CHAR } from '~/constants/dialogue/characters';
import { getNavDirection, isCancelKey, isConfirmKey } from '~/constants/keyboard';
import type { SaveSlotId } from '~/constants/storage-keys';
import { useKeyboardSelection } from '~/hooks/use-keyboard-selection';
import { useSaveSlots } from '~/hooks/use-save-game';
import { useWindowKeyDown } from '~/hooks/use-window-keydown';
import { soundService } from '~/services/sound-service';
import { MagicBook } from '~/components/book/magic-book';
import { ToffecBeigeCornersWrapper } from '~/components/cursor/toffec-beige-corners-wrapper';
import { IndigolayDivider } from '~/components/dividers/indigolay-divider';
import { SaveLoadMenu } from '~/components/save-load/save-load-menu';
import { ToffecSquareButton } from '~/components/ui-custom/toffec-square-button';
import type {
  DefeatEpilogueChoice,
  DefeatEpiloguePage,
  DefeatEpiloguePhase,
  DefeatSetting,
} from '~/types/defeat-epilogue';
import type { BookPlayback } from '~/types/magic-book';

/** Cursor tick shared by keyboard moves and pointer hovers over anything selectable. */
function playCursorTick() {
  soundService.playSound(SoundNames.clickChangeTab, 0.35, 0.1, 0.05);
}

const PAGE_TITLES: Record<DefeatEpiloguePage, string> = {
  menu: 'Game Over',
  saves: 'Load a Save',
};

const CHOICES: readonly { id: DefeatEpilogueChoice; label: string; icon: string }[] = [
  { id: 'continue', label: 'Continue', icon: '/assets/icons/indigolay/Icon_history.png' },
  { id: 'load', label: 'Load a Save', icon: '/assets/icons/indigolay/icon-autosave.png' },
  { id: 'main-menu', label: 'Main Menu', icon: '/assets/icons/indigolay/icon-move-to-start.png' },
];

interface DefeatEpilogueProps {
  /** Where the party fell; picks the pool the line is drawn from. */
  setting: DefeatSetting;
  /** Both are called once the screen is black again. */
  onLoadSlot: (slotId: SaveSlotId) => void;
  onMainMenu: () => void;
}

/**
 * The game over screen: the Game Master's book opens on a library desk with a line about the
 * defeat and a choice of where to go next. Saves are listed on the page after it.
 */
export function DefeatEpilogue({ setting, onLoadSlot, onMainMenu }: DefeatEpilogueProps) {
  const [line] = useState(() => getRandomElement(DEFEAT_GM_LINES_BY_SETTING[setting]));
  const [phase, setPhase] = useState<DefeatEpiloguePhase>('fading');
  const [page, setPage] = useState<DefeatEpiloguePage>('menu');
  const [playback, setPlayback] = useState<BookPlayback | null>(null);
  const [isInputArmed, setIsInputArmed] = useState(false);
  const [pressedChoice, setPressedChoice] = useState<DefeatEpilogueChoice | null>(null);
  const [chosenSlotId, setChosenSlotId] = useState<SaveSlotId | null>(null);
  /** What the pressed choice does, once its reaction has played. */
  const pressActionRef = useRef<(() => void) | null>(null);
  /** What to do once the screen is black. */
  const exitRef = useRef<(() => void) | null>(null);
  const { mostRecentSlotId } = useSaveSlots();

  const choices = CHOICES.filter(({ id }) => id !== 'continue' || mostRecentSlotId !== null);
  function isChoiceDisabled(id: DefeatEpilogueChoice) {
    return id === 'load' && mostRecentSlotId === null;
  }
  const selection = useKeyboardSelection(
    choices.map(({ id }) => [{ id, disabled: isChoiceDisabled(id) }]),
    { onMove: () => playCursorTick() },
  );

  const canAct = phase === 'idle' && isInputArmed;

  // The library crackles with candle fire for as long as the epilogue is up.
  useEffect(() => {
    if (!LIBRARY_AMBIENCE_SOUND) return;
    const ambienceSound = LIBRARY_AMBIENCE_SOUND;
    soundService.startMusic(ambienceSound, LIBRARY_AMBIENCE_VOLUME, { fadeIn: true });
    return () => soundService.stopMusic(ambienceSound);
  }, []);

  // The GM's quill writes the line once, as the menu page first settles in.
  const hasQuillWrittenRef = useRef(false);
  useEffect(() => {
    if (phase !== 'idle' || page !== 'menu' || hasQuillWrittenRef.current) return;
    hasQuillWrittenRef.current = true;
    if (QUILL_WRITE_SOUND) soundService.playSound(QUILL_WRITE_SOUND, QUILL_WRITE_VOLUME, 0.05, 0.03);
  }, [phase, page]);

  useEffect(() => {
    if (phase !== 'idle') return;
    const timeoutId = setTimeout(() => setIsInputArmed(true), DEFEAT_EPILOGUE_TIMING.pageInputDelayMs);
    return () => {
      clearTimeout(timeoutId);
      setIsInputArmed(false);
    };
  }, [phase, page]);

  useEffect(() => {
    if (phase !== 'pressing') return;
    const timeoutId = setTimeout(() => pressActionRef.current?.(), DEFEAT_EPILOGUE_TIMING.pressMs);
    return () => clearTimeout(timeoutId);
  }, [phase]);

  function press(action: () => void) {
    soundService.playSound(SoundNames.mechanicalClick, 0.5);
    pressActionRef.current = action;
    setPhase('pressing');
  }

  function leave(onBlack: () => void) {
    exitRef.current = onBlack;
    setPhase('leaving');
  }

  /** The fade starts while the pages are still flying. */
  function loadSlotWithRiffle(slotId: SaveSlotId) {
    setPlayback({ clip: 'riffle', isReversed: false });
    leave(() => onLoadSlot(slotId));
  }

  function closeBook() {
    setPlayback({ clip: 'open', isReversed: true });
    setPhase('closing');
  }

  function turnPage() {
    selection.clear();
    setPlayback({ clip: 'turn', isReversed: page === 'saves' });
    setPhase('turning');
  }

  function handleChoice(id: DefeatEpilogueChoice) {
    if (!canAct || isChoiceDisabled(id)) return;
    setPressedChoice(id);
    if (id === 'load') press(turnPage);
    else if (id === 'main-menu') press(closeBook);
    else if (mostRecentSlotId !== null) press(() => loadSlotWithRiffle(mostRecentSlotId));
  }

  function handleSlot(slotId: SaveSlotId) {
    if (!canAct) return;
    setChosenSlotId(slotId);
    press(() => loadSlotWithRiffle(slotId));
  }

  function handleBack() {
    if (!canAct || page !== 'saves') return;
    soundService.playSound(SoundNames.mechanicalClick, 0.5);
    turnPage();
  }

  function handleChoiceHover(id: DefeatEpilogueChoice) {
    if (isChoiceDisabled(id)) return;
    playCursorTick();
  }

  /** Last slot card the pointer ticked for, so crossing children of one card doesn't re-tick. */
  const hoverCardRef = useRef<HTMLElement | null>(null);

  function handleSavesPointerOver(event: PointerEvent<HTMLDivElement>) {
    const card = (event.target as HTMLElement).closest<HTMLElement>('.save-slot-card');
    if (card === hoverCardRef.current) return;
    hoverCardRef.current = card;
    if (!card || card.classList.contains('save-slot-card--disabled')) return;
    // Slots tick the journal page turn on keyboard moves — the pointer gets the same.
    if (JOURNAL_TICK_SOUND)
      soundService.playSound(JOURNAL_TICK_SOUND, JOURNAL_TICK_VOLUME, 0.1, 0.05, JOURNAL_TICK_SPEED);
  }

  function handlePlaybackEnd() {
    // The riffle runs out under the fade; the book keeps its last frame.
    if (phase === 'leaving') return;
    if (phase === 'closing') {
      leave(onMainMenu);
      return;
    }
    if (phase === 'turning') setPage(page === 'menu' ? 'saves' : 'menu');
    setPressedChoice(null);
    setPlayback(null);
    setPhase('idle');
  }

  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (event.animationName === 'defeat-epilogue-cover-in') {
      setPlayback({ clip: 'open', isReversed: false, delayMs: DEFEAT_EPILOGUE_TIMING.bookRestMs });
      setPhase('opening');
    }
    if (event.animationName === 'defeat-epilogue-scene-out') exitRef.current?.();
  }

  /**
   * Enter and Space belong to the focused button, not to the arrow-key selection the window handlers
   * act on. Moving that selection drops the focus, so the two never disagree.
   */
  function handleButtonKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const direction = getNavDirection(event.key);
    if (direction === 'up' || direction === 'down') event.currentTarget.blur();
    if (!isConfirmKey(event.key)) return;
    event.stopPropagation();
    if (event.repeat) event.preventDefault();
  }

  // Claimed in the capture phase: the pause menu's own cancel binding would otherwise take the key first.
  useWindowKeyDown(
    (event) => {
      if (!isCancelKey(event.key)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!event.repeat) handleBack();
    },
    page === 'saves',
    { capture: true },
  );

  // The saves page drives its own list.
  useWindowKeyDown((event) => {
    if (event.defaultPrevented || page !== 'menu') return;

    const direction = getNavDirection(event.key);
    if (direction === 'up' || direction === 'down') {
      event.preventDefault();
      if (canAct) selection.move(direction);
    } else if (isConfirmKey(event.key)) {
      event.preventDefault();
      if (event.repeat || selection.selectedId === null) return;
      handleChoice(selection.selectedId as DefeatEpilogueChoice);
    }
  });

  const isPageLeaving = phase === 'turning' || phase === 'closing' || phase === 'leaving';
  // Leaving by Main Menu: the book is already shut, so there is no page to write on.
  const isBookShut = phase === 'leaving' && playback?.clip === 'open';
  const hasContent = phase === 'idle' || phase === 'pressing' || (isPageLeaving && !isBookShut);
  const exitDelayMs = playback?.clip === 'riffle' ? DEFEAT_EPILOGUE_TIMING.riffleFadeDelayMs : 0;

  return (
    <div
      className="defeat-epilogue"
      style={
        {
          '--defeat-epilogue-cover-ms': `${DEFEAT_EPILOGUE_TIMING.fadeToBlackMs}ms`,
          '--defeat-epilogue-scene-ms': `${DEFEAT_EPILOGUE_TIMING.sceneFadeMs}ms`,
          '--defeat-epilogue-exit-delay-ms': `${exitDelayMs}ms`,
          '--defeat-epilogue-press-ms': `${DEFEAT_EPILOGUE_TIMING.pressMs}ms`,
          '--defeat-epilogue-page-in-ms': `${DEFEAT_EPILOGUE_TIMING.pageFadeInMs}ms`,
          '--defeat-epilogue-page-out-ms': `${DEFEAT_EPILOGUE_TIMING.pageFadeOutMs}ms`,
        } as CSSProperties
      }
      onAnimationEnd={handleAnimationEnd}
      role="dialog"
      aria-label="Game over"
    >
      {phase !== 'fading' && (
        <div className={cn('defeat-epilogue__scene', phase === 'leaving' && 'defeat-epilogue__scene--leaving')}>
          <img src={BOOK_LIBRARY_IMAGE} alt="" className="defeat-epilogue__library" draggable={false} />
          <div className="defeat-epilogue__dim" />

          <MagicBook playback={playback} onPlaybackEnd={handlePlaybackEnd} className="defeat-epilogue__book">
            {hasContent && (
              <div
                key={page}
                className={cn(
                  'defeat-epilogue__content',
                  isPageLeaving && 'defeat-epilogue__content--leaving',
                  !canAct && 'defeat-epilogue__content--inert',
                )}
              >
                <h2 className="defeat-epilogue__banner title-sign title-sign--large title-sign--text-gold indigolay-art">
                  <span className="title-sign__text pixel-font">{PAGE_TITLES[page]}</span>
                </h2>

                {page === 'menu' && (
                  <>
                    <div className="defeat-epilogue__page defeat-epilogue__page--left">
                      <img src={BOOK_MAP_IMAGE} alt="" className="defeat-epilogue__map" draggable={false} />
                      <GameMasterLine line={line} />
                    </div>

                    <div className="defeat-epilogue__page defeat-epilogue__page--right">
                      {/* Narrow windows only show this page, so the line comes along. */}
                      <div className="defeat-epilogue__narrow-line">
                        <GameMasterLine line={line} />
                      </div>
                      {choices.map(({ id, label, icon }) => (
                        <ToffecBeigeCornersWrapper
                          key={id}
                          forceDisplay={selection.isSelected(id) || pressedChoice === id}
                          className={cn(
                            'defeat-epilogue__choice-corners',
                            pressedChoice === id && 'defeat-epilogue__choice-corners--pressed',
                            pressedChoice !== null &&
                              pressedChoice !== id &&
                              'defeat-epilogue__choice-corners--passed-over',
                          )}
                        >
                          <button
                            type="button"
                            className="defeat-epilogue__choice pixel-font"
                            disabled={isChoiceDisabled(id)}
                            onClick={() => handleChoice(id)}
                            onKeyDown={handleButtonKeyDown}
                            onPointerEnter={() => handleChoiceHover(id)}
                          >
                            <img src={icon} alt="" className="defeat-epilogue__choice-icon" />
                            {label}
                          </button>
                        </ToffecBeigeCornersWrapper>
                      ))}
                    </div>
                  </>
                )}

                {page === 'saves' && (
                  <>
                    <div className="defeat-epilogue__saves" onPointerOver={handleSavesPointerOver}>
                      <SaveLoadMenu
                        variant="book"
                        mode="load"
                        keyboardActive={canAct}
                        chosenSlotId={chosenSlotId}
                        onLoadSlot={handleSlot}
                      />
                    </div>
                    <ToffecSquareButton
                      className="defeat-epilogue__back"
                      variant="medieval1"
                      hasBg
                      aria-label="Back"
                      onClick={handleBack}
                      onKeyDown={handleButtonKeyDown}
                      onPointerEnter={() => playCursorTick()}
                    />
                  </>
                )}
              </div>
            )}
          </MagicBook>
        </div>
      )}
    </div>
  );
}

function GameMasterLine({ line }: { line: string }) {
  return (
    <>
      <p className="defeat-epilogue__speaker pixel-font">{GM_CHAR.name}</p>
      <IndigolayDivider variant="bronze" className="my-2" />
      <p className="defeat-epilogue__line pixel-font">{line}</p>
    </>
  );
}
