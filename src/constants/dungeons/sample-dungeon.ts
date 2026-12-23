import type { DungeonDefinition } from '~/types/dungeon';
import type { DialogueScene } from '~/types/dialogue';
import { buildDialogueScene } from '~/lib/dialogue-scene';
import { MOSS_GOLEM, SWAMP_FROG } from '~/constants/enemies/world-00';
import { ANCIENT_CHEST_LOOT } from '~/constants/maps/map-00/loot-tables';
import { DUNGEON_BG_IMAGES } from '~/constants/dungeon-backgrounds';

const [CAVE_BG_1, CAVE_BG_2] = DUNGEON_BG_IMAGES;

// ─── Dialogue (named consts, shared by reference) ─────────────────────

const CAVE_INTRO: DialogueScene = buildDialogueScene('sample-cave-intro', [
  { speakerId: 'gm', text: 'Damp air, dripping water, and a cave mouth that swallows your torchlight whole.' },
  { speakerId: 'rogue', text: "Something down there just stopped moving. That's never good." },
  { speakerId: 'mage', text: 'Frogs. I can smell them from here.' },
  { speakerId: 'gm', text: 'Roll initiative.' },
]);

const BOSS_INTRO: DialogueScene = buildDialogueScene('sample-boss-intro', [
  { speakerId: 'gm', text: 'The passage opens into a vast hollow. Two shapes of moss and stone rise from the dark.' },
  { speakerId: 'warrior', text: 'Two of them? You said one boss.' },
  { speakerId: 'gm', text: 'I said one boss fight.' },
  { speakerId: 'healer', text: "Stay together. I can't heal you from across the cave." },
  { speakerId: 'mage', text: "Moss burns. I'll handle the rest." },
]);

/**
 * A throwaway dungeon used to exercise the full run loop end-to-end. Reuses
 * existing enemies and a chest loot table. Floor 1 `[dialogue, combat]`, Floor 2
 * `[chest]` (no battle), Floor 3 boss `[dialogue, combat, chest]`.
 */
export const SAMPLE_DUNGEON: DungeonDefinition = {
  id: 'sample-cave',
  name: 'Echoing Hollow',
  backgroundImage: CAVE_BG_1,
  floors: [
    {
      id: 'sample-floor-1',
      name: 'Vanguard Gate',
      events: [
        { type: 'dialogue', scene: CAVE_INTRO },
        {
          type: 'combat',
          encounter: {
            enemies: [
              { ...SWAMP_FROG, id: 'swamp-frog-1', name: 'Swamp Frog A' },
              { ...SWAMP_FROG, id: 'swamp-frog-2', name: 'Swamp Frog B' },
            ],
          },
        },
      ],
    },
    {
      id: 'sample-floor-2',
      name: 'Hidden Cache',
      backgroundImage: CAVE_BG_2,
      events: [{ type: 'chest', loot: ANCIENT_CHEST_LOOT }],
    },
    {
      id: 'sample-floor-3',
      name: 'The Deep Hollow',
      isBoss: true,
      events: [
        { type: 'dialogue', scene: BOSS_INTRO },
        {
          type: 'combat',
          encounter: {
            enemies: [
              { ...MOSS_GOLEM, id: 'moss-golem-1', name: 'Moss Golem A' },
              { ...MOSS_GOLEM, id: 'moss-golem-2', name: 'Moss Golem B' },
            ],
          },
        },
        { type: 'chest', loot: ANCIENT_CHEST_LOOT },
      ],
    },
  ],
};
