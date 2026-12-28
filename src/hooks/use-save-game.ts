import { useAtomValue, useStore } from 'jotai';
import { RESET } from 'jotai/utils';
import {
  JOURNAL_AUTOSAVE_SPEED,
  JOURNAL_AUTOSAVE_VOLUME,
  JOURNAL_LOAD_SOUND,
  JOURNAL_LOAD_VOLUME,
  JOURNAL_OVERWRITE_SEQUENCE,
  JOURNAL_SAVE_SOUND,
  JOURNAL_SAVE_VOLUME,
} from '~/constants/audio';
import { DEBUG_MODE } from '~/constants/dev';
import { DEFAULT_MAP_ID, STARTER_MAP_ID } from '~/constants/maps';
import { SAVE_SLOT_IDS, type SaveSlotId } from '~/constants/storage-keys';
import { buildSaveData, computePlaytimeMs, pickMostRecentSlot } from '~/lib/save-game';
import { isGameStartedAtom } from '~/stores/app-atoms';
import { activeDungeonIdAtom, resetDungeonRunAtom } from '~/stores/dungeon-atoms';
import { soundService } from '~/services/sound-service';
import { hydrateGameFromSave, resetGameState, useGameStore } from '~/stores/game-store';
import { basePlaytimeMsAtom, saveIndicatorAtom, saveSlotAtoms, sessionStartedAtAtom } from '~/stores/save-atoms';
import type { SaveGame, SaveGameState } from '~/types/save-game';

/**
 * Reads the persistent slices out of the Zustand store, leaving the router behind.
 * The router holds callbacks and map-definition references that can't be serialized,
 * and loads always resume on the map anyway.
 */
function readPersistentState(): SaveGameState {
  const { resources, party, inventory, mapProgress, floorLootProgress, crafting, progressFlags, dungeonProgress } =
    useGameStore.getState();
  return { resources, party, inventory, mapProgress, floorLootProgress, crafting, progressFlags, dungeonProgress };
}

/**
 * Save-slot commands: writing, loading, deleting and starting over.
 *
 * Deliberately subscription-free — every atom is read imperatively through the Jotai
 * store, so the returned functions keep a stable identity and a gameplay component
 * that only ever autosaves doesn't re-render when a slot changes. Components that
 * need to *display* slots use `useSaveSlots` instead.
 */
export function useSaveGameActions() {
  const store = useStore();

  /**
   * Snapshots the current game into a slot, overwriting whatever was there.
   * Manual slots refuse while a dungeon run is active (see `useIsSaveLocked`); the
   * autosave is exempt because the run-completion autosave fires before the run is torn down.
   */
  function saveToSlot(slotId: SaveSlotId): void {
    if (slotId !== 'autosave' && store.get(activeDungeonIdAtom) !== null) return;
    const isOverwrite = slotId !== 'autosave' && store.get(saveSlotAtoms[slotId]) !== null;
    const { router } = useGameStore.getState();
    store.set(
      saveSlotAtoms[slotId],
      buildSaveData({
        state: readPersistentState(),
        currentMapId: router.viewData.map?.mapId ?? DEFAULT_MAP_ID,
        playtimeMs: computePlaytimeMs(store.get(basePlaytimeMsAtom), store.get(sessionStartedAtAtom), Date.now()),
      }),
    );
    // Flashed here rather than in `autosave()` so manual saves get the badge too, and the
    // slot id is what decides the wording.
    store.set(saveIndicatorAtom, (prev) => ({ id: (prev?.id ?? 0) + 1, isAutosave: slotId === 'autosave' }));
    if (!JOURNAL_SAVE_SOUND) return;
    if (slotId === 'autosave') {
      soundService.playSound(JOURNAL_SAVE_SOUND, JOURNAL_AUTOSAVE_VOLUME, 0.05, 0.03, JOURNAL_AUTOSAVE_SPEED);
    } else if (isOverwrite && JOURNAL_OVERWRITE_SEQUENCE) {
      soundService.playSoundSequence(JOURNAL_OVERWRITE_SEQUENCE);
    } else {
      soundService.playSound(JOURNAL_SAVE_SOUND, JOURNAL_SAVE_VOLUME, 0.05, 0.03);
    }
  }

  /**
   * Writes the autosave slot. Called at major progress beats, never by the player:
   * entering a town node, leaving town, exiting the rewards screen of an overworld
   * fight, and finishing a dungeon. Fights inside a dungeon must not call it — the
   * run is in-memory only, so the one completion autosave is its sole checkpoint.
   */
  function autosave(): void {
    saveToSlot('autosave');
  }

  /**
   * Restores a slot and puts the player back on the map where they saved.
   *
   * Order matters: the in-memory dungeon run is cleared first so a stale run can't be
   * resumed after the store changes underneath it, and `isGameStarted` flips last so a
   * load launched from the title screen swaps to gameplay already hydrated.
   *
   * The history always resets: a load is a fresh timeline, so whatever the menu was opened
   * over (a dungeon run, a dead battle after a defeat) must not be reachable with `goBack()`.
   * Under `DEBUG_MODE` it is then re-seeded with a single debug entry, which is what keeps
   * the map's back button visible — it hides itself when `canGoBack()` is false. For players
   * the map is the entry view with nothing behind it, so the button stays hidden.
   *
   * @param options.silent Skip the journal page-riffle — for hosts that already played
   * their own load ceremony (the defeat epilogue's book riffles its pages on screen).
   * Without this the riffle fires twice, and the copy lands on the map loading screen.
   * @returns Whether the slot held a save. Another tab may have cleared it since it was picked.
   */
  function loadSlot(slotId: SaveSlotId, options?: { silent?: boolean }): boolean {
    const save = store.get(saveSlotAtoms[slotId]);
    if (!save) return false;

    store.set(resetDungeonRunAtom);
    hydrateGameFromSave(save);
    store.set(basePlaytimeMsAtom, save.playtimeMs);
    store.set(sessionStartedAtAtom, Date.now());
    const { goToDebug, goToMap } = useGameStore.getState().actions.router;
    if (DEBUG_MODE) {
      goToDebug({}, { history: 'reset' });
      goToMap({ mapId: save.currentMapId, showLoadingScreen: true });
    } else {
      goToMap({ mapId: save.currentMapId, showLoadingScreen: true }, { history: 'reset' });
    }
    store.set(isGameStartedAtom, true);
    if (JOURNAL_LOAD_SOUND && options?.silent !== true)
      soundService.playSound(JOURNAL_LOAD_SOUND, JOURNAL_LOAD_VOLUME, 0.05, 0.03);
    return true;
  }

  /** Empties a slot, removing its localStorage key entirely. */
  function deleteSlot(slotId: SaveSlotId): void {
    store.set(saveSlotAtoms[slotId], RESET);
  }

  /**
   * Wipes progress back to a fresh game and restarts the playtime clock. Players start on the
   * tutorial map; under `DEBUG_MODE` the reset router leaves them on the Debug view instead.
   */
  function newGame(): void {
    store.set(resetDungeonRunAtom);
    resetGameState();
    store.set(basePlaytimeMsAtom, 0);
    store.set(sessionStartedAtAtom, Date.now());
    if (!DEBUG_MODE) {
      const { goToMap } = useGameStore.getState().actions.router;
      goToMap({ mapId: STARTER_MAP_ID, showLoadingScreen: true }, { history: 'reset' });
    }
  }

  return { saveToSlot, autosave, loadSlot, deleteSlot, newGame };
}

/**
 * Whether manual saving is currently locked. A dungeon run lives only in memory and is
 * discarded on load, so saving mid-run would either lose the run or let the player bail
 * out of it for free. Unlocks once the run is torn down (leave, wipe or finish).
 */
export function useIsSaveLocked(): boolean {
  return useAtomValue(activeDungeonIdAtom) !== null;
}

/**
 * Live contents of the four save slots, for menus that render them. Subscribes, so
 * a save or delete repaints the list immediately.
 */
export function useSaveSlots() {
  const slots: Record<SaveSlotId, SaveGame | null> = {
    'slot-1': useAtomValue(saveSlotAtoms['slot-1']),
    'slot-2': useAtomValue(saveSlotAtoms['slot-2']),
    'slot-3': useAtomValue(saveSlotAtoms['slot-3']),
    autosave: useAtomValue(saveSlotAtoms.autosave),
  };

  return {
    slots,
    /** Slot the title screen's Continue button loads; null when nothing is saved. */
    mostRecentSlotId: pickMostRecentSlot(SAVE_SLOT_IDS.map((slotId) => ({ slotId, save: slots[slotId] }))),
  };
}
