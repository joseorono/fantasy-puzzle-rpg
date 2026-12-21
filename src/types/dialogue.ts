export type DialogueSide = 'left' | 'right' | 'center';

/** Speaking: the current line's speaker. Listening: someone else on stage speaks. Idle: an off-stage voice speaks. */
export type DialoguePortraitState = 'speaking' | 'listening' | 'idle';

/** Every authored dialogue speaker. Party ids match `CharacterData.id`. */
export type DialogueCharacterId =
  | 'warrior'
  | 'rogue'
  | 'mage'
  | 'healer'
  | 'gm'
  | 'narrator'
  | 'mystery'
  | 'innkeeper'
  | 'blacksmith'
  | 'shopkeeper'
  | 'trainer';

export interface DialogueCharacter {
  id: string;
  name?: string;
  portrait?: string; // URL or image path
  side: DialogueSide;
}

export interface DialogueLine {
  id: string;
  speakerId: string; // reference to DialogueCharacter.id
  text: string;
  emotion?: string; // optional (e.g. "angry", "happy", etc.)
  showPortrait?: boolean; // default: true
  rotate90deg?: boolean; // default: false (rotate portrait 90 degrees; assumes all portraits face right)
  // could also store additional metadata like sound effects, animation cues, etc.
}

/** A line as authored: `buildDialogueScene` assigns its id and resolves its speaker. */
export interface ScriptLine {
  speakerId: DialogueCharacterId;
  text: string;
  emotion?: string;
}

export interface DialogueScene {
  id: string;
  characters: DialogueCharacter[];
  lines: DialogueLine[];
}
