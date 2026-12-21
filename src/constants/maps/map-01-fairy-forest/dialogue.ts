import type { DialogueScene } from '~/types/dialogue';
import type { DialogueTrigger } from '~/types/map';
import { buildDialogueScene } from '~/lib/dialogue-scene';

/**
 * Tiles that prompt a dialogue scene when the player walks onto them.
 * `scene` keys into FAIRY_FOREST_DIALOGUE_SCENES below.
 */
export const FAIRY_FOREST_DIALOGUE_TRIGGERS: DialogueTrigger[] = [
  { row: 70, col: 111, scene: 'forest-arrival' },
  { row: 13, col: 45, scene: 'whispering-crossroads' },
];

/**
 * Pre-fight and map dialogue scenes for the Fairy Forest.
 *
 * Keys match the `dialogueScene` values on nodes in nodes.ts, plus
 * the FAIRY_FOREST_DIALOGUE_TRIGGERS scene keys.
 */
export const FAIRY_FOREST_DIALOGUE_SCENES: Record<string, DialogueScene> = {
  // ─── Pre-fight dialogues (referenced by node dialogueScene) ─────────
  'glade-ambush': buildDialogueScene('glade-ambush', [
    { speakerId: 'gm', text: 'Something in the ferns has been keeping pace with you.' },
    { speakerId: 'rogue', text: 'Frogs. Big ones.' },
    { speakerId: 'mage', text: 'How big is big?' },
    { speakerId: 'gm', text: 'Roll initiative and find out.' },
  ]),
  'elder-treant': buildDialogueScene('elder-treant', [
    { speakerId: 'gm', text: 'The old oak at the end of the path is not an oak.' },
    { speakerId: 'mage', text: "Its bark's gone grey. Something has been feeding on it." },
    { speakerId: 'healer', text: 'Can we help it?' },
    { speakerId: 'mage', text: "Not while it's swinging at us." },
    { speakerId: 'warrior', text: 'Then we calm it down the hard way.' },
  ]),

  // ─── Mystery node scenes ────────────────────────────────────────────
  'fairy-ring': buildDialogueScene('fairy-ring', [
    { speakerId: 'gm', text: "A ring of pale mushrooms. The grass inside hasn't been stepped on in a long time." },
    { speakerId: 'rogue', text: "I'm stepping in." },
    { speakerId: 'mystery', text: 'Not yet.' },
    { speakerId: 'rogue', text: "...I'm not stepping in." },
  ]),

  // ─── Trigger scenes ─────────────────────────────────────────────────
  'forest-arrival': buildDialogueScene('forest-arrival', [
    { speakerId: 'gm', text: 'The forge stairs give way to a dirt trail under the trees. Session two begins.' },
    { speakerId: 'mage', text: 'Stay on the trail. I mean it, Robin.' },
    { speakerId: 'rogue', text: 'Why does everyone always say my name when they say that?' },
  ]),
  'whispering-crossroads': buildDialogueScene('whispering-crossroads', [
    {
      speakerId: 'gm',
      text: 'Someone has carved two arrows into a trunk here. One points east. The other points south, and has been scratched out.',
    },
    { speakerId: 'mage', text: "So we're going south." },
    { speakerId: 'healer', text: 'Mira, the warning is right there.' },
  ]),
};
