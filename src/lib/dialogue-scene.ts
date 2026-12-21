import type { DialogueScene, ScriptLine } from '~/types/dialogue';
import { DIALOGUE_CHARACTERS } from '~/constants/dialogue/characters';

/**
 * Builds a dialogue scene from authored lines, so scenes don't hand-write line ids or a cast list.
 *
 * @param sceneId The scene's id; line ids are derived from it.
 * @param lines The script, in order.
 * @returns A scene whose line ids are `${sceneId}-${n}` and whose cast is every speaker, in first-spoken order.
 */
export function buildDialogueScene(sceneId: string, lines: readonly ScriptLine[]): DialogueScene {
  const speakerIds = [...new Set(lines.map((line) => line.speakerId))];
  return {
    id: sceneId,
    characters: speakerIds.map((speakerId) => DIALOGUE_CHARACTERS[speakerId]),
    lines: lines.map((line, index) => ({ ...line, id: `${sceneId}-${index + 1}` })),
  };
}
