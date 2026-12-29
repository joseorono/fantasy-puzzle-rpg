# Music TODO

Looping tracks and the inn's tunes. One-shot stings (victory, defeat, level up) and ambience (tavern crowd, library fire) are in [SOUNDS_TODO.md](./SOUNDS_TODO.md).

## To do

- [ ] **Playtest the FOE music**: it's on trial. Listen for hits and matches getting drowned out, and for a gap when it loops at 3:35
- [ ] **Longer regular combat track**: `combatMusic` is only a 14-second loop, so it may get repetitive in long fights
- [ ] **Looping tavern tune**: the inn's three tunes end mid-phrase and can't loop. A tavern jig that loops cleanly would be an upgrade
- [ ] **Places with no music yet**:
  - [ ] Map exploration
  - [ ] Town hub and shops
  - [ ] Dungeon, between fights

## Done

- [x] **Title screen**: `startMenuMusic`, started in `start-menu-modal.tsx`
- [x] **Battles**: tracks and volumes are in `BATTLE_MUSIC`. The music stops when the fight is won or lost
  - [x] Regular fights: `standard` plays `combatMusic`
  - [x] FOEs, elite ones included: `foe` plays `fightMusicLoop`
  - [x] Map Boss nodes and dungeon boss floors: `boss` plays `bossFight`
- [x] **Inn**: `INN_MUSIC_TRACKS` plays three tunes one at a time, like a bard's repertoire
  - Starts on a random tune, with a random pause between songs (`INN_MUSIC_GAP_MIN_MS` / `INN_MUSIC_GAP_MAX_MS`)
  - The files are the complete mp3 versions, because the wav downloads were cut off mid-phrase

## Tracks

Registered in `src/constants/audio.ts` and credited in `src/components/licenses/audio-licenses.tsx`.

- `startMenuMusic` → `/assets/audio/ui/epic-cinematic.ogg`
  - Volume 0.08 (`START_MENU_MUSIC_VOLUME`)
- `combatMusic` → `/assets/audio/bg-noise/combatMusic.ogg`
  - 0:14, volume 0.5
- `fightMusicLoop` → `/assets/audio/ui/fight-music-loop.ogg`
  - 3:35, volume 0.14. Our largest audio file: about 79 MB in memory
- `bossFight` → `/assets/audio/ui/boss-fight.ogg`
  - 1:28, volume 0.2
- `tavernEmbersShort` → `/assets/audio/town/tavern-embers-short.ogg`
- `tavernEmbersLong` → `/assets/audio/town/tavern-embers-long.ogg`
- `tavernRafters` → `/assets/audio/town/tavern-rafters.ogg`
  - All three inn tunes: volume 0.2 (`INN_MUSIC_VOLUME`), by kaazoom (Pixabay 616104, 616108, 620394)

## Mix targets

Measured the same way as the [sound effects](./SOUNDS_TODO.md#mix-targets).

- **Regular combat music**: -24
- **FOE and boss music**: -25. They are denser, so they still sound slightly louder

## How it works

- `startMusic` loops a track and stops any copy already playing
- `stopMusic` also cancels a track that is still starting, so it can't begin after the player has left
- `startMusicRotation` plays a list one track at a time, for tunes that can't loop
- The music slider also controls the tavern crowd and the library fire, because they play through `startMusic`
