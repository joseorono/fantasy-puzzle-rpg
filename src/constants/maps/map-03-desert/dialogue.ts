import type { DialogueScene } from '~/types/dialogue';
import type { DialogueTrigger } from '~/types/map';
import { buildDialogueScene } from '~/lib/dialogue-scene';

/**
 * Tiles that prompt a dialogue scene when the player walks onto them.
 * `scene` keys into DESERT_DIALOGUE_SCENES below. The arrival row spans its corridor, and
 * tiles that share a scene play it once.
 */
export const DESERT_DIALOGUE_TRIGGERS: DialogueTrigger[] = [
  { row: 73, col: 81, scene: 'desert-arrival' },
  { row: 73, col: 82, scene: 'desert-arrival' },
  { row: 73, col: 83, scene: 'desert-arrival' },
  { row: 73, col: 84, scene: 'desert-arrival' },
  { row: 73, col: 85, scene: 'desert-arrival' },
];

/**
 * Pre-fight and map dialogue scenes for the Desert.
 *
 * Keys match the `dialogueScene` values on nodes in nodes.ts, plus
 * the DESERT_DIALOGUE_TRIGGERS scene keys.
 */
export const DESERT_DIALOGUE_SCENES: Record<string, DialogueScene> = {
  // ─── Pre-fight dialogues (referenced by node dialogueScene) ─────────
  'tomb-watch': buildDialogueScene('tomb-watch', [
    { speakerId: 'gm', text: 'Two holes in the temple wall. Between them, the dead stand at attention.' },
    { speakerId: 'rogue', text: 'Are they guarding the way in?' },
    { speakerId: 'mage', text: 'Or the way out. Think about it.' },
    { speakerId: 'rogue', text: 'I would rather not.' },
  ]),
  'obelisk-guardian': buildDialogueScene('obelisk-guardian', [
    { speakerId: 'gm', text: 'One last obelisk stands across the garden road. Then it stands up.' },
    { speakerId: 'warrior', text: 'Finally. Something my size.' },
    { speakerId: 'healer', text: 'It is three times your size, Leon.' },
    { speakerId: 'mage', text: 'Do not tell him. This is the most useful he gets.' },
  ]),

  // ─── Mystery node scenes ────────────────────────────────────────────
  'cave-mouth': buildDialogueScene('cave-mouth', [
    { speakerId: 'gm', text: 'A cave opens in the rocks. Your torch does not reach the back wall.' },
    { speakerId: 'warrior', text: 'So we go in.' },
    { speakerId: 'gm', text: 'I have not drawn the map for that one yet.' },
    { speakerId: 'mage', text: 'Then we do not go in.' },
  ]),

  // ─── Trigger scenes ─────────────────────────────────────────────────
  'desert-arrival': buildDialogueScene('desert-arrival', [
    { speakerId: 'gm', text: 'The willow gate closes behind you, and the shade goes with it. Session three begins.' },
    { speakerId: 'warrior', text: 'Sand. I can work with sand.' },
    { speakerId: 'healer', text: 'Please drink some water, everyone.' },
    { speakerId: 'rogue', text: 'There are ruins to the north. With holes in them!' },
    { speakerId: 'mage', text: 'Robin, holes are not a selling point.' },
  ]),
};
