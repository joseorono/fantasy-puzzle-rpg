import type { DungeonDefinition } from '~/types/dungeon';
import { SAMPLE_DUNGEON } from './sample-dungeon';
import { EASY_DUNGEON } from './easy-dungeon';
import { PHARAOHS_TOMB } from './pharaohs-tomb';

/**
 * Registry of all authored dungeons, keyed by `DungeonDefinition.id`.
 * Add new dungeon constants here so `getDungeonById` can resolve them.
 */
export const DUNGEONS: Record<string, DungeonDefinition> = {
  [SAMPLE_DUNGEON.id]: SAMPLE_DUNGEON,
  [EASY_DUNGEON.id]: EASY_DUNGEON,
  [PHARAOHS_TOMB.id]: PHARAOHS_TOMB,
};

export { SAMPLE_DUNGEON, EASY_DUNGEON, PHARAOHS_TOMB };
