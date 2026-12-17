- [x] Sound to play when clicking Play
- [ ] Sound service: play sound sequence with sounds[] as argument
- [ ] Town Hub:
  - [x] More sound(s) to play when opening the town hub (`bgNoiseFarmer`, `bgNoiseForum`)
  - [ ] Specific sound for each location:
    - [x] Blacksmith (clanking hammer, sharpening)
    - [ ] Inn (tavern noise + music)
    - [x] Item Store (bottle clink, uncork)
- [x] Dialogue:
  - [x] Dialogue text advance SFX (`mechanicalClick`)
- [ ] Combat:
  - [x] Lower matching noise volume
  - [x] Make `getMatchSoundVolume` function that takes combo size as argument, setting min and max volume as constants
  - [x] Item use sound (`shimmeringSuccessShorter`)
  - [x] Guard block / hit absorption SFX (`blacksmithShorter`)
  - [x] Wildcard bomb explosion SFX (`uncork` via `BOMB_EXPLOSION_SOUND`)
  - [x] Combat background music (`combatMusic`)
  - [x] Victory rating screen tally SFX (`clickCoin`, `clickChangeTab`)
- [ ] Ally Death Voicelines
- [ ] Generic Enemy Death Sounds
- [ ] Victory fanfare
- [x] Game over sound/Defeat sound (`gameOver`)
- [ ] Map:
  - [ ] Bzzt - bad tile noise
  - [x] Contextual menus play `mechanicalClick` at low volume
  - [ ] Battle start sound
  - [x] Footstep system based on terrain (`mechanicalClick`, `bottleClink`, `beep`, `clickChangeTab`)
  - [x] Landmark / node discovery chime (`rhodesmasChime`, `clickCoin`)
- [ ] Loot:
  - [x] Pickups (`clickCoin`)
  - [x] Treasure (`shimmeringSuccessShort`, `rhodesmasChime`)
  - [ ] Open Chest (maybe 1-2 sounds)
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
  - [x] Skill unlock & upgrade (`shimmeringSuccess`)
- [x] Music & Settings:
  - [x] Start menu music (`startMenuMusic`)
  - [x] Combat music (`combatMusic`)
  - [x] Audio settings UI with Master, Music, SFX sliders and Mute toggle in Options menu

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

- `bgNoiseMiner` → `/assets/audio/bg-noise/miner.mp3`
- `bgNoiseFarmer` → `/assets/audio/bg-noise/farmer.mp3`
- `bgNoiseForum` → `/assets/audio/bg-noise/forum.mp3`
- `clickChangeTab` → `/assets/audio/click-change-tab.mp3`
- `clickCoin` → `/assets/audio/click-coin.mp3`
- `mechanicalClick` → `/assets/audio/ui/mechanical-click.ogg`
- `shimmeringSuccess` → `/assets/audio/ui/shimmering-success.ogg`
- `shimmeringSuccessShort` → `/assets/audio/ui/shimmering-success-short.ogg`
- `shimmeringSuccessShorter` → `/assets/audio/ui/shimmering-success-shorter.ogg`
- `match` → `/assets/audio/ui/match.ogg`
- `bottleClink` → `/assets/audio/bg-noise/bottle-clink.ogg`
- `uncork` → `/assets/audio/ui/uncork.ogg`
- `blacksmith` → `/assets/audio/bg-noise/blacksmith.ogg`
- `blacksmithShorter` → `/assets/audio/bg-noise/blacksmith-shorter.ogg`
- `metalSharpening` → `/assets/audio/bg-noise/metal-sharpening.ogg`
- `wrong` → `/assets/audio/ui/wrong.mp3`
- `jingle` → `/assets/audio/bg-noise/jingle.ogg`
- `beep` → `/assets/audio/ui/beep.ogg`
- `gameOver` → `/assets/audio/ui/game-over.mp3`
- `combatMusic` → `/assets/audio/bg-noise/combatMusic.ogg`
- `startMenuMusic` → `/assets/audio/ui/epic-cinematic.ogg`
- `bossFight` → `/assets/audio/ui/boss-fight.ogg`
- `fightMusicLoop` → `/assets/audio/ui/fight-music-loop.ogg`
- `levelUp` → `/assets/audio/ui/levelup.ogg`
- `rhodesmasChime` → `/assets/audio/ui/rhodesmas-chime.mp3`
- `saveChime` → `/assets/audio/ui/chime-saved-1.mp3`
- `loadChime` → `/assets/audio/ui/chimes-saved.mp3`
- `runningUpStairs` → `/assets/audio/ui/running-up-the-stairs.ogg`

## Active Sound Hooks

1. **Title / Start Screen**: Plays `startMenuMusic` on load; Start Game / Continue fires `shimmeringSuccessShort`.
2. **Town Hub**: Randomly plays `bgNoiseFarmer` or `bgNoiseForum` on entry; sub-location navigation uses `TOWN_SFX_VOLUME` gains.
3. **Shops & Economy**: Buying, selling, salvaging, upgrading, and resting play `clickCoin`.
4. **Map Exploration**: Terrain footstep system plays `mechanicalClick` (road/stone), `bottleClink` (wood), `beep` (dirt), or `clickChangeTab` (grass); landmark nodes play `rhodesmasChime`.
5. **Combat**:
   - Background music: `combatMusic` loops during battle.
   - Match-3 matches: `match` scaled with match size via `getMatchSoundVolume`.
   - Wildcard bombs: `BOMB_EXPLOSION_SOUND` (`uncork`) on 3×3 explosions.
   - Guard meter block: `blacksmithShorter` on incoming damage mitigation.
   - Battle items: `shimmeringSuccessShorter` on item use.
   - Victory rating: Star reveal and loot bonus tally play `clickChangeTab` and `clickCoin`.
   - Defeat: `gameOver` on party defeat.
6. **Progression & Skills**: Level-up screen transition plays `levelUp`; purchasing active/passive skills plays `shimmeringSuccess`.
7. **Save & Load**: Saving progress plays `saveChime`; loading a save file plays `loadChime`.
8. **Pause Menu & Modals**: Tab switching plays `clickChangeTab`; menu selections and dialog buttons play `mechanicalClick`.
9. **Dialogue**: Advancing dialogue lines plays `mechanicalClick`.
10. **Dungeon**: Leave Dungeon (after confirming) plays `runningUpStairs` through the `stairs-ascent` global animation before returning to the previous view.
