import type { DialogueScene } from '~/types/dialogue';
import { buildDialogueScene } from '~/lib/dialogue-scene';
import { MAGE_CHAR } from '../characters';

/** The night before the guild trial: the whole party plus a townsperson, portraits on both sides. */
export const TEST_DIALOGUE_SCENE: DialogueScene = buildDialogueScene('test-scene-1', [
  { speakerId: 'innkeeper', text: 'Four rooms, or are you lot planning to argue all night?' },
  { speakerId: 'warrior', text: "One more round first. We're celebrating." },
  { speakerId: 'mage', text: 'Celebrating what? The trial is tomorrow.' },
  { speakerId: 'warrior', text: 'Celebrating early. Saves time.' },
  { speakerId: 'rogue', text: 'I heard the Apprentice Forge is haunted.', emotion: 'excited' },
  { speakerId: 'healer', text: 'It is abandoned. Those are different things.' },
  { speakerId: 'rogue', text: 'Not always!' },
  { speakerId: 'innkeeper', text: "Rooms. Sleep. Whatever's down there, it'll keep till morning." },
  { speakerId: 'mage', text: "Four rooms, then. Leon's paying." },
]);

/** One speaker, centred: the shortest possible scene. */
export const SIMPLE_DIALOGUE_SCENE: DialogueScene = {
  ...buildDialogueScene('simple-scene', [
    { speakerId: 'mage', text: 'Spellbook, check. Spare quill, check.' },
    { speakerId: 'mage', text: "Patience for Leon... we'll see." },
    { speakerId: 'mage', text: "Right. Let's go pass a trial." },
  ]),
  characters: [{ ...MAGE_CHAR, side: 'center' }],
};

/** The Game Master opens the campaign and hands out the first job. */
export const CUTSCENE_WITH_NARRATOR: DialogueScene = buildDialogueScene('cutscene-narrator', [
  { speakerId: 'gm', text: 'Welcome to the table. Character sheets out, snacks within reach.' },
  {
    speakerId: 'gm',
    text: "You stand in the hall of the Adventurers' Guild: four hopefuls, no reputation, one open job.",
  },
  {
    speakerId: 'gm',
    text: 'The guildmaster slides a key across the counter. "The old Apprentice Forge. Clear it, and you are in."',
  },
  { speakerId: 'warrior', text: "A forge? We're fighting a building?" },
  { speakerId: 'mage', text: "We're fighting whatever moved into the building. Do try to keep up." },
  { speakerId: 'gm', text: 'Something down there is still awake. Something has been waiting for apprentices.' },
  { speakerId: 'mage', text: "Then we'd better not keep it waiting." },
  { speakerId: 'gm', text: 'Roll for initiative.' },
]);
