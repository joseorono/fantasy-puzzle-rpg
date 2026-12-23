import { describe, expect, it } from 'vitest';
import type { DialogueScene } from '~/types/dialogue';
import { ALL_MAPS } from '~/constants/maps';
import { DUNGEONS } from '~/constants/dungeons';
import { buildDialogueScene } from './dialogue-scene';

describe('buildDialogueScene', () => {
  const scene = buildDialogueScene('scene', [
    { speakerId: 'gm', text: 'One.' },
    { speakerId: 'mage', text: 'Two.', emotion: 'smug' },
    { speakerId: 'gm', text: 'Three.' },
  ]);

  it('numbers line ids from the scene id and keeps line data', () => {
    expect(scene.lines).toEqual([
      { id: 'scene-1', speakerId: 'gm', text: 'One.' },
      { id: 'scene-2', speakerId: 'mage', text: 'Two.', emotion: 'smug' },
      { id: 'scene-3', speakerId: 'gm', text: 'Three.' },
    ]);
  });

  it('casts each speaker once, in first-spoken order', () => {
    expect(scene.characters.map((character) => character.id)).toEqual(['gm', 'mage']);
  });
});

function labelled(owner: string, scene: DialogueScene): [string, DialogueScene] {
  return [`${owner}/${scene.id}`, scene];
}

const authoredScenes = [
  ...ALL_MAPS.flatMap((map) => Object.values(map.dialogueScenes ?? {}).map((scene) => labelled(map.id, scene))),
  ...Object.values(DUNGEONS).flatMap((dungeon) =>
    dungeon.floors.flatMap((floor) =>
      floor.events.flatMap((event) => (event.type === 'dialogue' ? [labelled(dungeon.id, event.scene)] : [])),
    ),
  ),
];

describe('authored scenes', () => {
  it.each(authoredScenes)('%s casts every speaker', (_label, scene) => {
    const castIds = new Set(scene.characters.map((character) => character.id));
    for (const line of scene.lines) expect(castIds.has(line.speakerId), line.id).toBe(true);
  });
});
