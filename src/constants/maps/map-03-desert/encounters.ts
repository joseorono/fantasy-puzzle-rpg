import type { EncounterDefinition } from '~/types/map-node';
import { DINO_REX, DINO_TRI, STONE_GOLEM } from '~/constants/enemies/world-00';
import {
  JACKAL,
  MUMMY,
  OBELISK_GUARDIAN,
  SHARD_GOLEM,
  TOMB_BAT,
  TOMB_SKELETON,
} from '~/constants/enemies/world-00/desert';

/**
 * Enemy encounter compositions for the Desert, grouped by zone in walking order. Most fights
 * field four enemies; ones with a Dino or the boss field three so the enemy row still fits.
 * Each key corresponds to a node ID from nodes.ts, or a FOE id from foes.ts.
 */
export const DESERT_ENCOUNTERS: Record<string, EncounterDefinition> = {
  // ─── South dunes (tier 1) ──────────────────────────────────────────────
  desert_battle_1: {
    enemies: [
      { ...JACKAL, id: 'jackal-1', name: 'Jackal A' },
      { ...JACKAL, id: 'jackal-2', name: 'Jackal B' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1' },
      { ...JACKAL, id: 'jackal-3', name: 'Jackal C' },
    ],
  },
  desert_battle_2: {
    enemies: [
      { ...DINO_REX, id: 'dino-rex-1', name: 'Dino Rex A' },
      { ...JACKAL, id: 'jackal-1' },
      { ...DINO_REX, id: 'dino-rex-2', name: 'Dino Rex B' },
    ],
  },
  desert_battle_3: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...JACKAL, id: 'jackal-1', name: 'Jackal A' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
      { ...JACKAL, id: 'jackal-2', name: 'Jackal B' },
    ],
  },
  desert_battle_4: {
    enemies: [
      { ...JACKAL, id: 'jackal-1', name: 'Jackal A' },
      { ...SHARD_GOLEM, id: 'shard-golem-1' },
      { ...JACKAL, id: 'jackal-2', name: 'Jackal B' },
      { ...JACKAL, id: 'jackal-3', name: 'Jackal C' },
    ],
  },
  desert_battle_5: {
    enemies: [
      { ...JACKAL, id: 'jackal-1', name: 'Jackal A' },
      { ...DINO_REX, id: 'dino-rex-1' },
      { ...JACKAL, id: 'jackal-2', name: 'Jackal B' },
    ],
  },
  desert_battle_6: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...SHARD_GOLEM, id: 'shard-golem-1' },
      { ...JACKAL, id: 'jackal-1' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
    ],
  },

  // ─── Gate: Canyon Gate ─────────────────────────────────────────────────
  desert_battle_7: {
    enemies: [
      { ...SHARD_GOLEM, id: 'shard-golem-1', name: 'Shard Golem A' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
      { ...SHARD_GOLEM, id: 'shard-golem-2', name: 'Shard Golem B' },
    ],
  },

  // ─── Before the ruins (tier 2) ─────────────────────────────────────────
  desert_battle_8: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...JACKAL, id: 'jackal-1' },
      { ...SHARD_GOLEM, id: 'shard-golem-1' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
    ],
  },
  desert_battle_9: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...SHARD_GOLEM, id: 'shard-golem-1' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
      { ...TOMB_BAT, id: 'tomb-bat-1' },
    ],
  },
  desert_battle_10: {
    enemies: [
      { ...SHARD_GOLEM, id: 'shard-golem-1', name: 'Shard Golem A' },
      { ...JACKAL, id: 'jackal-1' },
      { ...SHARD_GOLEM, id: 'shard-golem-2', name: 'Shard Golem B' },
      { ...SHARD_GOLEM, id: 'shard-golem-3', name: 'Shard Golem C' },
    ],
  },

  // ─── Inside the ruins — optional. Gate: Temple Steps ───────────────────
  desert_battle_11: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...SHARD_GOLEM, id: 'shard-golem-1' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-3', name: 'Tomb Skeleton C' },
    ],
  },
  desert_battle_12: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...MUMMY, id: 'mummy-1' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
      { ...TOMB_BAT, id: 'tomb-bat-1' },
    ],
  },
  desert_battle_13: {
    enemies: [
      { ...SHARD_GOLEM, id: 'shard-golem-1', name: 'Shard Golem A' },
      { ...MUMMY, id: 'mummy-1' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1' },
      { ...SHARD_GOLEM, id: 'shard-golem-2', name: 'Shard Golem B' },
    ],
  },

  // ─── North dunes (tier 3). Gate: Sandstone Pass ────────────────────────
  desert_battle_14: {
    enemies: [
      { ...SHARD_GOLEM, id: 'shard-golem-1', name: 'Shard Golem A' },
      { ...DINO_REX, id: 'dino-rex-1' },
      { ...SHARD_GOLEM, id: 'shard-golem-2', name: 'Shard Golem B' },
    ],
  },
  desert_battle_15: {
    enemies: [
      { ...JACKAL, id: 'jackal-1', name: 'Jackal A' },
      { ...DINO_REX, id: 'dino-rex-1' },
      { ...JACKAL, id: 'jackal-2', name: 'Jackal B' },
    ],
  },
  desert_battle_16: {
    enemies: [
      { ...TOMB_BAT, id: 'tomb-bat-1', name: 'Tomb Bat A' },
      { ...TOMB_BAT, id: 'tomb-bat-2', name: 'Tomb Bat B' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1' },
      { ...TOMB_BAT, id: 'tomb-bat-3', name: 'Tomb Bat C' },
    ],
  },
  desert_battle_17: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1' },
      { ...SHARD_GOLEM, id: 'shard-golem-1', name: 'Shard Golem A' },
      { ...SHARD_GOLEM, id: 'shard-golem-2', name: 'Shard Golem B' },
      { ...JACKAL, id: 'jackal-1' },
    ],
  },

  // ─── Canyon pocket ─────────────────────────────────────────────────────
  desert_battle_18: {
    enemies: [
      { ...DINO_REX, id: 'dino-rex-1', name: 'Dino Rex A' },
      { ...DINO_REX, id: 'dino-rex-2', name: 'Dino Rex B' },
      { ...DINO_REX, id: 'dino-rex-3', name: 'Dino Rex C' },
    ],
  },
  desert_battle_19: {
    enemies: [
      { ...SHARD_GOLEM, id: 'shard-golem-1', name: 'Shard Golem A' },
      { ...DINO_REX, id: 'dino-rex-1' },
      { ...SHARD_GOLEM, id: 'shard-golem-2', name: 'Shard Golem B' },
    ],
  },

  // ─── Obelisk road (tier 4). Gate: Obelisk Gate ─────────────────────────
  desert_battle_20: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...MUMMY, id: 'mummy-1' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
      { ...SHARD_GOLEM, id: 'shard-golem-1' },
    ],
  },
  desert_battle_21: {
    enemies: [
      { ...SHARD_GOLEM, id: 'shard-golem-1', name: 'Shard Golem A' },
      { ...MUMMY, id: 'mummy-1' },
      { ...SHARD_GOLEM, id: 'shard-golem-2', name: 'Shard Golem B' },
      { ...TOMB_BAT, id: 'tomb-bat-1' },
    ],
  },
  desert_battle_22: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...MUMMY, id: 'mummy-1' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-3', name: 'Tomb Skeleton C' },
    ],
  },

  // ─── Area boss, guarding the exit ──────────────────────────────────────
  desert_boss_1: {
    enemies: [
      { ...SHARD_GOLEM, id: 'shard-golem-1', name: 'Shard Golem A' },
      { ...OBELISK_GUARDIAN, id: 'obelisk-guardian-1' },
      { ...SHARD_GOLEM, id: 'shard-golem-2', name: 'Shard Golem B' },
    ],
  },

  // ─── Roaming FOEs (keys match ids in foes.ts) ──────────────────────────
  desert_foe_1: {
    enemies: [
      { ...DINO_TRI, id: 'dino-tri-1', name: 'Dino Tri A' },
      { ...DINO_TRI, id: 'dino-tri-2', name: 'Dino Tri B' },
      { ...DINO_TRI, id: 'dino-tri-3', name: 'Dino Tri C' },
    ],
  },
  desert_foe_2: {
    enemies: [
      { ...DINO_TRI, id: 'dino-tri-1', name: 'Dino Tri A' },
      { ...DINO_TRI, id: 'dino-tri-2', name: 'Dino Tri B' },
      { ...DINO_TRI, id: 'dino-tri-3', name: 'Dino Tri C' },
    ],
  },
  desert_foe_3: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-3', name: 'Tomb Skeleton C' },
    ],
  },
  desert_foe_4: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-3', name: 'Tomb Skeleton C' },
    ],
  },
  desert_foe_5: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...STONE_GOLEM, id: 'stone-golem-1' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
    ],
  },
  desert_foe_6: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...MUMMY, id: 'mummy-1' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
    ],
  },
  desert_foe_7: {
    enemies: [
      { ...TOMB_BAT, id: 'tomb-bat-1', name: 'Tomb Bat A' },
      { ...TOMB_BAT, id: 'tomb-bat-2', name: 'Tomb Bat B' },
      { ...TOMB_BAT, id: 'tomb-bat-3', name: 'Tomb Bat C' },
    ],
  },
  desert_foe_8: {
    enemies: [
      { ...DINO_TRI, id: 'dino-tri-1', name: 'Dino Tri A' },
      { ...DINO_TRI, id: 'dino-tri-2', name: 'Dino Tri B' },
      { ...DINO_TRI, id: 'dino-tri-3', name: 'Dino Tri C' },
    ],
  },
  desert_foe_9: {
    enemies: [
      { ...SHARD_GOLEM, id: 'shard-golem-1', name: 'Shard Golem A' },
      { ...STONE_GOLEM, id: 'stone-golem-1' },
      { ...SHARD_GOLEM, id: 'shard-golem-2', name: 'Shard Golem B' },
    ],
  },
  desert_foe_10: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-3', name: 'Tomb Skeleton C' },
    ],
  },
  desert_foe_11: {
    enemies: [
      { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
      { ...MUMMY, id: 'mummy-1' },
      { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
    ],
  },
};
