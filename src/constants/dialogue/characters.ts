import type { DialogueCharacter, DialogueCharacterId } from '~/types/dialogue';
import { CHARACTER_SPRITES } from '~/constants/party';

// ─── Party ───────────────────────────────────────────────────────────
// Mira is the player's stand-in, so she takes the left; the rest of the table faces her.

export const MAGE_CHAR: DialogueCharacter = {
  id: 'mage',
  name: 'Mira',
  portrait: CHARACTER_SPRITES.mage.face,
  side: 'left',
};

export const WARRIOR_CHAR: DialogueCharacter = {
  id: 'warrior',
  name: 'Leon',
  portrait: CHARACTER_SPRITES.warrior.face,
  side: 'right',
};

export const ROGUE_CHAR: DialogueCharacter = {
  id: 'rogue',
  name: 'Robin',
  portrait: CHARACTER_SPRITES.rogue.face,
  side: 'right',
};

export const HEALER_CHAR: DialogueCharacter = {
  id: 'healer',
  name: 'Ivy',
  portrait: CHARACTER_SPRITES.healer.face,
  side: 'right',
};

// ─── The table ───────────────────────────────────────────────────────

/** Runs the campaign: sets scenes, calls for fights, rules on the odd argument. */
export const GM_CHAR: DialogueCharacter = {
  id: 'gm',
  name: 'Game Master',
  side: 'center',
};

export const NARRATOR_CHAR: DialogueCharacter = {
  id: 'narrator',
  side: 'center',
};

export const MYSTERY_CHAR: DialogueCharacter = {
  id: 'mystery',
  name: '???',
  side: 'center',
};

// ─── Townsfolk ───────────────────────────────────────────────────────

export const INNKEEPER_CHAR: DialogueCharacter = {
  id: 'innkeeper',
  name: 'Innkeeper',
  portrait: '/assets/portraits/innkeeper-2.png',
  side: 'left',
};

export const BLACKSMITH_CHAR: DialogueCharacter = {
  id: 'blacksmith',
  name: 'Blacksmith',
  portrait: '/assets/portraits/innkeeper-2.png',
  side: 'left',
};

export const SHOPKEEPER_CHAR: DialogueCharacter = {
  id: 'shopkeeper',
  name: 'Shopkeeper',
  portrait: '/assets/portraits/innkeeper-2.png',
  side: 'left',
};

export const TRAINER_CHAR: DialogueCharacter = {
  id: 'trainer',
  name: 'Drill Master',
  portrait: '/assets/portraits/innkeeper-2.png',
  side: 'left',
};

/** Every speaker by id, for scenes authored as `ScriptLine`s. */
export const DIALOGUE_CHARACTERS: Record<DialogueCharacterId, DialogueCharacter> = {
  warrior: WARRIOR_CHAR,
  rogue: ROGUE_CHAR,
  mage: MAGE_CHAR,
  healer: HEALER_CHAR,
  gm: GM_CHAR,
  narrator: NARRATOR_CHAR,
  mystery: MYSTERY_CHAR,
  innkeeper: INNKEEPER_CHAR,
  blacksmith: BLACKSMITH_CHAR,
  shopkeeper: SHOPKEEPER_CHAR,
  trainer: TRAINER_CHAR,
};
