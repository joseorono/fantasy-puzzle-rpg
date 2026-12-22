import type { DungeonDefinition } from '~/types/dungeon';
import type { DialogueScene } from '~/types/dialogue';
import { buildDialogueScene } from '~/lib/dialogue-scene';
import { MUMMY, PHARAOH, TOMB_BAT, TOMB_SKELETON } from '~/constants/enemies/world-00/desert';
import { PHARAOHS_TREASURE_LOOT, TOMB_OFFERING_LOOT } from '~/constants/maps/map-03-desert/loot-tables';
import { DUNGEON_BG_IMAGES } from '~/constants/dungeon-backgrounds';

// Stand-ins until the tomb has backgrounds of its own.
const [TOMB_BG_1, TOMB_BG_2] = DUNGEON_BG_IMAGES;

const TOMB_INTRO: DialogueScene = buildDialogueScene('pharaohs-tomb-intro', [
  { speakerId: 'gm', text: 'Two holes in the wall. Cold air breathes out of both.' },
  { speakerId: 'warrior', text: 'Left.' },
  { speakerId: 'rogue', text: 'Right! Left is always the trapped one.' },
  { speakerId: 'healer', text: 'Perhaps we should consider this carefully.' },
  { speakerId: 'gm', text: 'They join up after three steps.' },
  { speakerId: 'mage', text: 'You let us argue about that?' },
  { speakerId: 'gm', text: 'You were having fun. The bats were asleep, too.' },
]);

const PHARAOH_INTRO: DialogueScene = buildDialogueScene('pharaohs-tomb-boss', [
  { speakerId: 'gm', text: 'The lid of the great sarcophagus slides open, one slow inch at a time.' },
  { speakerId: 'warrior', text: 'We could just hit it while it does that.' },
  { speakerId: 'healer', text: 'We are standing in his bedroom, Leon.' },
  { speakerId: 'mystery', text: 'WHO WAKES THE KING?' },
  { speakerId: 'mage', text: 'Robin did.' },
  { speakerId: 'rogue', text: 'Mira!' },
]);

/**
 * The Desert's dungeon, entered through the two holes in the south wall of the ruins.
 * Four floors: bats at the breach, the burial hall, a chest to catch a breath, then the Pharaoh.
 */
export const PHARAOHS_TOMB: DungeonDefinition = {
  id: 'pharaohs-tomb',
  name: 'Pharaoh’s Tomb',
  backgroundImage: TOMB_BG_1,
  floors: [
    {
      id: 'pharaohs-tomb-floor-1',
      name: 'Broken Wall',
      events: [
        { type: 'dialogue', scene: TOMB_INTRO },
        {
          type: 'combat',
          encounter: {
            enemies: [
              { ...TOMB_BAT, id: 'tomb-bat-1', name: 'Tomb Bat A' },
              { ...TOMB_SKELETON, id: 'tomb-skeleton-1' },
              { ...TOMB_BAT, id: 'tomb-bat-2', name: 'Tomb Bat B' },
              { ...TOMB_BAT, id: 'tomb-bat-3', name: 'Tomb Bat C' },
            ],
          },
        },
      ],
    },
    {
      id: 'pharaohs-tomb-floor-2',
      name: 'Burial Hall',
      events: [
        {
          type: 'combat',
          encounter: {
            enemies: [
              { ...TOMB_SKELETON, id: 'tomb-skeleton-1', name: 'Tomb Skeleton A' },
              { ...MUMMY, id: 'mummy-1' },
              { ...TOMB_BAT, id: 'tomb-bat-1' },
              { ...TOMB_SKELETON, id: 'tomb-skeleton-2', name: 'Tomb Skeleton B' },
            ],
          },
        },
      ],
    },
    {
      id: 'pharaohs-tomb-floor-3',
      name: 'Offering Room',
      backgroundImage: TOMB_BG_2,
      events: [{ type: 'chest', loot: TOMB_OFFERING_LOOT }],
    },
    {
      id: 'pharaohs-tomb-floor-4',
      name: 'Royal Chamber',
      backgroundImage: TOMB_BG_2,
      isBoss: true,
      events: [
        { type: 'dialogue', scene: PHARAOH_INTRO },
        {
          type: 'combat',
          encounter: {
            enemies: [
              { ...MUMMY, id: 'mummy-1', name: 'Mummy A' },
              { ...PHARAOH, id: 'pharaoh-1' },
              { ...MUMMY, id: 'mummy-2', name: 'Mummy B' },
            ],
          },
        },
        { type: 'chest', loot: PHARAOHS_TREASURE_LOOT },
      ],
    },
  ],
};
