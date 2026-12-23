import type { FoeDefinition } from '~/types/foe';
import {
  BAT_FOE_LOOK,
  DINO_TRI_FOE_LOOK,
  MUMMY_FOE_LOOK,
  SKELETON_FOE_LOOK,
  STONE_GOLEM_FOE_LOOK,
} from '~/constants/enemies/world-00/foe-looks';

/**
 * Roaming enemies in the Desert, in walking order. Every waypoint is a walkable `road` tile
 * (`foe-content.test.ts` checks); `patrol[0]` is the home post.
 * Each id keys an encounter in encounters.ts.
 */
export const DESERT_FOES: FoeDefinition[] = [
  {
    id: 'desert_foe_1',
    name: 'Dino Tri',
    ...DINO_TRI_FOE_LOOK,
    // The open sand between the Boneyard and the Dry Riverbed.
    patrol: [
      { row: 53, col: 56 },
      { row: 51, col: 47 },
      { row: 53, col: 44 },
    ],
  },
  {
    id: 'desert_foe_2',
    name: 'Dino Tri',
    ...DINO_TRI_FOE_LOOK,
    // The east basin, on the way to Thorn Basin.
    patrol: [
      { row: 54, col: 102 },
      { row: 56, col: 107 },
      { row: 54, col: 96 },
    ],
  },
  {
    id: 'desert_foe_3',
    name: 'Tomb Skeletons',
    ...SKELETON_FOE_LOOK,
    // The badlands, between the camp and the Badlands Chest.
    patrol: [
      { row: 62, col: 12 },
      { row: 60, col: 14 },
      { row: 62, col: 17 },
    ],
  },
  {
    id: 'desert_foe_4',
    name: 'Tomb Skeletons',
    ...SKELETON_FOE_LOOK,
    // The foot of the ruins, sweeping past both tomb entrances.
    patrol: [
      { row: 31, col: 25 },
      { row: 31, col: 37 },
      { row: 30, col: 33 },
    ],
  },
  {
    id: 'desert_foe_5',
    name: 'Stone Golem',
    ...STONE_GOLEM_FOE_LOOK,
    isElite: true,
    // The west hall of the ruins, guarding the Pharaoh’s Coffer.
    patrol: [
      { row: 16, col: 14 },
      { row: 16, col: 8 },
      { row: 18, col: 15 },
    ],
  },
  {
    id: 'desert_foe_6',
    name: 'Mummy',
    ...MUMMY_FOE_LOOK,
    isElite: true,
    // The ruins’ east hall.
    patrol: [
      { row: 18, col: 24 },
      { row: 17, col: 30 },
      { row: 20, col: 26 },
    ],
  },
  {
    id: 'desert_foe_7',
    name: 'Tomb Bats',
    ...BAT_FOE_LOOK,
    // The cliff path, around the cave mouth.
    patrol: [
      { row: 4, col: 16 },
      { row: 6, col: 20 },
      { row: 5, col: 30 },
    ],
  },
  {
    id: 'desert_foe_8',
    name: 'Dino Tri',
    ...DINO_TRI_FOE_LOOK,
    // The road between the north dunes and the crossroads.
    patrol: [
      { row: 19, col: 65 },
      { row: 20, col: 70 },
      { row: 20, col: 63 },
    ],
  },
  {
    id: 'desert_foe_9',
    name: 'Stone Golem',
    ...STONE_GOLEM_FOE_LOOK,
    isElite: true,
    // Echo Basin, at the end of the canyon pocket.
    patrol: [
      { row: 38, col: 85 },
      { row: 39, col: 102 },
      { row: 37, col: 92 },
    ],
  },
  {
    id: 'desert_foe_10',
    name: 'Tomb Skeletons',
    ...SKELETON_FOE_LOOK,
    // The obelisk road.
    patrol: [
      { row: 18, col: 87 },
      { row: 19, col: 98 },
      { row: 18, col: 90 },
    ],
  },
  {
    id: 'desert_foe_11',
    name: 'Mummy',
    ...MUMMY_FOE_LOOK,
    isElite: true,
    // The shrine, between the Obelisk Hoard and the Guardian.
    patrol: [
      { row: 15, col: 107 },
      { row: 14, col: 112 },
      { row: 13, col: 109 },
    ],
  },
];
