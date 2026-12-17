- [x] Sound to play when clicking Play
- [ ] Sound service: play sound sequence with sounds[] as argument
- [ ] Town Hub:
  - [x] More sound(s) to play when opening the town hub (`bgNoiseFarmer`, `bgNoiseForum`)
  - [ ] Specific sound for each location:
    - [ ] Blacksmith:
      - [x] Hammer clang on craft / upgrade (`blacksmith` + `shimmeringSuccess` in `crafting-success-overlay.tsx`)
      - [ ] Sharpening (`metalSharpening` exists, not played here)
    - [ ] Inn (tavern noise + music)
    - [ ] Item Store (bottle clink, uncork) — `bottleClink` is unused; the store only plays `clickCoin`
- [x] Dialogue:
  - [x] Dialogue text advance SFX (`mechanicalClick`)
- [ ] Combat:
  - [x] Lower matching noise volume
  - [x] Make `getMatchSoundVolume` function that takes combo size as argument, setting min and max volume as constants
  - [x] Empty match (no living hero acted): `match` at 0.4× volume, wider pitch variance
  - [ ] Item use sound — `battle-item-bar.tsx` plays nothing
  - [x] Skill activation (`shimmeringSuccessShort` in `party-display.tsx`)
  - [x] Guard block / hit absorption SFX (`blacksmithShorter`)
  - [x] Enemy Break (`POISE_BREAK_SOUND` → `blacksmithShorter`, placeholder)
  - [x] Wildcard bomb explosion SFX (`BOMB_EXPLOSION_SOUND` → `uncork`, placeholder)
  - [x] Row/Column Clear sweep (`LINE_CLEAR_SOUND` → `metalSharpening`, placeholder)
  - [x] Combat background music (`combatMusic`)
  - [x] Victory rating screen tally SFX (`clickCoin`, `clickChangeTab`)
- [ ] Ally Death Voicelines
- [ ] Generic Enemy Death Sounds
- [ ] Victory fanfare
- [ ] Game over sound/Defeat sound — `gameOver` exists, but nothing plays it (`battle-over-modal.tsx` is silent)
- [ ] Map:
  - [ ] Bzzt - bad tile noise
  - [ ] Contextual menus play `mechanicalClick` at low volume — not wired
  - [x] Minimap open/close (`clickChangeTab`)
  - [ ] Battle start sound
  - [x] Footsteps: `footstep01`–`06` pool (minus `footstep04`) via `footstep-system.ts`, per-map walk/run profile — not terrain-based
  - [ ] Landmark / node discovery chime — not wired
- [x] Loot:
  - [x] Floor loot pickups (`clickCoin`)
  - [x] Open Chest (`chest-opening-overlay.tsx`): `mechanicalClick` rattles, `rhodesmasChime` + `shimmeringSuccessShort` on open, `clickCoin` / `shimmeringSuccessShorter` per item
- [x] Dungeon:
  - [x] Chest event (`rhodesmasChime`)
  - [x] Rest (`shimmeringSuccessShorter`)
  - [x] Clear screen (`shimmeringSuccess`, then `clickChangeTab` / `clickCoin` tally)
  - [x] Leave Dungeon (`runningUpStairs` via the `stairs-ascent` global animation)
- [ ] Level up:
  - [x] Level up sound (`levelUp`)
  - [ ] Bar fill sound
  - [ ] mechanicalClick for allocation buttons
- [ ] Save / Load (journal rework — see [Save & Load Sounds](#save--load-sounds)):
  - [x] Save chime (`saveChime`)
  - [x] Load chime (`loadChime`)
- [x] Pause Menu & Skills:
  - [x] Tab switching (`clickChangeTab`)
  - [x] Button clicks / menu navigation (`mechanicalClick`)
  - [x] Item use from the Items tab (`shimmeringSuccessShorter`)
  - [x] Skill unlock & upgrade (`shimmeringSuccess`)
- [x] Music & Settings:
  - [x] Start menu music (`startMenuMusic`)
  - [x] Combat music (`combatMusic`)
  - [x] Audio settings UI with Master, Music, SFX sliders and Mute toggle in Options menu
- [ ] Cleanup: `interaction-sound-system.ts` and `loot-audio-feedback.ts` are never imported

## Attack Sounds

Two sounds per weapon class; skills reuse them. Play them very quietly — they fire on every match and must sit under the `match` SFX and music.

- [ ] Warrior — **Swords**:
  - [ ] Sword slash (match attack, Sharp Blow)
  - [ ] Heavy sword impact (Smash, Whirlwind, Overwhelm)
- [ ] Rogue — **Bows**:
  - [ ] Bow shot: twang + arrow thunk (match attack, Aimed Shot, Shadow Strike)
  - [ ] Arrow volley (Multishot, Arrow Storm)
- [ ] Mage — **Staves**:
  - [ ] Magic bolt (match attack, Ice Bolt)
  - [ ] Spell blast (Fireball, Chain Lightning, Meteor)
- [ ] Healer — **Rods**:
  - [ ] Heal chime (match heal, Salvation)
  - [ ] Holy burst (Heal, Light Judgment, Resurrection)
- [ ] Crit

## Save & Load Sounds

Journal-themed: a scribe writing down the tale. Replaces the current chimes and UI clicks in `save-load-menu.tsx` / `use-save-game.ts`.

- [ ] Open the journal view: book opening / cover thump
- [ ] Move between slots: soft page turn (replaces `clickChangeTab`)
- [ ] Save: quill scratching across the page, ending in a short flourish (replaces `saveChime`)
  - [ ] Autosave: a shorter, quieter quill stroke
- [ ] Overwrite: quill crossing out a line, then writing
- [ ] Load: pages flipping back to a chapter (replaces `loadChime`)
- [ ] Delete: page torn out (replaces `mechanicalClick`)
- [ ] Close the journal view: book closing

## Existing Sound Files

Registered in `src/constants/audio.ts`. Entries marked _unused_ are loaded but never played.

- `bgNoiseMiner` → `/assets/audio/bg-noise/miner.mp3` — _unused_
- `bgNoiseFarmer` → `/assets/audio/bg-noise/farmer.mp3`
- `bgNoiseForum` → `/assets/audio/bg-noise/forum.mp3`
- `clickChangeTab` → `/assets/audio/click-change-tab.mp3`
- `clickCoin` → `/assets/audio/click-coin.mp3`
- `mechanicalClick` → `/assets/audio/ui/mechanical-click.ogg`
- `shimmeringSuccess` → `/assets/audio/ui/shimmering-success.ogg`
- `shimmeringSuccessShort` → `/assets/audio/ui/shimmering-success-short.ogg`
- `shimmeringSuccessShorter` → `/assets/audio/ui/shimmering-success-shorter.ogg`
- `match` → `/assets/audio/ui/match.ogg`
- `bottleClink` → `/assets/audio/bg-noise/bottle-clink.ogg` — _unused_
- `uncork` → `/assets/audio/ui/uncork.ogg`
- `blacksmith` → `/assets/audio/bg-noise/blacksmith.ogg`
- `blacksmithShorter` → `/assets/audio/bg-noise/blacksmith-shorter.ogg`
- `metalSharpening` → `/assets/audio/bg-noise/metal-sharpening.ogg`
- `wrong` → `/assets/audio/ui/wrong.mp3` — _unused_
- `jingle` → `/assets/audio/bg-noise/jingle.ogg` — _unused_
- `beep` → `/assets/audio/ui/beep.ogg` — _unused_
- `gameOver` → `/assets/audio/ui/game-over.mp3` — _unused_
- `combatMusic` → `/assets/audio/bg-noise/combatMusic.ogg`
- `startMenuMusic` → `/assets/audio/ui/epic-cinematic.ogg`
- `bossFight` → `/assets/audio/ui/boss-fight.ogg` — _unused_
- `fightMusicLoop` → `/assets/audio/ui/fight-music-loop.ogg` — _unused_
- `levelUp` → `/assets/audio/ui/levelup.ogg`
- `rhodesmasChime` → `/assets/audio/ui/rhodesmas-chime.mp3`
- `saveChime` → `/assets/audio/ui/chime-saved-1.mp3`
- `loadChime` → `/assets/audio/ui/chimes-saved.mp3`
- `runningUpStairs` → `/assets/audio/ui/running-up-the-stairs.ogg`
- `footstep01`–`footstep06` → `/assets/audio/footsteps/0N-footstep.ogg` — `footstep04` left out of `FOOTSTEP_SOUNDS` (too hot)

## Active Sound Hooks

1. **Title / Start Screen**: Plays `startMenuMusic` on load; Start Game / Continue fires `shimmeringSuccessShort`; other buttons play `mechanicalClick`.
2. **Town Hub**: Randomly plays `bgNoiseFarmer` or `bgNoiseForum` on entry; sub-location navigation uses `TOWN_SFX_VOLUME` gains.
3. **Shops & Economy**: Buying, selling, salvaging, upgrading, training and resting play `clickCoin`; crafting / upgrading at the Blacksmith also plays `blacksmith` + `shimmeringSuccess`.
4. **Map Exploration**: `footstep-system.ts` plays the footstep pool per the map's walk/run profile; floor loot plays `clickCoin`; minimap open/close plays `clickChangeTab`; chests use the chest-opening overlay.
5. **Combat**:
   - Background music: `combatMusic` loops during battle.
   - Match-3 matches: `match` scaled with match size via `getMatchSoundVolume`.
   - Skill activation: `shimmeringSuccessShort`.
   - Wildcard bombs: `BOMB_EXPLOSION_SOUND` (`uncork`) on 3×3 explosions.
   - Row/Column Clear: `LINE_CLEAR_SOUND` (`metalSharpening`) ahead of the match SFX.
   - Guard meter block: `blacksmithShorter` on incoming damage mitigation.
   - Enemy Break: `POISE_BREAK_SOUND` (`blacksmithShorter`).
   - Victory rating: Star reveal and loot bonus tally play `clickChangeTab` and `clickCoin`.
6. **Progression & Skills**: Level-up screen transition plays `levelUp`; purchasing active/passive skills plays `shimmeringSuccess`.
7. **Save & Load**: Saving progress plays `saveChime` (quieter for autosave); loading a save file plays `loadChime`.
8. **Pause Menu & Modals**: Tab switching and cursor moves play `clickChangeTab`; menu selections and dialog buttons play `mechanicalClick`.
9. **Dialogue**: Advancing dialogue lines plays `mechanicalClick`.
10. **Dungeon**: Chest events play `rhodesmasChime`; resting plays `shimmeringSuccessShorter`; the clear screen plays `shimmeringSuccess` plus a tally; Leave Dungeon plays `runningUpStairs` through the `stairs-ascent` global animation.
