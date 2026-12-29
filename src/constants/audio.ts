import type { CharacterClass } from '~/types/rpg-elements';
import type { BookClipName } from '~/types/magic-book';
import type { BattleMusicKey, ComboFade, ComboSoundKey, SoundClip } from '~/types/audio-types';

export enum SoundNames {
  bgNoiseMiner = 'bgNoiseMiner',
  bgNoiseFarmer = 'bgNoiseFarmer',
  bgNoiseForum = 'bgNoiseForum',
  clickChangeTab = 'clickChangeTab',
  clickCoin = 'clickCoin',
  mechanicalClick = 'mechanicalClick',
  shimmeringSuccess = 'shimmeringSuccess',
  shimmeringSuccessShort = 'shimmeringSuccessShort',
  shimmeringSuccessShorter = 'shimmeringSuccessShorter',
  match = 'match',
  bottleClink = 'bottleClink',
  uncork = 'uncork',
  blacksmith = 'blacksmith',
  blacksmithShorter = 'blacksmithShorter',
  metalSharpening = 'metalSharpening',
  wrong = 'wrong',
  jingle = 'jingle',
  beep = 'beep',
  gameOver = 'gameOver',
  victoryFanfare = 'victoryFanfare',
  combatMusic = 'combatMusic',
  startMenuMusic = 'startMenuMusic',
  bossFight = 'bossFight',
  fightMusicLoop = 'fightMusicLoop',
  levelUp = 'levelUp',
  rhodesmasChime = 'rhodesmasChime',
  saveChime = 'saveChime',
  loadChime = 'loadChime',
  runningUpStairs = 'runningUpStairs',
  footstep01 = 'footstep01',
  footstep02 = 'footstep02',
  footstep03 = 'footstep03',
  footstep04 = 'footstep04',
  footstep05 = 'footstep05',
  footstep06 = 'footstep06',
  swordSlashShorter = 'swordSlashShorter',
  swordSlashCombo = 'swordSlashCombo',
  swordHitImpact = 'swordHitImpact',
  fireSpellCast = 'fireSpellCast',
  treeFallsBurning = 'treeFallsBurning',
  healSpell = 'healSpell',
  healRestore = 'healRestore',
  punchImpact = 'punchImpact',
  arrowSwish = 'arrowSwish',
  multiArrows = 'multiArrows',
  heavyImpactWeapon = 'heavyImpactWeapon',
  monsterDeathGrunt = 'monsterDeathGrunt',
  mageSpellBlast = 'mageSpellBlast',
  healerHolyBurst = 'healerHolyBurst',
  maleAllyDeath = 'maleAllyDeath',
  femaleAllyDeath = 'femaleAllyDeath',
  armorShatter = 'armorShatter',
  sweepSwish = 'sweepSwish',
  bombExplosion = 'bombExplosion',
  tavernWalla = 'tavernWalla',
  tavernEmbersShort = 'tavernEmbersShort',
  tavernEmbersLong = 'tavernEmbersLong',
  tavernRafters = 'tavernRafters',
  bookOpen = 'bookOpen',
  bookClose = 'bookClose',
  pageTurn = 'pageTurn',
  pageRiffle = 'pageRiffle',
  quillWrite = 'quillWrite',
  libraryFire = 'libraryFire',
  clockTicking = 'clockTicking',
}

/**
 * Every asset that shipped as uncompressed WAV is now Ogg Vorbis: 84.31 MB became 7.40 MB
 * across 17 files. Regenerate with `npm run assets:audio-write -- --tier all`
 * (`scripts/convert-audio.mjs`), which also holds the source-file registry.
 */
export const soundFiles = {
  [SoundNames.bgNoiseMiner]: '/assets/audio/bg-noise/miner.mp3',
  [SoundNames.bgNoiseFarmer]: '/assets/audio/bg-noise/farmer.mp3',
  [SoundNames.bgNoiseForum]: '/assets/audio/bg-noise/forum.mp3',
  [SoundNames.clickChangeTab]: '/assets/audio/click-change-tab.mp3',
  [SoundNames.clickCoin]: '/assets/audio/click-coin.mp3',
  [SoundNames.mechanicalClick]: '/assets/audio/ui/mechanical-click.ogg',
  [SoundNames.shimmeringSuccess]: '/assets/audio/ui/shimmering-success.ogg',
  [SoundNames.shimmeringSuccessShort]: '/assets/audio/ui/shimmering-success-short.ogg',
  [SoundNames.shimmeringSuccessShorter]: '/assets/audio/ui/shimmering-success-shorter.ogg',
  [SoundNames.match]: '/assets/audio/ui/match.ogg',
  [SoundNames.gameOver]: '/assets/audio/ui/game-over-shorter.wav',
  [SoundNames.victoryFanfare]: '/assets/audio/ui/victory-fanfare.mp3',
  [SoundNames.beep]: '/assets/audio/ui/beep.ogg',
  [SoundNames.wrong]: '/assets/audio/ui/wrong.mp3',
  [SoundNames.bottleClink]: '/assets/audio/bg-noise/bottle-clink.ogg',
  [SoundNames.blacksmith]: '/assets/audio/bg-noise/blacksmith.ogg',
  [SoundNames.blacksmithShorter]: '/assets/audio/bg-noise/blacksmith-shorter.ogg',
  [SoundNames.metalSharpening]: '/assets/audio/bg-noise/metal-sharpening.ogg',
  [SoundNames.jingle]: '/assets/audio/bg-noise/jingle.ogg',
  [SoundNames.uncork]: '/assets/audio/ui/uncork.ogg',
  [SoundNames.combatMusic]: '/assets/audio/bg-noise/combatMusic.ogg',
  [SoundNames.startMenuMusic]: '/assets/audio/ui/epic-cinematic.ogg',
  [SoundNames.bossFight]: '/assets/audio/ui/boss-fight.ogg',
  [SoundNames.fightMusicLoop]: '/assets/audio/ui/fight-music-loop.ogg',
  [SoundNames.levelUp]: '/assets/audio/ui/levelup.ogg',
  [SoundNames.rhodesmasChime]: '/assets/audio/ui/rhodesmas-chime.mp3',
  [SoundNames.saveChime]: '/assets/audio/ui/chime-saved-1.mp3',
  [SoundNames.loadChime]: '/assets/audio/ui/chimes-saved.mp3',
  [SoundNames.runningUpStairs]: '/assets/audio/ui/running-up-the-stairs.ogg',
  [SoundNames.footstep01]: '/assets/audio/footsteps/01-footstep.ogg',
  [SoundNames.footstep02]: '/assets/audio/footsteps/02-footstep.ogg',
  [SoundNames.footstep03]: '/assets/audio/footsteps/03-footstep.ogg',
  [SoundNames.footstep04]: '/assets/audio/footsteps/04-footstep.ogg',
  [SoundNames.footstep05]: '/assets/audio/footsteps/05-footstep.ogg',
  [SoundNames.footstep06]: '/assets/audio/footsteps/06-footstep.ogg',
  [SoundNames.swordSlashShorter]: '/assets/audio/combat/sword-slash-shorter.wav',
  [SoundNames.swordSlashCombo]: '/assets/audio/combat/sword-slash-combo.wav',
  [SoundNames.swordHitImpact]: '/assets/audio/combat/sword-hit-impact.wav',
  [SoundNames.fireSpellCast]: '/assets/audio/combat/fire-spell-cast.wav',
  [SoundNames.treeFallsBurning]: '/assets/audio/combat/tree-falls-and-burns-down.mp3',
  [SoundNames.healSpell]: '/assets/audio/combat/heal-spell.wav',
  [SoundNames.healRestore]: '/assets/audio/combat/heal-restore.mp3',
  [SoundNames.punchImpact]: '/assets/audio/combat/punch-impact.mp3',
  [SoundNames.arrowSwish]: '/assets/audio/combat/arrow-swish.mp3',
  [SoundNames.multiArrows]: '/assets/audio/combat/multi-arrows.wav',
  [SoundNames.heavyImpactWeapon]: '/assets/audio/combat/heavy-impact-weapon.wav',
  [SoundNames.monsterDeathGrunt]: '/assets/audio/combat/monster-death-grunt.mp3',
  [SoundNames.mageSpellBlast]: '/assets/audio/combat/mage-spell-blast.wav',
  [SoundNames.healerHolyBurst]: '/assets/audio/combat/healer-holy-burst.wav',
  [SoundNames.maleAllyDeath]: '/assets/audio/combat/male-ally-death.wav',
  [SoundNames.femaleAllyDeath]: '/assets/audio/combat/female-ally-death.wav',
  [SoundNames.armorShatter]: '/assets/audio/combat/armor-shatter.ogg',
  [SoundNames.sweepSwish]: '/assets/audio/combat/sweep-swish.ogg',
  [SoundNames.bombExplosion]: '/assets/audio/combat/bomb-explosion.ogg',
  [SoundNames.tavernWalla]: '/assets/audio/town/tavern-walla.ogg',
  [SoundNames.tavernEmbersShort]: '/assets/audio/town/tavern-embers-short.ogg',
  [SoundNames.tavernEmbersLong]: '/assets/audio/town/tavern-embers-long.ogg',
  [SoundNames.tavernRafters]: '/assets/audio/town/tavern-rafters.ogg',
  [SoundNames.bookOpen]: '/assets/audio/book/book-open.ogg',
  [SoundNames.bookClose]: '/assets/audio/book/book-close.ogg',
  [SoundNames.pageTurn]: '/assets/audio/book/page-turn.ogg',
  [SoundNames.pageRiffle]: '/assets/audio/book/page-riffle.ogg',
  [SoundNames.quillWrite]: '/assets/audio/book/quill-write.ogg',
  [SoundNames.libraryFire]: '/assets/audio/bg-noise/library-fire.ogg',
  [SoundNames.clockTicking]: '/assets/audio/bg-noise/clock-ticking.ogg',
};

/** Looping battle tracks. The FOE and boss tracks are mastered much hotter, hence the lower gains. */
export const BATTLE_MUSIC: Record<BattleMusicKey, { sound: SoundNames; volume: number }> = {
  standard: { sound: SoundNames.combatMusic, volume: 0.5 },
  foe: { sound: SoundNames.fightMusicLoop, volume: 0.14 },
  boss: { sound: SoundNames.bossFight, volume: 0.2 },
};

/** Map footstep sample pool. `footstep04` is left out: it is ~5 dB hotter than the rest. */
export const FOOTSTEP_SOUNDS = [
  SoundNames.footstep01,
  SoundNames.footstep02,
  SoundNames.footstep03,
  SoundNames.footstep05,
  SoundNames.footstep06,
] as const;

// Background sounds for the town hub (randomly selected on entry)
export const TOWN_HUB_BG_SOUNDS = [SoundNames.bgNoiseForum, SoundNames.bgNoiseFarmer];

/**
 * SFX gains for the town hub and its sub-locations.
 *
 * `mechanical-click.ogg` is mastered at -0.4 dBFS peak — roughly 20 dB hotter than the rest of
 * the UI set — so it needs a far lower gain than its nominal peers to sit at the same perceived
 * level. `transaction` replaces the `playSound` default of 1.0 that the sub-locations were
 * relying on implicitly.
 */
export const TOWN_SFX_VOLUME = {
  /** Clicking a plank on the hub signpost. */
  locationSelect: 0.1,
  /** Ambient one-shot when the hub is entered or returned to. */
  hubAmbience: 0.15,
  /** Buying, crafting, upgrading, salvaging and resting inside a sub-location. */
  transaction: 0.4,
  /** Tick as the keyboard cursor moves between planks, heroes or shop rows. */
  navTick: 0.35,
} as const;

// ─── Combo sound mix ────────────────────────────────────────────────────────

/**
 * How each sound that repeats through a combo fades, step by step. The player's own move is always
 * at full volume and every new move starts over. Enemy deaths, Breaks and ultimates never fade.
 */
export const COMBO_SOUND_FADE: Record<ComboSoundKey, ComboFade> = {
  attack: { rate: 0.85, floor: 0.5 },
  crit: { rate: 0.85, floor: 0.5 },
  bomb: { rate: 0.85, floor: 0.5 },
  /** The orb pop holds steady, so the combo keeps its beat. */
  match: { rate: 1, floor: 1 },
};

/**
 * How much sounds that start together (several heroes, crits or Breaks) share their volume:
 * 0 leaves each at full volume, 1 splits it evenly. 0.5 keeps the group near the level of one.
 */
export const SIMULTANEOUS_SOUND_EXPONENT = 0.5;

// ─── Match & battle impacts ─────────────────────────────────────────────────

// Volume range for match-3 sounds (scaled by match size)
export const MIN_MATCH_SOUND_VOLUME = 0.6;
export const MAX_MATCH_SOUND_VOLUME = 0.75;
export const MATCH_SOUND_VOLUME_VARIANCE = 0.1;
export const MATCH_SOUND_SPEED_VARIANCE = 0.03;

/** A match no living hero could act on: quieter, with a looser pitch. */
export const EMPTY_MATCH_VOLUME_SCALE = 0.4;
export const EMPTY_MATCH_SPEED_VARIANCE = 0.15;

/**
 * Sound played when wildcard bomb orbs explode. Set to `null` to disable.
 * `bomb-explosion.ogg` is Finnegan Cramer's impact (Pixabay 152508), attenuated 1.5dB
 * off its clipped-at-zero master. Replacing the `uncork` placeholder.
 */
export const BOMB_EXPLOSION_SOUND: SoundNames | null = SoundNames.bombExplosion;
export const BOMB_EXPLOSION_VOLUME = 0.32;
export const BOMB_EXPLOSION_VOLUME_VARIANCE = 0.1;
export const BOMB_EXPLOSION_SPEED_VARIANCE = 0.1;
/** Wait (ms) from a match lighting up to its bombs going off. */
export const BOMB_EXPLOSION_DELAY_MS = 200;

/**
 * Sound played when an enemy Breaks (poise emptied, attack cancelled). Set to `null` to disable.
 * `armor-shatter.ogg` is u_xjrmmgxfru's soft armor hit (Pixabay 266303), trimmed to the hit.
 */
export const POISE_BREAK_SOUND: SoundNames | null = SoundNames.armorShatter;
export const POISE_BREAK_VOLUME = 0.7;

/**
 * PLACEHOLDER: clang played when Guard absorbs part or all of an enemy hit. Set to `null` to disable.
 * `blacksmith-shorter.ogg` is 2.8s of workshop hammering, so `GUARD_BLOCK_CLIP` plays only its fourth
 * blow. A dedicated block sound can use its whole file: set the clip to `undefined`.
 */
export const GUARD_BLOCK_SOUND: SoundNames | null = SoundNames.blacksmithShorter;
export const GUARD_BLOCK_CLIP: SoundClip | undefined = { startSeconds: 1.765, endSeconds: 2.2 };
/** Gain when Guard only softens the hit. */
export const GUARD_BLOCK_PARTIAL_VOLUME = 0.35;
/** Gain when Guard stops the hit completely. */
export const GUARD_BLOCK_FULL_VOLUME = 0.6;

/**
 * Swish played as a Row/Column Clear sweeps the board, ahead of the shared match SFX. Set to `null`
 * to disable. `sweep-swish.ogg` is Jurij's stereo swosh (Pixabay 234130): its build covers the
 * 350ms sweep and peaks just as the last orbs pop.
 */
export const LINE_CLEAR_SOUND: SoundNames | null = SoundNames.sweepSwish;

/** SFX gain for `LINE_CLEAR_SOUND`; the match SFX that follows it plays at its usual size-scaled level. */
export const LINE_CLEAR_SOUND_VOLUME = 0.25;

/**
 * Buzz played when the player tries to push past an unbeaten node that blocks the path on
 * the map. Plain walls are silent. Set to `null` to disable. `wrong.mp3` is a short error
 * buzz otherwise unused in the game.
 */
export const BAD_TILE_SOUND: SoundNames | null = SoundNames.wrong;

/** SFX gain for `BAD_TILE_SOUND`; an error buzz grates fast, so it sits under the footsteps. */
export const BAD_TILE_SOUND_VOLUME = 0.25;

// ─── Class attack sounds (match-3 hero actions) ─────────────────────────────

/** How hard a hero's match action sounds, tiered by the orbs the move cleared. */
export type MatchIntensity = 'light' | 'medium' | 'heavy';

/** One sound of a class action: the file, its gain, and the pitch it plays at. */
export interface AttackSoundSpec {
  sound: SoundNames;
  volume: number;
  /** Playback speed — below 1 pitches down (reads heavier), above 1 pitches up (reads lighter). */
  speed?: number;
  volumeVariance?: number;
  speedVariance?: number;
}

/**
 * Orbs a move must clear to reach each attack tier. Ordinary matches start at 3, so
 * light is the bread-and-butter tier; 6+ means a big line or a bomb-boosted clear.
 */
export const MEDIUM_ATTACK_MIN_ORBS = 4;
export const HEAVY_ATTACK_MIN_ORBS = 6;

/**
 * Per-class action sounds by intensity. The healer's row is its *heal* — matching yellow
 * never deals damage. First-pass tuning: warriors pitch one impact down for weight and
 * finish on the heavy weapon impact, rogues graduate from a single arrow swish into the
 * multi-arrow volley, mages escalate from cast to wildfire, and healers climb from a soft
 * spell into the fuller restoration.
 *
 * Volumes look uneven because the recordings are: each one is set by measured loudness, so
 * compare how they sound, not the numbers. Targets are in `docs/SOUNDS_TODO.md`.
 */
export const CLASS_ATTACK_SOUNDS: Record<CharacterClass, Record<MatchIntensity, AttackSoundSpec>> = {
  warrior: {
    light: { sound: SoundNames.swordHitImpact, volume: 0.45, speed: 1.3 },
    medium: { sound: SoundNames.swordHitImpact, volume: 0.6, speed: 1.0 },
    heavy: { sound: SoundNames.heavyImpactWeapon, volume: 0.16, speed: 1.0 },
  },
  rogue: {
    light: { sound: SoundNames.arrowSwish, volume: 0.25, speed: 1.1 },
    medium: { sound: SoundNames.multiArrows, volume: 0.23, speed: 1.15 },
    heavy: { sound: SoundNames.multiArrows, volume: 0.29, speed: 0.95 },
  },
  mage: {
    light: { sound: SoundNames.fireSpellCast, volume: 0.17, speed: 1.25 },
    medium: { sound: SoundNames.fireSpellCast, volume: 0.2, speed: 1.0 },
    heavy: { sound: SoundNames.treeFallsBurning, volume: 0.5, speed: 1.0 },
  },
  healer: {
    light: { sound: SoundNames.healSpell, volume: 0.4, speed: 1.2 },
    medium: { sound: SoundNames.healSpell, volume: 0.5, speed: 1.0 },
    heavy: { sound: SoundNames.healRestore, volume: 0.42, speed: 1.0 },
  },
};

/**
 * Per-class ultimate sounds, played when a skill fires from the party display. Skills are
 * a class's big moment, so martial classes reuse the heavy end of their match palette —
 * warrior the heavy weapon impact, rogue the full volley — while mage and healer ultimates
 * get their dedicated blast and burst.
 */
export const CLASS_SKILL_SOUNDS: Record<CharacterClass, AttackSoundSpec> = {
  warrior: { sound: SoundNames.heavyImpactWeapon, volume: 0.19 },
  rogue: { sound: SoundNames.multiArrows, volume: 0.37, speed: 0.95 },
  mage: { sound: SoundNames.mageSpellBlast, volume: 0.26 },
  healer: { sound: SoundNames.healerHolyBurst, volume: 0.47 },
};

/**
 * Per-skill overrides for ultimates whose read differs from the class default: the rogue's
 * single-target shots fire one arrow, not the volley.
 */
export const SKILL_SOUND_OVERRIDES: Record<string, AttackSoundSpec> = {
  'rogue-aimed-shot': { sound: SoundNames.arrowSwish, volume: 0.4, speed: 0.9 },
  'rogue-shadow-strike': { sound: SoundNames.arrowSwish, volume: 0.4, speed: 0.85 },
};

/**
 * Voice cried when a party member falls in battle. Two recordings cover four heroes —
 * Leon and Robin share the male cry, Mira and Ivy the female one — so a small fixed pitch
 * offset per hero keeps their deaths distinct: Robin reads younger than Leon, Mira brighter
 * than Ivy. First-pass tuning on the offsets. Volumes match the two recordings on their
 * loudest 50ms: the female cry is one sharp burst, so longer averages make it look too quiet.
 */
export const CLASS_DEATH_VOICES: Record<CharacterClass, AttackSoundSpec> = {
  warrior: { sound: SoundNames.maleAllyDeath, volume: 0.15, speed: 0.95 },
  rogue: { sound: SoundNames.maleAllyDeath, volume: 0.15, speed: 1.08 },
  mage: { sound: SoundNames.femaleAllyDeath, volume: 0.33, speed: 1.05 },
  healer: { sound: SoundNames.femaleAllyDeath, volume: 0.33, speed: 0.95 },
};

// ─── Battle outcomes ────────────────────────────────────────────────────────

/**
 * Sting played when the party is defeated, as the combat music cuts out. Set to `null` to
 * disable. `game-over-shorter.wav` is a user-trimmed cut of the original game-over jingle.
 */
export const GAME_OVER_SOUND: SoundNames | null = SoundNames.gameOver;
export const GAME_OVER_SOUND_VOLUME = 0.3;

// ─── Game over book ─────────────────────────────────────────────────────────

/**
 * One sound of a book movement: the file, its gain, the pitch it plays at, and how long after
 * the clip starts it fires — the close slam has to wait for the cover to come down.
 */
export interface BookClipSoundSpec {
  sound: SoundNames;
  volume: number;
  /** Playback speed — below 1 pitches down (reads heavier), above 1 pitches up. */
  speed?: number;
  volumeVariance?: number;
  speedVariance?: number;
  /**
   * Milliseconds after the clip's first frame before the sound fires. Negative starts it early,
   * during the playback's own start delay.
   */
  delayMs?: number;
}

/** A book clip in a direction: `openReversed` is the book closing, `turnReversed` a page turned back. */
export type BookClipSoundKey = BookClipName | `${BookClipName}Reversed`;

/**
 * Movement sounds of the Game Master's book, keyed by clip and direction. One sound per clip
 * run — the riffle is a single recording of quick flipping, not a sound per pass. Delays line up
 * each recording's loudest point with the art, not its start: the close slam sits ~365ms into its
 * file (at 0.9 speed) and the cover shuts ~680ms into the clip. All CC0: open by Huglex (freesound
 * 844428), close cut from johnvand (450139), turn by OwlStorm (151220), riffle by falcospizaetus
 * (489907).
 */
export const BOOK_CLIP_SOUNDS: Record<BookClipSoundKey, BookClipSoundSpec | null> = {
  open: { sound: SoundNames.bookOpen, volume: 0.65, delayMs: -250 },
  openReversed: { sound: SoundNames.bookClose, volume: 0.55, speed: 0.9, delayMs: 310 },
  turn: { sound: SoundNames.pageTurn, volume: 0.35, speedVariance: 0.04, delayMs: 150 },
  turnReversed: { sound: SoundNames.pageTurn, volume: 0.35, speed: 0.9, speedVariance: 0.04 },
  riffle: { sound: SoundNames.pageRiffle, volume: 0.55, speed: 1.1 },
  riffleReversed: { sound: SoundNames.pageRiffle, volume: 0.55, speed: 1.1 },
};

/**
 * Quill strokes played once per game over epilogue, as the Game Master's line fades in — the GM
 * writing the defeat into the book. Cut from Nickh69's quill-and-parchment recording (CC0,
 * freesound 507864). Set to `null` to disable.
 */
export const QUILL_WRITE_SOUND: SoundNames | null = SoundNames.quillWrite;
export const QUILL_WRITE_VOLUME = 0.5;

/**
 * Fire crackle looping under the game over library — the candles on the desk. Runs as a
 * music-channel loop, so the music slider governs it. CC0, ceich93 (freesound 263864).
 * Set to `null` to disable.
 */
export const LIBRARY_AMBIENCE_SOUND: SoundNames | null = SoundNames.libraryFire;
export const LIBRARY_AMBIENCE_VOLUME = 0.35;

/** SFX gain for `loadChime` when a save loads. The recording is mastered hot, so this stays low. */
export const LOAD_CHIME_VOLUME = 0.3;

/** SFX gains for `saveChime`; autosaves happen on their own, so they stay quieter. */
export const SAVE_CHIME_VOLUME = 0.5;
export const AUTOSAVE_CHIME_VOLUME = 0.25;

// ─── Save & load journal ────────────────────────────────────────────────────

/**
 * Cursor tick when moving between save slots on the defeat epilogue's book: a soft page
 * turn, sped up so rapid moves read as a quick flip. Slot lists that aren't drawn as a
 * book keep the shared `clickChangeTab` tick, which this volume is level-matched to: the
 * recording is far hotter, and must sit well under the book's own turn. Set to `null` to disable.
 */
export const JOURNAL_TICK_SOUND: SoundNames | null = SoundNames.pageTurn;
export const JOURNAL_TICK_VOLUME = 0.09;
export const JOURNAL_TICK_SPEED = 1.2;

/**
 * Quill stroke played as a save writes — the scribe setting the tale down, replacing
 * `saveChime`. Manual saves get the full stroke; the autosave a shorter, quieter one
 * (sped up, playback speed being the only trim playback has). First-pass tuning by
 * measured loudness — `quill-write.ogg` peaks ~13dB under the chime it replaces, so
 * it intentionally sits lower in the mix than the old feedback did. Set to `null` to disable.
 */
export const JOURNAL_SAVE_SOUND: SoundNames | null = SoundNames.quillWrite;
export const JOURNAL_SAVE_VOLUME = 0.6;
export const JOURNAL_AUTOSAVE_VOLUME = 0.3;
export const JOURNAL_AUTOSAVE_SPEED = 1.4;

/**
 * Overwriting an occupied slot writes twice: a faster, quieter pass for the old line
 * being struck through, then the full stroke of the new entry starting as the cross-out
 * ends (at 1.4 speed the quill cut runs ~1.6s). Set to `null` to fall back to the single
 * save stroke.
 */
export const JOURNAL_OVERWRITE_SEQUENCE: SequenceSoundStep[] | null = [
  { sound: SoundNames.quillWrite, volume: 0.45, speed: 1.4, speedVariance: 0.03 },
  { sound: SoundNames.quillWrite, volume: JOURNAL_SAVE_VOLUME, speed: 1.0, speedVariance: 0.03, delayMs: 1600 },
];

/**
 * Bright confirm when a load is chosen from a menu, replacing `loadChime` — the same
 * shimmer the title screen's Continue has always used. The paper riffle was tried here
 * first and failed structurally: every load lands on the map loading screen within a
 * frame, so a paper tail crossing that cut is heard as the loader's own sound no matter
 * where it is fired from. The shimmer's tail instead reads as transition magic (it has
 * overlapped the loader since the title screen shipped, unnoticed). Paper flipping stays
 * where it belongs — the defeat epilogue's book, riffling visibly on screen. Played at
 * the click site, before navigation. Set to `null` to disable.
 */
export const JOURNAL_LOAD_SOUND: SoundNames | null = SoundNames.shimmeringSuccessShort;
export const JOURNAL_LOAD_VOLUME = 0.4;

/** SFX gain for `mechanicalClick` in the title screen's Load Game, Settings and Credits modals. */
export const START_MENU_MODAL_CLICK_VOLUME = 0.15;

/** Music gain for `startMenuMusic` on the title screen. */
export const START_MENU_MUSIC_VOLUME = 0.08;

/** SFX gain for `rhodesmasChime` when a chest opens, on the map and in dungeons. */
export const CHEST_CHIME_VOLUME = 0.55;

/**
 * Fanfare played when the party wins, as the combat music cuts out — the classic JRPG
 * victory sting. One-shot: the star-rating tally clicks play over its tail. Set to
 * `null` to disable.
 */
export const VICTORY_FANFARE_SOUND: SoundNames | null = SoundNames.victoryFanfare;
export const VICTORY_FANFARE_VOLUME = 0.4;

/**
 * Continue feedback of the battle-over cards. `mechanicalClick` was the first pick and
 * playtesting heard nothing: it is a 50ms tick, and both endings bury it — the defeat
 * sting sustains -13 LUFS for five straight seconds (the card arms after one), and the
 * fanfare tail covers fast clickers on victory. Loudness perception integrates over
 * ~200ms, so no gain setting makes a 50ms tick read through that; the feedback needs
 * half a second or more. The replacements anticipate where the press leads: a bright
 * confirm for the rewards ahead (the title screen's Start/Continue precedent), and the
 * journal's page turn for the epilogue — the GM turning to the page the defeat gets
 * written on. The turn ends well before the book's own creak fires (~1s in), so the
 * two never blend. Set either to `null` to disable.
 */
export const VICTORY_CONTINUE_SOUND: SoundNames | null = SoundNames.shimmeringSuccessShort;
export const VICTORY_CONTINUE_VOLUME = 0.4;
export const DEFEAT_CONTINUE_SOUND: SoundNames | null = SoundNames.pageTurn;
export const DEFEAT_CONTINUE_VOLUME = 0.55;

/**
 * Accent played when a damage number reads as a crit — skill hits, hits on a Broken enemy,
 * or any hit above the big-damage threshold (same conditions that paint the number as
 * "critical" in `enemy-display.tsx`). Set to `null` to disable.
 */
export const CRIT_SOUND: SoundNames | null = SoundNames.punchImpact;
export const CRIT_SOUND_VOLUME = 0.2;
export const CRIT_SOUND_VOLUME_VARIANCE = 0.1;
export const CRIT_SOUND_SPEED_VARIANCE = 0.1;

/**
 * One step of a sound sequence. The first step plays immediately; each later step fires
 * `delayMs` after the previous one. Volume, speed and their variances resolve exactly as in
 * `SoundService.playSound`.
 */
export interface SequenceSoundStep {
  sound: SoundNames;
  volume?: number;
  /** Playback speed — below 1 pitches down, above 1 pitches up. */
  speed?: number;
  volumeVariance?: number;
  speedVariance?: number;
  /** Gap in milliseconds after the previous step. Omit (or 0) on the first step. */
  delayMs?: number;
}

/**
 * Enemy death grunt played when an enemy's HP reaches zero. The opening step waits a beat
 * so the grunt starts after the killing blow's own noise (match SFX, class attack, crit
 * punch) instead of drowning underneath it. Real monster grunt replacing the `beep` spiral
 * placeholder, which playtesting found imperceptible against the mix. Set to `null` to disable.
 */
export const ENEMY_DEATH_SEQUENCE: SequenceSoundStep[] | null = [
  { sound: SoundNames.monsterDeathGrunt, volume: 0.28, speedVariance: 0.06, delayMs: 220 },
];

// ─── Battle items ───────────────────────────────────────────────────────────

/**
 * Pop played when a consumable is actually spent in battle (potions, ultimate fillers,
 * fired line-clears). Set to `null` to disable. Thematic placeholder: the uncork SFX
 * already serves as the bomb explosion, so bottle-adjacent items reuse it here.
 */
export const BATTLE_ITEM_SOUND: SoundNames | null = SoundNames.uncork;
export const BATTLE_ITEM_SOUND_VOLUME = 0.5;

// ─── Level up ───────────────────────────────────────────────────────────────

/**
 * Click played for each stat point placed or withdrawn on the level-up allocation screen
 * (covers the respec editor too — both go through `useStatAllocation`). Set to `null` to
 * disable. The pitch split makes adding a point read brighter than taking one back.
 */
export const STAT_ALLOC_CLICK_SOUND: SoundNames | null = SoundNames.mechanicalClick;
export const STAT_ALLOC_CLICK_VOLUME = 0.3;
export const STAT_ALLOC_INCREASE_SPEED = 1.1;
export const STAT_ALLOC_DECREASE_SPEED = 0.85;

/**
 * Tick train played while an EXP bar fills on the battle rewards screen: one tick every
 * `EXP_FILL_TICK_INTERVAL_MS`, pitch climbing from `EXP_FILL_TICK_SPEED_START` to
 * `EXP_FILL_TICK_SPEED_END` across the fill — the classic JRPG charge-up rattle.
 *
 * Currently `null` — disabled after playtesting: the level-up jingle already marks the
 * moment that matters, and the rattle read as noise on top of it. The wiring stays in
 * `use-exp-gain-animation.ts`; set a sound here to re-audition it.
 */
export const EXP_FILL_TICK_SOUND: SoundNames | null = null;
export const EXP_FILL_TICK_VOLUME = 0.15;
export const EXP_FILL_TICK_INTERVAL_MS = 55;
export const EXP_FILL_TICK_SPEED_START = 0.9;
export const EXP_FILL_TICK_SPEED_END = 1.5;

// ─── Town ───────────────────────────────────────────────────────────────────

/**
 * Tavern crowd walla looped while inside the inn — a dedicated recording now, replacing the
 * `forum` one-shot stand-in (which still serves the town hub ambience pool). Runs on the
 * music channel like the defeat-epilogue fire bed, so the music slider governs it.
 * Set to `null` to disable.
 */
export const INN_AMBIENCE_SOUND: SoundNames | null = SoundNames.tavernWalla;
export const INN_AMBIENCE_VOLUME = 0.15;

/**
 * The inn's bard rotation: while inside, one tune at a time plays from this pool, followed
 * by a random walla-only gap before the next — the kaazoom cuts end mid-phrase and can't
 * loop seamlessly on their own, so they rotate like a bard working through a repertoire
 * instead. Every entry into the inn starts on a random tune. Empty list disables the music.
 */
export const INN_MUSIC_TRACKS = [
  SoundNames.tavernEmbersLong,
  SoundNames.tavernRafters,
  SoundNames.tavernEmbersShort,
] as const;
export const INN_MUSIC_VOLUME = 0.2;
export const INN_MUSIC_GAP_MIN_MS = 2000;
export const INN_MUSIC_GAP_MAX_MS = 4500;

/**
 * Bottle clink layered over the coin click when buying consumables at the item store.
 * Set to `null` to disable. `bottle-clink.ogg` was shipped but never played before.
 */
export const ITEM_BUY_CLINK_SOUND: SoundNames | null = SoundNames.bottleClink;
export const ITEM_BUY_CLINK_VOLUME = 0.4;

/**
 * Sharpening swipe layered over the coin click when upgrading gear at the blacksmith —
 * the smith honing the piece before handing it back. Set to `null` to disable.
 */
export const UPGRADE_SHARPEN_SOUND: SoundNames | null = SoundNames.metalSharpening;
export const UPGRADE_SHARPEN_VOLUME = 0.5;

// ─── Map loading screen ─────────────────────────────────────────────────────

/**
 * Clockwork loop under the map loading screen — the bronze gear cluster turning.
 * `clockTicking` is a real clock recording cut to a seamless 7s loop (ticks exactly
 * 1s apart), played through the music channel like the other ambience beds. It is
 * mastered ~3dB hotter than the tavern walla, hence the lower gain for the same
 * background presence — first-pass tuning, audition pending. Set to `null` to disable.
 */
export const LOADING_CLOCK_SOUND: SoundNames | null = SoundNames.clockTicking;
export const LOADING_CLOCK_VOLUME = 0.08;
/**
 * Where in the loop the clock starts. From 0 the first tick lands under the load shimmer and
 * the next is a full second away; from here the first tick comes about 0.35s in, in the clear.
 */
export const LOADING_CLOCK_START_SECONDS = 0.68;

// ─── Map menus ──────────────────────────────────────────────────────────────

/**
 * Low-volume click played when a node's interaction menu opens on the map, and when one of
 * its action buttons is pressed. Set to `null` to disable.
 */
export const CONTEXT_MENU_SOUND: SoundNames | null = SoundNames.mechanicalClick;
export const CONTEXT_MENU_VOLUME = 0.2;

/**
 * Chime played the first time each node's interaction menu opens on a map visit. Later openings
 * of the same node fall back to the plain `CONTEXT_MENU_SOUND` click, which this is level-matched
 * to: any louder and it reads as a reward. Set to `null` to disable.
 */
export const NODE_DISCOVERY_SOUND: SoundNames | null = SoundNames.rhodesmasChime;
export const NODE_DISCOVERY_VOLUME = 0.04;
