import type { DialogueScene } from '~/types/dialogue';
import type { DialogueTrigger } from '~/types/map';
import { buildTutorialScene } from '~/lib/tutorial';

/**
 * Tutorial events, in walking order. Each spans every tile of a chokepoint so it can't be
 * walked around, and every combat lesson plays before the first FOE can spot the player.
 */
export const APPRENTICE_FORGE_DIALOGUE_TRIGGERS: DialogueTrigger[] = [
  { row: 4, col: 3, scene: 'tutorial-exploring', autoPlay: true },
  { row: 4, col: 4, scene: 'tutorial-exploring', autoPlay: true },
  { row: 4, col: 5, scene: 'tutorial-exploring', autoPlay: true },
  { row: 4, col: 6, scene: 'tutorial-exploring', autoPlay: true },
  { row: 6, col: 5, scene: 'tutorial-matching', autoPlay: true },
  { row: 6, col: 6, scene: 'tutorial-matching', autoPlay: true },
  { row: 7, col: 8, scene: 'tutorial-skills', autoPlay: true },
  { row: 8, col: 8, scene: 'tutorial-skills', autoPlay: true },
  { row: 7, col: 10, scene: 'tutorial-items', autoPlay: true },
  { row: 8, col: 10, scene: 'tutorial-items', autoPlay: true },
  { row: 7, col: 12, scene: 'tutorial-foes', autoPlay: true },
  { row: 8, col: 12, scene: 'tutorial-foes', autoPlay: true },
  // The west corridor down to the south hall: past the first fights.
  { row: 18, col: 3, scene: 'tutorial-victory', autoPlay: true },
  { row: 18, col: 4, scene: 'tutorial-victory', autoPlay: true },
  // The only way into the exit hall.
  { row: 24, col: 29, scene: 'tutorial-towns', autoPlay: true },
  { row: 24, col: 30, scene: 'tutorial-towns', autoPlay: true },
];

export const APPRENTICE_FORGE_DIALOGUE_SCENES: Record<string, DialogueScene> = {
  'tutorial-exploring': buildTutorialScene('tutorial-exploring', ['exploring'], {
    intro: [
      {
        speakerId: 'gm',
        text: "Session one. The Adventurers' Guild has sent you to the Apprentice Forge for your trial.",
      },
      { speakerId: 'gm', text: "Clear it out and climb the stairs on the far side. That's the whole job." },
      { speakerId: 'warrior', text: "Easy. I'll take point." },
      { speakerId: 'mage', text: "You'll take point straight into a wall. Let me explain walking first." },
    ],
    outro: [
      { speakerId: 'healer', text: 'Thank you, Mira. That was very thorough.' },
      { speakerId: 'mage', text: 'It always is.' },
    ],
  }),
  'tutorial-matching': buildTutorialScene('tutorial-matching', ['matching', 'guard'], {
    intro: [
      {
        speakerId: 'gm',
        text: "The hall ahead hums with orbs of coloured light. Forge magic. Don't ask how it works.",
      },
      { speakerId: 'mage', text: 'I know how it works. Every fight runs on these, so pay attention.' },
    ],
    outro: [
      { speakerId: 'warrior', text: 'Short version: I hit things, and I stand in front of all of you.' },
      { speakerId: 'healer', text: 'And I stand behind all of you.' },
    ],
  }),
  'tutorial-skills': buildTutorialScene('tutorial-skills', ['skills', 'enemies'], {
    intro: [
      { speakerId: 'gm', text: 'Rusted training dummies line the corridor. One of them blinks.' },
      { speakerId: 'rogue', text: "Dummies don't blink." },
      { speakerId: 'healer', text: "Then let's go over the rest before they start moving." },
    ],
    outro: [
      { speakerId: 'rogue', text: 'And if all else fails, shoot it until it falls over.' },
      { speakerId: 'mage', text: "That isn't a strategy." },
      { speakerId: 'rogue', text: "It's worked so far!" },
    ],
  }),
  'tutorial-items': buildTutorialScene('tutorial-items', ['items'], {
    intro: [
      { speakerId: 'gm', text: 'A supply rack, stocked by the guild. Generous of them, within reason.' },
      { speakerId: 'warrior', text: 'Free potions!' },
      { speakerId: 'healer', text: 'They come with a catch. Let me explain.' },
    ],
    outro: [
      { speakerId: 'mage', text: 'So: drink responsibly, Leon.' },
      { speakerId: 'warrior', text: 'I make no promises.' },
    ],
  }),
  'tutorial-foes': buildTutorialScene('tutorial-foes', ['foes'], {
    intro: [
      { speakerId: 'gm', text: "Something heavy is pacing the halls ahead. It hasn't noticed you. Yet." },
      { speakerId: 'rogue', text: 'Ooh, a wanderer. I know how these work.' },
    ],
    outro: [
      { speakerId: 'mage', text: 'So we sneak.' },
      { speakerId: 'warrior', text: 'Or we charge.' },
      { speakerId: 'healer', text: 'We sneak.' },
    ],
  }),
  'tutorial-victory': buildTutorialScene('tutorial-victory', ['victory', 'leveling'], {
    intro: [
      { speakerId: 'gm', text: 'The stairwell is quiet. Take a breather while I tally up your experience.' },
      { speakerId: 'rogue', text: 'So? How did we do?' },
    ],
    outro: [
      { speakerId: 'healer', text: "Whatever you spend your points on, please don't all fall at once." },
      { speakerId: 'mage', text: 'I assume Leon is putting everything into POW.' },
      { speakerId: 'warrior', text: 'Obviously.' },
    ],
  }),
  'tutorial-towns': buildTutorialScene('tutorial-towns', ['towns'], {
    intro: [
      {
        speakerId: 'gm',
        text: 'Daylight spills down the stairs ahead. Beyond them, the forest, and a village called Sunmoss.',
      },
      { speakerId: 'healer', text: 'A village means a proper rest. Here is what to look for there.' },
    ],
    outro: [
      { speakerId: 'gm', text: 'Climb those stairs, and the trial is yours.' },
      { speakerId: 'mage', text: 'Told you it would be easy.' },
      { speakerId: 'warrior', text: 'That was my line!' },
    ],
  }),
};
