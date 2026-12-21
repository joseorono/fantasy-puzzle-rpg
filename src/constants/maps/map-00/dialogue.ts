import type { DialogueScene } from '~/types/dialogue';
import type { DialogueTrigger } from '~/types/map';
import { buildDialogueScene } from '~/lib/dialogue-scene';
import {
  TEST_DIALOGUE_SCENE,
  SIMPLE_DIALOGUE_SCENE,
  CUTSCENE_WITH_NARRATOR,
} from '~/constants/dialogue/scenes/test-scene';

/**
 * Tiles that prompt a dialogue scene when the player walks onto them.
 * `scene` keys into MAP_00_DIALOGUE_SCENES below.
 */
export const MAP_00_DIALOGUE_TRIGGERS: DialogueTrigger[] = [
  { row: 6, col: 36, scene: 'test' },
  { row: 22, col: 15, scene: 'simple' },
  { row: 27, col: 40, scene: 'narrator' },
  { row: 55, col: 19, scene: 'test' },
  { row: 31, col: 83, scene: 'simple' },
  { row: 13, col: 71, scene: 'narrator' },
];

/**
 * Pre-fight and map dialogue scenes for map-00.
 *
 * Keys match the `dialogueScene` values on nodes in nodes.ts, plus
 * the MAP_00_DIALOGUE_TRIGGERS keys ('test', 'simple', 'narrator').
 */
export const MAP_00_DIALOGUE_SCENES: Record<string, DialogueScene> = {
  // ─── Pre-fight dialogues (referenced by node dialogueScene) ─────────
  'forest-encounter': buildDialogueScene('forest-encounter', [
    { speakerId: 'gm', text: 'The trees grow thick here, and something stirs in the undergrowth.' },
    { speakerId: 'rogue', text: 'Three of them. No, four. Okay, a lot.' },
    { speakerId: 'warrior', text: 'Good. I was getting bored.' },
  ]),
  'mountain-pass': buildDialogueScene('mountain-pass', [
    { speakerId: 'gm', text: 'A cold wind howls through the narrow pass ahead.' },
    { speakerId: 'mage', text: 'Too quiet. Whoever wrote this pass wants us nervous.' },
    { speakerId: 'gm', text: 'I have no idea what you mean.' },
  ]),
  'ancient-guardian': buildDialogueScene('ancient-guardian', [
    { speakerId: 'gm', text: 'Stone grinds against stone as an ancient guardian rises to its full height.' },
    { speakerId: 'warrior', text: 'That thing is enormous.' },
    { speakerId: 'healer', text: 'Then it hits hard. Keep your Guard up, and I will keep you standing.' },
    { speakerId: 'mage', text: 'And aim for the cracks. Even stone has a weak colour.' },
  ]),

  // ─── Existing test scenes (used by coordinate-based DIALOGUE_TRIGGERS) ──
  test: TEST_DIALOGUE_SCENE,
  simple: SIMPLE_DIALOGUE_SCENE,
  narrator: CUTSCENE_WITH_NARRATOR,
};
