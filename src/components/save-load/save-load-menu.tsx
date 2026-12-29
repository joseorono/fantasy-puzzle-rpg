import { useEffect, useRef } from 'react';
import {
  JOURNAL_TICK_SOUND,
  JOURNAL_TICK_VOLUME,
  JOURNAL_TICK_SPEED,
  JOURNAL_LOAD_SOUND,
  JOURNAL_LOAD_VOLUME,
  SoundNames,
} from '~/constants/audio';
import { getNavDirection, isConfirmKey } from '~/constants/keyboard';
import { MANUAL_SAVE_SLOT_IDS, SAVE_SLOT_LABELS, type SaveSlotId } from '~/constants/storage-keys';
import { useConfirm } from '~/hooks/use-confirm';
import { useKeyboardSelection } from '~/hooks/use-keyboard-selection';
import { useSaveGameActions, useSaveSlots } from '~/hooks/use-save-game';
import { useWindowKeyDown } from '~/hooks/use-window-keydown';
import { soundService } from '~/services/sound-service';
import { cn } from '~/lib/utils';
import { SaveSlotCard, type SaveSlotCardVariant } from './save-slot-card';
import { FrostyRpgIcon } from '../sprite-icons/frost-icons';

/** Load offers the autosave first — it's usually the newest thing on disk. */
const LOAD_SLOT_ORDER: readonly SaveSlotId[] = ['autosave', ...MANUAL_SAVE_SLOT_IDS];

interface SaveLoadMenuProps {
  /** `scroll` lists scrolls on a board; `book` writes the slots onto an open book, two per page. */
  variant?: SaveSlotCardVariant;
  mode: 'save' | 'load';
  /** Host's title (e.g. a NarikHeading), rendered in one bottom-aligned row with the hint. */
  heading?: React.ReactNode;
  /** The hosting surface has handed the keyboard to this pane. */
  keyboardActive?: boolean;
  /** Fired when ← should hand the keyboard back to the host's own nav (the pause sidebar). */
  onExitToSidebar?: () => void;
  /** Confirm before loading — used in-game, where a load discards unsaved progress. */
  confirmLoad?: boolean;
  /** Fired after a successful load, so the host can close itself. */
  onLoaded?: () => void;
  /** Takes over the load itself, for a host that has to play its exit first. */
  onLoadSlot?: (slotId: SaveSlotId) => void;
  /** The slot being loaded while the host plays its exit: it reacts, and the others fade. */
  chosenSlotId?: SaveSlotId | null;
}

/**
 * The save/load slot list, shared by the pause menu tabs and the title-screen modal.
 * Save mode writes the three manual slots; load mode restores any slot including the
 * autosave. Destructive actions (overwrite, load-over-progress, delete) all confirm.
 */
export function SaveLoadMenu({
  variant = 'scroll',
  mode,
  heading,
  keyboardActive = false,
  onExitToSidebar,
  confirmLoad,
  onLoaded,
  onLoadSlot,
  chosenSlotId = null,
}: SaveLoadMenuProps) {
  const { slots } = useSaveSlots();
  const { saveToSlot, loadSlot, deleteSlot } = useSaveGameActions();
  const confirm = useConfirm();

  const slotIds = mode === 'save' ? MANUAL_SAVE_SLOT_IDS : LOAD_SLOT_ORDER;

  /** Set while the pane selects its first slot by itself, which the book does without a sound. */
  const isRevealingRef = useRef(false);

  const selection = useKeyboardSelection(
    slotIds.map((id) => [{ id, disabled: mode === 'load' && slots[id] === null }]),
    {
      onMove: () => {
        if (variant !== 'book') soundService.playSound(SoundNames.clickChangeTab, 0.35, 0.1, 0.05);
        else if (JOURNAL_TICK_SOUND && !isRevealingRef.current)
          soundService.playSound(JOURNAL_TICK_SOUND, JOURNAL_TICK_VOLUME, 0.1, 0.05, JOURNAL_TICK_SPEED);
      },
    },
  );

  // Entering the pane reveals the first slot right away (not on the next keypress).
  const selectionRef = useRef(selection);
  selectionRef.current = selection;
  useEffect(() => {
    if (!keyboardActive || selectionRef.current.selectedId !== null) return;
    isRevealingRef.current = true;
    selectionRef.current.move('down');
    isRevealingRef.current = false;
  }, [keyboardActive]);

  async function handleActivate(slotId: SaveSlotId) {
    if (mode === 'save') {
      if (slots[slotId]) {
        const ok = await confirm({
          title: 'Overwrite Save?',
          icon: <FrostyRpgIcon name="sealedScroll" size={32} />,
          message: `${SAVE_SLOT_LABELS[slotId]} already holds a save. It will be replaced.`,
          confirmLabel: 'Overwrite',
          variant: 'danger',
        });
        if (!ok) return;
      }
      saveToSlot(slotId);
      return;
    }

    if (!slots[slotId]) return;

    if (confirmLoad) {
      const ok = await confirm({
        title: 'Load Game?',
        icon: <FrostyRpgIcon name="openBook" size={32} />,
        message: 'Any progress since your last save will be lost.',
        confirmLabel: 'Load',
        variant: 'danger',
      });
      if (!ok) return;
    }

    if (onLoadSlot) {
      onLoadSlot(slotId);
      return;
    }

    // In the menu, before navigation: once the loader is up, anything still
    // sounding is heard as the loader's own (see the constant's rationale).
    if (JOURNAL_LOAD_SOUND) soundService.playSound(JOURNAL_LOAD_SOUND, JOURNAL_LOAD_VOLUME, 0.1);
    loadSlot(slotId);
    onLoaded?.();
  }

  async function handleDelete(slotId: SaveSlotId) {
    const ok = await confirm({
      title: 'Delete Save?',
      icon: <FrostyRpgIcon name="skull" size={32} />,
      message: `${SAVE_SLOT_LABELS[slotId]} will be erased for good.`,
      confirmLabel: 'Delete',
      variant: 'danger',
    });
    if (!ok) return;
    deleteSlot(slotId);
    soundService.playSound(SoundNames.mechanicalClick, 0.5);
  }

  // ↑↓ move the cursor, ← hands the keyboard back to the host from any row, Enter acts.
  useWindowKeyDown((event) => {
    if (event.defaultPrevented) return;

    const direction = getNavDirection(event.key);

    if (direction === 'up' || direction === 'down') {
      event.preventDefault();
      selection.move(direction);
      return;
    }

    if (direction === 'left') {
      event.preventDefault();
      // The start-menu host has no sidebar to return to, so it keeps its cursor.
      if (!onExitToSidebar) return;
      selection.clear();
      onExitToSidebar();
      return;
    }

    if (isConfirmKey(event.key)) {
      event.preventDefault();
      if (event.repeat) return;
      const selectedId = selection.selectedId as SaveSlotId | null;
      if (selectedId) void handleActivate(selectedId);
    }
  }, keyboardActive);

  return (
    <div className={cn('save-load-menu', variant === 'book' && 'save-load-menu--book')}>
      {variant !== 'book' && (
        <div className="save-load-menu__header">
          <span className="save-load-menu__title">{heading}</span>
          <p className="save-load-menu__hint pixel-font">
            {mode === 'save' ? 'Choose a slot to save your progress.' : 'Choose a save to load.'}
          </p>
        </div>
      )}
      <div className="save-load-menu__list">
        {slotIds.map((slotId) => (
          <SaveSlotCard
            key={slotId}
            variant={variant}
            className={cn(
              chosenSlotId === slotId && 'save-slot-card-wrapper--chosen',
              chosenSlotId !== null && chosenSlotId !== slotId && 'save-slot-card-wrapper--passed-over',
            )}
            slotId={slotId}
            save={slots[slotId]}
            mode={mode}
            selected={selection.isSelected(slotId) || chosenSlotId === slotId}
            disabled={mode === 'load' && slots[slotId] === null}
            onActivate={() => void handleActivate(slotId)}
            onDelete={slotId === 'autosave' ? undefined : () => void handleDelete(slotId)}
          />
        ))}
      </div>
    </div>
  );
}
