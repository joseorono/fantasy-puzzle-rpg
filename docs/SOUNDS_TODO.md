Music has its own list: [MUSIC_TODO.md](./MUSIC_TODO.md).

- [x] Sound to play when clicking Play
- [x] Sound service: play sound sequence with sounds[] as argument (`playSoundSequence(steps)` — each step is a sound + volume/speed/variances + `delayMs` gap)
- [ ] Town Hub:
  - [x] More sound(s) to play when opening the town hub (`bgNoiseFarmer`, `bgNoiseForum`)
  - [ ] Specific sound for each location:
    - [ ] Blacksmith:
      - [x] Hammer clang on craft / upgrade (`blacksmith` + `shimmeringSuccess` in `crafting-success-overlay.tsx`)
      - [x] Sharpening (`metalSharpening` via `UPGRADE_SHARPEN_SOUND` on gear upgrade)
    - [x] Inn (tavern noise) — `INN_AMBIENCE_SOUND` → `tavernWalla` looped as a bed while inside. Tune by ear: `INN_AMBIENCE_VOLUME` 0.15
    - [x] Item Store (bottle clink, uncork) — `bottleClink` via `ITEM_BUY_CLINK_SOUND` layered over the coin click on buy
- [x] Dialogue:
  - [x] Dialogue text advance SFX (`mechanicalClick`)
- [ ] Combat:
  - [x] Lower matching noise volume
  - [x] Make `getMatchSoundVolume` function that takes combo size as argument, setting min and max volume as constants
  - [x] Empty match (no living hero acted): `match` at 0.4× volume, wider pitch variance
  - [x] Item use sound (`uncork` via `BATTLE_ITEM_SOUND` when a consumable is spent, placeholder)
  - [x] Skill activation (`shimmeringSuccessShort` in `party-display.tsx`)
  - [x] Guard block / hit absorption SFX — `GUARD_BLOCK_SOUND`. **Placeholder**: a single hammer blow cut from `blacksmithShorter` with `GUARD_BLOCK_CLIP`, because the full clip is 2.8s of workshop hammering that carried on long after the hit
  - [x] Enemy Break (`POISE_BREAK_SOUND` → `armorShatter` — real armor-hit shatter replacing the `blacksmithShorter` placeholder)
  - [x] Wildcard bomb explosion SFX (`BOMB_EXPLOSION_SOUND` → `bombExplosion` — real impact replacing the `uncork` placeholder)
  - [x] Row/Column Clear sweep (`LINE_CLEAR_SOUND` → `sweepSwish` — real stereo swosh replacing the `metalSharpening` placeholder)
  - [x] Victory rating screen tally SFX (`clickCoin`, `clickChangeTab`)
- [x] Ally Death Voicelines (`CLASS_DEATH_VOICES` — male/female cries shared across the party with per-hero pitch offsets: Leon/Robin male, Mira/Ivy female; wired in `party-display.tsx` via `playClassDeathVoice`)
- [x] Generic Enemy Death Sounds (`ENEMY_DEATH_SEQUENCE` — real monster grunt `monsterDeathGrunt` replacing the `beep` spiral placeholder)
- [x] Victory fanfare (`VICTORY_FANFARE_SOUND` — combat music cuts out and the fanfare plays on the won transition in `battle-over-modal.tsx`)
- [x] Game over sound/Defeat sound (`gameOver` — now the trimmed `game-over-shorter.wav` — plays on defeat in `battle-over-modal.tsx` and the combat music cuts out)
- [ ] Game over book (`magic-book.tsx`) — real per-movement sounds wired: `BOOK_CLIP_SOUNDS` (`src/constants/audio.ts`) plays one sound per clip run, keyed by clip + direction; the same assets serve the [journal](#save--load-sounds) rework:
  - [x] Book opening (0.9s animation) — `bookOpen` (Huglex's "D&D book" creak), started 250ms before the cover moves so it peaks mid-swing; closing — `bookClose` pitched down (speed 0.9), fired 310ms into the reversed clip because the slam sits ~365ms into the file and the cover shuts at ~680ms
  - [x] Page turn (0.65s animation, to and from the saves page) — `pageTurn` with slight speed variance, delayed 150ms to when the page lifts; reversed plays it at speed 0.9 with no delay
  - [x] Page riffle when loading a save — `pageRiffle`, a single 0.9s recording fired once at clip start, at speed 1.1 to match the 0.8s clip. This also fixed the old per-pass ticks: they were caught up by rAF elapsed-time, so frames swallowed during the load transition never sounded (only ~1 of 4 ticks fired in practice)
  - [x] GM quill — `quillWrite` plays once per epilogue as the menu-page line fades in (`QUILL_WRITE_SOUND` in `defeat-epilogue.tsx`)
  - [x] Library ambience — `libraryFire` crackle loop beds the whole scene (`LIBRARY_AMBIENCE_SOUND`, music channel so the music slider governs it, fade-in at mount, stopped on unmount)
  - [ ] **Verify sync on real hardware** — headless playtesting can't judge audio-visual sync: the close slam's `delayMs` (310ms), the open creak's (-250ms), the page turn's (150ms), and the quill's start against the line fade-in all want nudging by ear. Tunables live in `BOOK_CLIP_SOUNDS` / `QUILL_WRITE_VOLUME` / `LIBRARY_AMBIENCE_VOLUME`
  - [ ] **Audition the quill cut** — it's a blind 2.2s cut (26–28.2s) from a 54s recording; if it reads as random scratching rather than writing, recut — denser strokes sit around 0.7, 2.2, 4.9, 8 and 9.5s in the source
  - [x] **DEFEAT card Continue is silent** — fixed: `handleContinue` in `battle-over-modal.tsx` plays feedback per ending (`VICTORY_CONTINUE_SOUND` → `shimmeringSuccessShort`, `DEFEAT_CONTINUE_SOUND` → `pageTurn`). `mechanicalClick` was the first pick and playtesting heard nothing: a 50ms tick can't read through the defeat sting (sustains -13 LUFS for 5s; the card arms after 1) nor the fanfare tail — loudness integrates over ~200ms, so duration was the fix, not gain. First-pass volumes, audition pending like the rest
- [x] Map:
  - [x] Bzzt - bad tile noise (`wrong` via `BAD_TILE_SOUND`, plays when pushing past an unbeaten node that blocks the path; plain walls are silent)
  - [x] Contextual menus play `mechanicalClick` at low volume (`CONTEXT_MENU_SOUND` — menu open + action buttons in `node-interaction-menu.tsx`)
  - [x] Minimap open/close (`clickChangeTab`)
  - [x] Battle start sound — `swordSlashShorter` wired as the `sound` of all four `battle-*` transition animations in `animation-system.ts`, so it fires as the cover starts under every entry path (map nodes, FOEs, training sparring, dungeon floors). **Placeholder**: a slash attack recording standing in for a real encounter sting — volume 0.3 is a first pass by measured loudness (the file peaks ~8dB hotter than `swordHitImpact`); audition and re-hunt per the wanted-assets table
  - [x] Footsteps: `footstep01`–`06` pool (minus `footstep04`) via `footstep-system.ts`, per-map walk/run profile — not terrain-based
  - [x] Landmark / node discovery chime (`NODE_DISCOVERY_SOUND` → `rhodesmasChime` at 0.04, first time each node's menu opens per map visit)
  - [x] Loading screen clockwork — `LOADING_CLOCK_SOUND` (`clockTicking` at 0.08) loops under the Now Loading screen through the music channel, like the other ambience beds; stops when the fade-out starts. It starts partway into the loop (`LOADING_CLOCK_START_SECONDS`) so the first tick isn't buried under the load shimmer. The recording is a real clock (Pixabay, DRAGON-STUDIO) cut to a seamless 7s loop — ticks exactly 1s apart. First-pass volume: the file masters ~3dB hotter than the tavern walla, 0.1 matched the walla's presence at its 0.15, and playtesting still wanted it lower — audition whether that reads as "bien bajito" or disappears entirely
- [x] Loot:
  - [x] Floor loot pickups (`clickCoin`)
  - [x] Open Chest (`chest-opening-overlay.tsx`): `rhodesmasChime` + `shimmeringSuccessShort` as the lid pops, then `clickCoin` / `shimmeringSuccessShorter` per item with volume/pitch variance riding under the per-index pitch escalation (so repeat openings don't sound like the same recording). The chime was briefly removed from the pop because the same file also chimes when the chest's node is first discovered — but playtesting preferred it restored: worst-case overlap is the discovery's decaying tail under the pop's attack (reaction time + the 550ms silent shake separate them ~1s even for fast openers), and a chimeless pop read as naked. The winding `mechanicalClick` rattles were briefly cut as wrong foley, but playtesting missed them: a silent shake reads dead, so the clicks are back as a placeholder — a real wooden rattle is in the wanted-assets table
- [x] Dungeon:
  - [x] Chest event (`rhodesmasChime`)
  - [x] Rest (`shimmeringSuccessShorter`)
  - [x] Clear screen (`shimmeringSuccess`, then `clickChangeTab` / `clickCoin` tally)
  - [x] Leave Dungeon (`runningUpStairs` via the `stairs-ascent` global animation)
- [ ] Level up:
  - [x] Level up sound (`levelUp`)
  - [x] Bar fill sound (`EXP_FILL_TICK_SOUND` wiring in `use-exp-gain-animation` — currently disabled/`null`: redundant with the level-up jingle per playtesting; set a sound to re-audition)
  - [x] mechanicalClick for allocation buttons (`STAT_ALLOC_CLICK_SOUND` in `useStatAllocation` — covers level-up and respec; pitch splits increase vs decrease)
- [ ] Save / Load (journal rework — see [Save & Load Sounds](#save--load-sounds)):
  - [x] Save chime (`saveChime`)
  - [x] Load chime (`loadChime`)
- [x] Pause Menu & Skills:
  - [x] Tab switching (`clickChangeTab`)
  - [x] Button clicks / menu navigation (`mechanicalClick`)
  - [x] Item use from the Items tab (`shimmeringSuccessShorter`)
  - [x] Skill unlock & upgrade (`shimmeringSuccess`)
- [x] Settings:
  - [x] Audio settings UI with Master, Music, SFX sliders and Mute toggle in Options menu

## Attack Sounds

Two sounds per weapon class; skills reuse them. Play them very quietly — they fire on every match and must sit under the `match` SFX and music.

Match attacks are wired: `landMatchEffects` in `match3-board.tsx` plays each acting hero's class sound via `playClassActionSound` (`src/services/combat-audio.ts`), tiered light/medium/heavy by orbs cleared (tunables in `CLASS_ATTACK_SOUNDS` and `MEDIUM_ATTACK_MIN_ORBS` / `HEAVY_ATTACK_MIN_ORBS`, `src/constants/audio.ts`). Skill activations are wired too: `party-display.tsx` plays the class ultimate sound via `playClassSkillSound` (`CLASS_SKILL_SOUNDS`, with per-skill `SKILL_SOUND_OVERRIDES` for the rogue's single-target shots).

- [x] Warrior — **Swords**:
  - [x] Sword slash (match attack) — `swordHitImpact` pitch-tiered light/medium, `heavyImpactWeapon` on heavy
  - [x] Heavy sword impact on skills (Smash, Whirlwind, Overwhelm) — `heavyImpactWeapon` via `CLASS_SKILL_SOUNDS`
- [x] Rogue — **Bows**:
  - [x] Bow shot: twang + swish (match attack) — `arrowSwish`; single-target skills (Aimed Shot, Shadow Strike) reuse it via `SKILL_SOUND_OVERRIDES`
  - [x] Arrow volley (match attack) — `multiArrows` on medium/heavy matches; volley skills (Multishot, Arrow Storm) use the class default
- [x] Mage — **Staves**:
  - [x] Magic bolt (match attack) — `fireSpellCast`; heavy matches escalate to `treeFallsBurning`
  - [x] Spell blast (Fireball, Chain Lightning, Meteor) — `mageSpellBlast` via `CLASS_SKILL_SOUNDS`
- [x] Healer — **Rods**:
  - [x] Heal chime (match heal) — `healSpell`; heavy matches escalate to `healRestore`
  - [x] Holy burst (Heal, Light Judgment, Resurrection) — `healerHolyBurst` via `CLASS_SKILL_SOUNDS`
- [x] Crit (`CRIT_SOUND` → `punchImpact`, plays where the damage number reads as critical — skill hits, Broken-enemy hits, damage over `CRIT_DAMAGE_THRESHOLD`)

## Save & Load Sounds

Journal-themed: a scribe writing down the tale. Replaces the current chimes and UI clicks in `save-load-menu.tsx` / `use-save-game.ts`. The game over book batch already in the library covers most of the raw material: `bookOpen`/`bookClose`, `pageTurn`, `pageRiffle` and one 2.2s quill cut (`quill-write.ogg` — the 54s source, freesound 507864, has many more strokes to cut for the varied save/overwrite/autosave versions below).

- [x] Open / close the title screen's Load Game view: `mechanicalClick` at `START_MENU_MODAL_CLICK_VOLUME` (0.15), same as Settings and Credits. Book open/close sounds were tried and dropped, because that view doesn't look like a book
- [x] Move between slots: `clickChangeTab` in the title screen and pause menu lists; a soft page turn only on the game over book — `JOURNAL_TICK_SOUND` (`pageTurn` at speed 1.2, volume 0.25). **Audition**: 0.5s of page turn per cursor move may mush on rapid scrolling — tune `JOURNAL_TICK_VOLUME` / `JOURNAL_TICK_SPEED` by ear
- [x] Save: quill scratching across the page — `JOURNAL_SAVE_SOUND` (`quillWrite` at 0.6) replaces `saveChime` in `use-save-game.ts`. The trailing flourish is not there yet: it wants a second quill stroke cut from the source (see below)
  - [x] Autosave: a shorter, quieter quill stroke — same recording at speed 1.4, volume 0.3 (playback speed is the only trim playback has)
  - [ ] Save flourish / varied strokes — the save, overwrite and epilogue quill all share the one 2.2s cut; more strokes cuttable from the same 54s source (freesound 507864, dense spots around 0.7, 2.2, 4.9, 8 and 9.5s)
- [x] Overwrite: quill crossing out a line, then writing — `JOURNAL_OVERWRITE_SEQUENCE`: a faster, quieter pass (speed 1.4) then the full stroke at 1.6s. Both passes are the one recording at different speeds; dedicated cross-out material would read better
- [x] Load: bright confirm — `JOURNAL_LOAD_SOUND` (`shimmeringSuccessShort` at 0.4) replaces `loadChime`, played at the click site (`save-load-menu.tsx`, title Continue) before navigation. The paper riffle was tried here first and failed structurally: every load lands on the map loading screen within a frame, so a paper tail crossing that cut is heard as the loader's own sound no matter where it fires — the shimmer's tail instead reads as transition magic, as it has since the title screen shipped. Paper flipping stays in the defeat epilogue's book, where it riffles visibly on screen
- [ ] Delete: page torn out (replaces `mechanicalClick`) — **needs the asset**, see the wanted-assets table

All volumes above are first-pass guesses by measured loudness (the quill cut peaks ~13dB under the chime it replaces — it intentionally reads more intimate than the old feedback). Everything wants one ear pass on real hardware.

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
- `bottleClink` → `/assets/audio/bg-noise/bottle-clink.ogg`
- `uncork` → `/assets/audio/ui/uncork.ogg`
- `blacksmith` → `/assets/audio/bg-noise/blacksmith.ogg`
- `blacksmithShorter` → `/assets/audio/bg-noise/blacksmith-shorter.ogg`
- `metalSharpening` → `/assets/audio/bg-noise/metal-sharpening.ogg`
- `wrong` → `/assets/audio/ui/wrong.mp3`
- `jingle` → `/assets/audio/bg-noise/jingle.ogg` — _unused_
- `beep` → `/assets/audio/ui/beep.ogg`
- `gameOver` → `/assets/audio/ui/game-over-shorter.wav`
- `levelUp` → `/assets/audio/ui/levelup.ogg`
- `rhodesmasChime` → `/assets/audio/ui/rhodesmas-chime.mp3`
- `saveChime` → `/assets/audio/ui/chime-saved-1.mp3` — _unused_ (replaced by the journal quill)
- `loadChime` → `/assets/audio/ui/chimes-saved.mp3` — _unused_ (replaced by the load shimmer)
- `runningUpStairs` → `/assets/audio/ui/running-up-the-stairs.ogg`
- `footstep01`–`footstep06` → `/assets/audio/footsteps/0N-footstep.ogg` — `footstep04` left out of `FOOTSTEP_SOUNDS` (too hot)
- `swordSlashShorter` → `/assets/audio/combat/sword-slash-shorter.wav`
- `swordSlashCombo` → `/assets/audio/combat/sword-slash-combo.wav` — _unused_
- `swordHitImpact` → `/assets/audio/combat/sword-hit-impact.wav`
- `fireSpellCast` → `/assets/audio/combat/fire-spell-cast.wav`
- `treeFallsBurning` → `/assets/audio/combat/tree-falls-and-burns-down.mp3`
- `healSpell` → `/assets/audio/combat/heal-spell.wav`
- `healRestore` → `/assets/audio/combat/heal-restore.mp3`
- `punchImpact` → `/assets/audio/combat/punch-impact.mp3`
- `arrowSwish` → `/assets/audio/combat/arrow-swish.mp3`
- `multiArrows` → `/assets/audio/combat/multi-arrows.wav`
- `heavyImpactWeapon` → `/assets/audio/combat/heavy-impact-weapon.wav`
- `monsterDeathGrunt` → `/assets/audio/combat/monster-death-grunt.mp3`
- `mageSpellBlast` → `/assets/audio/combat/mage-spell-blast.wav`
- `healerHolyBurst` → `/assets/audio/combat/healer-holy-burst.wav`
- `maleAllyDeath` → `/assets/audio/combat/male-ally-death.wav`
- `femaleAllyDeath` → `/assets/audio/combat/female-ally-death.wav`
- `armorShatter` → `/assets/audio/combat/armor-shatter.ogg`
- `sweepSwish` → `/assets/audio/combat/sweep-swish.ogg`
- `victoryFanfare` → `/assets/audio/ui/victory-fanfare.mp3`
- `bookOpen` → `/assets/audio/book/book-open.ogg`
- `bookClose` → `/assets/audio/book/book-close.ogg`
- `pageTurn` → `/assets/audio/book/page-turn.ogg`
- `pageRiffle` → `/assets/audio/book/page-riffle.ogg`
- `quillWrite` → `/assets/audio/book/quill-write.ogg`
- `libraryFire` → `/assets/audio/bg-noise/library-fire.ogg`

## Active Sound Hooks

1. **Title / Start Screen**: Start Game / Continue fires `shimmeringSuccessShort`; other buttons play `mechanicalClick`.
2. **Town Hub**: Randomly plays `bgNoiseFarmer` or `bgNoiseForum` on entry; sub-location navigation uses `TOWN_SFX_VOLUME` gains.
3. **Shops & Economy**: Buying, selling, salvaging, upgrading, training and resting play `clickCoin`; crafting / upgrading at the Blacksmith also plays `blacksmith` + `shimmeringSuccess`. Buying consumables at the item store layers `bottleClink` over the coins; upgrading gear layers `metalSharpening`; inside the inn the `tavernWalla` crowd loops as a bed.
4. **Map Exploration**: `footstep-system.ts` plays the footstep pool per the map's walk/run profile; floor loot plays `clickCoin`; minimap open/close plays `clickChangeTab`; chests use the chest-opening overlay; pushing past an unbeaten node that blocks the path plays `wrong` at low volume (`BAD_TILE_SOUND`), throttled to `WALL_BUMP_THROTTLE_MS`. Node interaction menus click open and on action (`CONTEXT_MENU_SOUND`); the first time each node opens on a visit it chimes instead (`NODE_DISCOVERY_SOUND`).
5. **Combat**:
   - Match-3 matches: `match` scaled with match size via `getMatchSoundVolume`.
   - Match hero actions: per-class attack/heal sounds tiered light/medium/heavy by orbs cleared (`CLASS_ATTACK_SOUNDS` via `playClassActionSound`).
   - Skill activation: per-class ultimate sound via `playClassSkillSound` (`CLASS_SKILL_SOUNDS` + `SKILL_SOUND_OVERRIDES`).
   - Consumables: `BATTLE_ITEM_SOUND` (`uncork`) when an item is actually spent.
   - Crit accent: `CRIT_SOUND` (`punchImpact`) when a damage number reads as critical.
   - Enemy death: `ENEMY_DEATH_SEQUENCE` plays the `monsterDeathGrunt` as an enemy's HP reaches zero,
     after a 220ms opening delay so it clears the killing blow's own noise. Playtest read it as
     audible but quiet: the source recording peaked ~10dB under the rest of the combat batch, so the
     file itself was gained +9dB (now peaks -1.4dB like its peers). Playback volume is 0.28 since the combat mix pass, level with
     the other impacts.
   - Ally death: `CLASS_DEATH_VOICES` cries when a hero's HP reaches zero — Leon/Robin share the male
     recording, Mira/Ivy the female one, split by per-hero pitch offsets (tunables next to the map).
   - Defeat: the combat music cuts out and `gameOver` plays. Victory: the combat music cuts out and
     `victoryFanfare` plays, then the rating tally clicks over its tail.
   - Game over book: a fire-crackle loop (`LIBRARY_AMBIENCE_SOUND`) beds the library scene; the book's
     movements play per-clip sounds from `BOOK_CLIP_SOUNDS` — open creak, close slam (pitched down,
     delayed to the cover landing), page turn (speed 0.9 in reverse), and a single-recording riffle when
     loading. The GM's quill (`QUILL_WRITE_SOUND`) writes the defeat line once as it fades in. Choices
     play `mechanicalClick`, arrow-key moves play `clickChangeTab`, and moving between save slots plays a
     soft page turn (`JOURNAL_TICK_SOUND`).
   - Wildcard bombs: `BOMB_EXPLOSION_SOUND` (`bombExplosion`) on 3×3 explosions.
   - Row/Column Clear: `LINE_CLEAR_SOUND` (`sweepSwish`) ahead of the match SFX.
   - Guard meter block: `GUARD_BLOCK_SOUND` (one blow of `blacksmithShorter`) on incoming damage mitigation, louder on a full block.
   - Enemy Break: `POISE_BREAK_SOUND` (`armorShatter`).
   - Victory rating: Star reveal and loot bonus tally play `clickChangeTab` and `clickCoin`.
6. **Progression & Skills**: Level-up screen transition plays `levelUp`; purchasing active/passive skills plays `shimmeringSuccess`. On the allocation screen each point placed or withdrawn clicks (`STAT_ALLOC_CLICK_SOUND`, brighter up, duller down); the EXP fill tick train is wired but disabled (`EXP_FILL_TICK_SOUND` is `null` — redundant with the level-up jingle).
7. **Save & Load**: The journal rework replaced the chimes — saving plays the quill (`JOURNAL_SAVE_SOUND`: full stroke for a fresh manual save, shorter and quieter for autosaves, a cross-out-then-write sequence on overwrite), loading confirms with the shimmer (`JOURNAL_LOAD_SOUND` → `shimmeringSuccessShort`, fired at the click site before navigation), and moving between slots plays `clickChangeTab` (a soft page turn on the game over book). The title screen's Load Game, Settings and Credits modals open and close with a quiet `mechanicalClick` (`START_MENU_MODAL_CLICK_VOLUME`); deleting a slot keeps `mechanicalClick` until a page-tear asset lands.
8. **Pause Menu & Modals**: Tab switching and cursor moves play `clickChangeTab`; menu selections and dialog buttons play `mechanicalClick`.
9. **Dialogue**: Advancing dialogue lines plays `mechanicalClick`.
10. **Dungeon**: Chest events play `rhodesmasChime`; resting plays `shimmeringSuccessShorter`; the clear screen plays `shimmeringSuccess` plus a tally; Leave Dungeon plays `runningUpStairs` through the `stairs-ascent` global animation.

## Mix targets

Recordings are mastered at very different levels, so set volumes by measured loudness, not by copying a neighbour's number. Targets are the loudest 400ms (LUFS momentary max) at the in-game volume with sliders at the default 80%:

- **Normal match attacks**: light -28, medium -27, heavy -25
- **Ultimates**: -23
- **Bomb, enemy Break**: -24
- **Crit**: -28. It plays once per enemy hit, so `getStackedVolume` (`src/lib/sound-mix.ts`) lowers each copy
- **Combos**: a long one should stay near a normal match, around -24. Two settings in `src/constants/audio.ts` keep it there:
  - `COMBO_SOUND_FADE`: attacks, crits and bombs play 15% quieter each step, down to 50%. The orb pop holds steady; enemy deaths, Breaks and ultimates never fade
  - `SIMULTANEOUS_SOUND_EXPONENT`: heroes attacking in the same step share the volume
- **Enemy deaths**: -26
- **Hero deaths**: -31 for the male cry. The female one is a single sharp burst that this measure understates, so it is matched to the male cry on its loudest 50ms instead
- **Victory fanfare**: -22; **defeat**: -25
- **Save, load and chest chimes**: -18
- **Game over book movements**: -31 to -34

## Infra notes (lifecycle fixes, v4.0)

- The match-resolution timeout in `match3-board.tsx` is tracked and cleared on unmount, so a battle
  left mid-resolution can't fire its SFX into dead views.
- Returning to the tab is handled by `@pixi/sound` itself (we are on 6.2.0), on focus and on the next tap. The
  `visibilitychange` workaround that 6.0.1 needed is gone.

## Wanted Assets (shopping list for new audio)

Specs per pending sound, for hunting on freesound.org or similar. Prefer **CC0** (or CC-BY, which needs a line in `src/components/licenses/audio-licenses.tsx` — every file there is already attributed this way). Short one-shots can ship as WAV/MP3 directly (the `combat/` batch does); **Ogg Vorbis** is the compressed target for anything large, and WAVs can be converted with `npm run assets:audio-write` (`scripts/convert-audio.mjs`). One-shots should be short (0.2–1.5s) and dry (no long reverb tail) so pitch-shifting with `baseSpeed` stays usable.

Already covered by the `combat/` batch: rogue bow shot + arrow volley, warrior sword impact + heavy weapon impact, mage fire cast + burning-tree escalation, healer spell + restoration, crit punch.

### Combat — class attacks

| Need | What to look for | Search terms |
| --- | --- | --- |
| ~~Rogue bow shot~~ — covered by `arrowSwish` | (kept for reference) | — |
| ~~Rogue arrow volley~~ — covered by `multiArrows` | (kept for reference) | — |
| ~~Warrior heavy impact~~ — covered by `heavyImpactWeapon` | (kept for reference) | — |
| ~~Mage spell blast~~ — covered by `mageSpellBlast` | (kept for reference) | — |
| ~~Healer holy burst~~ — covered by `healerHolyBurst` | (kept for reference) | — |
| ~~Crit~~ — covered by `punchImpact` | (kept for reference) | — |
| ~~Enemy death~~ — covered by `monsterDeathGrunt` | (kept for reference — wired as `ENEMY_DEATH_SEQUENCE`) | — |
| ~~Ally death voicelines~~ — covered by `maleAllyDeath` / `femaleAllyDeath` | (kept for reference — extras welcome: more variety per gender would reduce repetition) | — |
| ~~Victory fanfare~~ — covered by `victoryFanfare` | (kept for reference) | — |

### Map

| Need | What to look for | Search terms |
| --- | --- | --- |
| Battle start | Dramatic encounter sting — drum hit, sword draw, or short swoosh, 0.5–1.5s. `swordSlashShorter` is wired as a placeholder; a real sting should also avoid reading as just another attack slash | "battle start sting", "encounter sound rpg", "sword draw shing", "war drum hit" |
| Guard block | Shield or metal block, one short clang under 0.5s that starts right away — must not read as a hammer or as the warrior's sword hit. One blow of `blacksmithShorter` is wired as the placeholder (`GUARD_BLOCK_SOUND`) | "shield block", "metal shield hit", "sword parry clang", "armor deflect" |
| Chest rattle | Wooden chest shaking/rattling, 2–3 knock-on-wood impacts for the 550ms shake before the lid pops — dry and mid-heavy, no metal. `mechanicalClick` is wired as the placeholder (3 one-shots at 0/200/385ms, pitch winding up), so separate knocks drop right in | "wooden chest rattle", "wood knock impact", "chest shake", "wooden thump knock" |

### Level up

| Need | What to look for | Search terms |
| --- | --- | --- |
| Bar fill | Short neutral tick/blip that can repeat rapidly without grating (used as a fast tick train while the EXP bar fills), or a rising charge tone | "ui tick short", "exp fill blip", "charge up rising tone", "power up charge" |

### Town — Inn

| Need | What to look for | Search terms |
| --- | --- | --- |
| ~~Tavern noise~~ | sourced: `outdoors-walla` by freesound_community (Pixabay 20463) — 35s mid-section +10dB, loops as the bed | — |

### Save & Load (journal) and game over book

| Need | What to look for | Search terms |
| --- | --- | --- |
| ~~Book open/close~~ — covered by `bookOpen`/`bookClose` | (kept for reference; close is a cut of johnvand 450139's slam segment) | — |
| ~~Page turn~~ — covered by `pageTurn` | (kept for reference) | — |
| ~~Page riffle~~ — covered by `pageRiffle` | (kept for reference) | — |
| ~~Quill writing~~ — covered by `quillWrite` for the game over line | the journal rework still wants more varied strokes, cuttable from the same 54s source (freesound 507864) | — |
| ~~Library/study fire crackle~~ — covered by `libraryFire` | (kept for reference; would also fit the journal) | — |
| Page tear | Single page torn out, not too violent | "page tear", "paper rip single", "tear out page" |

### Unused files already in the library (free candidates before hunting)

- `save-magic.mp3` — in `public/assets/audio/ui/` but **not even registered** in `soundFiles`. Name suggests save-game magic, but nothing uses it; audition it for mage/healer spells.
- `jingle.ogg` — registered as `jingle`, never played. RPG item jingle; candidate for victory fanfare or inn.
