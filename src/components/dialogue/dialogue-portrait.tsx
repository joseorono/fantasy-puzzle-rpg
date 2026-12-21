import type { DialogueCharacter, DialoguePortraitState } from '~/types/dialogue';
import { cn } from '~/lib/utils';

interface DialoguePortraitProps {
  character: DialogueCharacter;
  state: DialoguePortraitState;
  showPortrait?: boolean;
  rotate90deg?: boolean;
}

export function DialoguePortrait({
  character,
  state,
  showPortrait = true,
  rotate90deg = false,
}: DialoguePortraitProps) {
  if (!character.portrait || !showPortrait) return null;

  return (
    <div className={cn('dialogue-portrait', `dialogue-portrait--${state}`)}>
      <img
        src={character.portrait}
        alt={character.name || 'Character'}
        className={cn('dialogue-portrait__image', rotate90deg && 'dialogue-portrait__image--rotated')}
      />
      {character.name && <div className="dialogue-portrait__name">{character.name}</div>}
    </div>
  );
}
