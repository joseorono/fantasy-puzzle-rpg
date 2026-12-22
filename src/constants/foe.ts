import type { JirbyColorSymbolName, JirbyWhiteSymbolName } from '~/types/jirby-symbols';
import type { FoeSpeed, FoeTunables } from '~/types/foe';
import { RUN_SPEED_MULTIPLIER, WALK_TILES_PER_SECOND } from './map-movement';

/**
 * Tunables for roaming enemies (FOEs). Distances are in tiles so they survive a change
 * of tile size; speeds are tiles per second or ratios of the player's own speed.
 */

/**
 * Behaviour defaults, overridable per FOE through `FoeDefinition.overrides`.
 *
 * `chaseSpeedRatio` is the balance knob: at 0.9 of run speed a FOE moves at
 * `WALK_TILES_PER_SECOND * RUN_SPEED_MULTIPLIER * 0.9` ≈ 6.98 tiles/s — faster than a
 * walking player (5) but slower than a running one (7.75), so a chase is escapable
 * only by holding Shift.
 */
export const FOE_DEFAULT_TUNABLES: FoeTunables = {
  detectionRadiusTiles: 6,
  leashRadiusTiles: 12,
  loseSightSeconds: 2.5,
  chaseSpeedRatio: 0.9,
  patrolSpeedTilesPerSecond: 2,
  returnSpeedTilesPerSecond: 3.5,
  waypointPauseSeconds: 0.8,
  contactDistanceTiles: 0.6,
  repathIntervalSeconds: 0.25,
  reaggroCooldownSeconds: 1.5,
  maxStandoffSeconds: 4,
};

/**
 * Multiplier on every movement speed (patrol, return, chase), keyed by `FoeDefinition.speed`.
 * Keep `fast * chaseSpeedRatio` below 1, or a running player can't outpace the chase.
 */
export const FOE_SPEED_MULTIPLIERS: Record<FoeSpeed, number> = {
  slow: 0.7,
  normal: 1,
  fast: 1.1,
};

/** The player's run speed in tiles per second — what `chaseSpeedRatio` is a fraction of. */
export const FOE_PLAYER_RUN_TILES_PER_SECOND = WALK_TILES_PER_SECOND * RUN_SPEED_MULTIPLIER;

/**
 * Seconds after the map mounts during which no FOE can notice or catch the player. The
 * player returns from a FOE battle standing where they were caught, so the survivors
 * need to let them walk off.
 */
export const FOE_POST_BATTLE_GRACE_SECONDS = 3;

/** Seconds FOEs stay frozen after a chest opening ends: time to react, not to walk around a chaser. */
export const FOE_HOLD_RELEASE_DELAY_SECONDS = 0.5;

/** Most cells one path search may expand before giving up (the FOE then heads home). */
export const FOE_PATH_NODE_BUDGET = 2500;

/** Row and column offsets of the four edge neighbours a path may step to. */
export const FOE_PATH_NEIGHBOUR_OFFSETS: readonly (readonly [number, number])[] = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

/**
 * A line-of-sight segment whose next X and Y tile crossings are this close (in segment
 * parameter `t`) passes exactly through a grid corner, so both side tiles must be walkable.
 */
export const FOE_LOS_CORNER_EPSILON = 1e-9;

/** The player must be this many contact distances away before contact re-arms. */
export const FOE_CONTACT_REARM_RATIO = 1.5;

/** Horizontal movement smaller than this leaves a FOE's facing unchanged, in map pixels. */
export const FOE_FACING_EPSILON_PX = 0.001;

// --- rendering ---

/** Multiplier on the map sprite's natural size. The sprites are authored for 16 px tiles. */
export const FOE_SPRITE_SCALE = 1;

/** How far below the FOE's position its feet sit, as a fraction of a tile. */
export const FOE_FOOT_OFFSET_TILES = 0.25;

/** Idle bob while standing on patrol, in map pixels. */
export const FOE_BOB_AMPLITUDE_PX = 1;

/** Idle bob rate, in radians per second. */
export const FOE_BOB_RADIANS_PER_SECOND = 4;

/**
 * Walking speed at which a strip's move row plays at its authored frame rate. Faster FOEs
 * (a chase) step through frames faster, so feet never skate.
 */
export const FOE_MOVE_ANIM_REFERENCE_TILES_PER_SECOND = FOE_DEFAULT_TUNABLES.patrolSpeedTilesPerSecond;

/** Strip row of the idle animation (see `FoeMapStrip`). */
export const FOE_STRIP_IDLE_ROW = 0;

/** Strip row of the move animation, when the strip has one. */
export const FOE_STRIP_MOVE_ROW = 1;

/** Walk-tween intensity for FOEs whose strip has no move row (or who have no strip). */
export const FOE_DEFAULT_WALK_TWEEN = 1;

/** Distance covered by one hop of the walk tween, in tiles. */
export const FOE_WALK_TWEEN_TILES_PER_HOP = 1;

/**
 * Walk-tween amplitudes at intensity 1: peak lift in map pixels, and how far the sprite
 * stretches tall mid-hop and squashes flat on landing (as a fraction of its height).
 */
export const FOE_WALK_TWEEN_STYLE = {
  hopPx: 2,
  squash: 0.08,
} as const;

/** How long the "!" shows above a FOE that has just spotted the player, in seconds. */
export const FOE_ALERT_FLASH_SECONDS = 0.8;

/** Margin beyond the viewport inside which FOEs are still drawn, in map pixels. */
export const FOE_CULL_MARGIN_PX = 32;

/** Minimap pin and debug-ring look. `color` is an `rgba(` prefix; the alpha is appended. */
export const FOE_MARKER_STYLE = {
  color: 'rgba(176, 182, 196, ',
  symbol: 'skull',
} as const satisfies { color: string; symbol: JirbyWhiteSymbolName };

/** Minimap pin and legend label of an elite FOE. */
export const ELITE_FOE_MARKER_STYLE = {
  symbol: 'skull',
  label: 'Elite FOE',
} as const satisfies { symbol: JirbyColorSymbolName; label: string };

/**
 * The pulsing outline around an elite FOE's sprite. `widthPx` is in sprite pixels; the
 * alpha swings between `alphaMin` and `alphaMax` at `pulseRadiansPerSecond`.
 */
export const ELITE_FOE_OUTLINE_STYLE = {
  color: '#b0452c',
  alphaMin: 0.5,
  alphaMax: 1,
  pulseRadiansPerSecond: 3,
  widthPx: 1,
} as const;

/**
 * The skull floating above an elite FOE, from the Jirby colour sheet (outlined block).
 * `offsetPx` lifts it off the sprite; it bobs `bobPx` up and down at `bobRadiansPerSecond`.
 */
export const ELITE_FOE_SKULL_STYLE = {
  symbol: 'skull',
  offsetPx: 1,
  bobPx: 1,
  bobRadiansPerSecond: 3,
} as const satisfies { symbol: JirbyColorSymbolName; offsetPx: number; bobPx: number; bobRadiansPerSecond: number };

/** The "!" drawn above a FOE that has just spotted the player. `offsetPx` lifts it off the sprite. */
export const FOE_ALERT_STYLE = {
  font: 'bold 12px monospace',
  fill: '#f1e4c3',
  outline: 'rgba(20, 12, 8, 0.85)',
  outlineWidth: 3,
  offsetPx: 2,
} as const;

/** Debug overlay: the mode label's font and offset above the sprite, and the leash ring's dash. */
export const FOE_DEBUG_STYLE = {
  labelFont: 'bold 8px monospace',
  labelOffsetPx: 14,
  leashDash: [4, 4],
} as const;
