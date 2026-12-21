import type { FrostyRpgIconName } from '~/components/sprite-icons/frost-icons';
import type { DialogueCharacterId, ScriptLine } from '~/types/dialogue';

export type TutorialTopicId =
  | 'exploring'
  | 'matching'
  | 'guard'
  | 'skills'
  | 'enemies'
  | 'items'
  | 'foes'
  | 'victory'
  | 'leveling'
  | 'towns';

/** One mechanic, explained in a few short lines. Each line is one dialogue line on the map and one bullet in the menu. */
export interface TutorialTopic {
  id: TutorialTopicId;
  title: string;
  iconName: FrostyRpgIconName;
  /** Who speaks the lines when the topic plays as a map event. */
  teacher: DialogueCharacterId;
  lines: readonly string[];
}

/** In-character lines played around a tutorial event's lesson. */
export interface TutorialBanter {
  intro?: readonly ScriptLine[];
  outro?: readonly ScriptLine[];
}
