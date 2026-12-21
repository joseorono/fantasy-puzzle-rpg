import type { DialogueScene, ScriptLine } from '~/types/dialogue';
import type { TutorialBanter, TutorialTopicId } from '~/types/tutorial';
import { TUTORIAL_TOPICS } from '~/constants/tutorial';
import { buildDialogueScene } from './dialogue-scene';

/**
 * Builds a tutorial event from tutorial topics, so map events reuse the exact text the pause
 * menu's Tutorial tab shows. Each topic is spoken by its `teacher`, wrapped in optional banter.
 *
 * @param sceneId The scene's id; also the key it's registered under in a map's `dialogueScenes`.
 * @param topicIds Topics to teach, in order.
 * @param banter Lines played before and after the lesson.
 * @returns A scene with ids `${sceneId}-${n}`: intro, then every topic line, then outro.
 */
export function buildTutorialScene(
  sceneId: string,
  topicIds: readonly TutorialTopicId[],
  banter: TutorialBanter = {},
): DialogueScene {
  const lesson = topicIds.flatMap((topicId) => {
    const { teacher, lines } = TUTORIAL_TOPICS[topicId];
    return lines.map((text): ScriptLine => ({ speakerId: teacher, text }));
  });
  return buildDialogueScene(sceneId, [...(banter.intro ?? []), ...lesson, ...(banter.outro ?? [])]);
}
