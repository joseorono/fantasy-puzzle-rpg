import type { EnemyData } from '~/types/rpg-elements';
import { calculateEnemyExpReward, calculateMaxHp } from '~/lib/rpg-calculations';
import { BAT, BROWN_WOLF, ENCHANTED_GOLEM, SKELETON, SMALL_GOLEM } from './index';
import {
  JACKAL_LOOT,
  MUMMY_LOOT,
  OBELISK_GUARDIAN_LOOT,
  PHARAOH_LOOT,
  SHARD_GOLEM_LOOT,
  TOMB_BAT_LOOT,
  TOMB_SKELETON_LOOT,
} from './loot-tables';
import { MUMMY_SHEET } from './mummy-sheet';
import { PHARAOH_SHEET } from './pharaoh-sheet';

/**
 * The Desert's roster. Enemies don't scale by map, so the familiar ones return here as
 * stronger kinds of their own, tuned for a party that has just beaten the Badger.
 *
 * Import these straight from this file: it builds on `index.ts`, so re-exporting it from
 * there would be a circular import.
 */

const JACKAL_MAX_HP = calculateMaxHp(60, 30, 4); // 180 HP
const TOMB_BAT_MAX_HP = calculateMaxHp(30, 20, 3); // 90 HP
const TOMB_SKELETON_MAX_HP = calculateMaxHp(40, 45, 4); // 220 HP
const SHARD_GOLEM_MAX_HP = calculateMaxHp(60, 45, 5); // 285 HP
const MUMMY_MAX_HP = calculateMaxHp(80, 80, 5); // 480 HP
const OBELISK_GUARDIAN_MAX_HP = calculateMaxHp(400, 180, 5); // 1300 HP
const PHARAOH_MAX_HP = calculateMaxHp(300, 180, 5); // 1200 HP

/** Fast and fragile pack hunter: the Brown Wolf's desert cousin. */
export const JACKAL: EnemyData = {
  ...BROWN_WOLF,
  id: 'jackal',
  name: 'Jackal',
  stats: { pow: 14, vit: 30, spd: 35 },
  maxHp: JACKAL_MAX_HP,
  currentHp: JACKAL_MAX_HP,
  attackDamage: 14,
  poise: 1.4,
  lootTable: JACKAL_LOOT,
  expReward: calculateEnemyExpReward(JACKAL_MAX_HP),
};

export const TOMB_BAT: EnemyData = {
  ...BAT,
  id: 'tomb-bat',
  name: 'Tomb Bat',
  stats: { pow: 12, vit: 20, spd: 40 },
  maxHp: TOMB_BAT_MAX_HP,
  currentHp: TOMB_BAT_MAX_HP,
  attackDamage: 11,
  lootTable: TOMB_BAT_LOOT,
  expReward: calculateEnemyExpReward(TOMB_BAT_MAX_HP),
};

export const TOMB_SKELETON: EnemyData = {
  ...SKELETON,
  id: 'tomb-skeleton',
  name: 'Tomb Skeleton',
  stats: { pow: 16, vit: 45, spd: 15 },
  maxHp: TOMB_SKELETON_MAX_HP,
  currentHp: TOMB_SKELETON_MAX_HP,
  attackDamage: 18,
  lootTable: TOMB_SKELETON_LOOT,
  expReward: calculateEnemyExpReward(TOMB_SKELETON_MAX_HP),
};

/** A Small Golem made of broken obelisk. */
export const SHARD_GOLEM: EnemyData = {
  ...SMALL_GOLEM,
  id: 'shard-golem',
  name: 'Shard Golem',
  stats: { pow: 16, vit: 45, spd: 5 },
  maxHp: SHARD_GOLEM_MAX_HP,
  currentHp: SHARD_GOLEM_MAX_HP,
  attackDamage: 18,
  lootTable: SHARD_GOLEM_LOOT,
  expReward: calculateEnemyExpReward(SHARD_GOLEM_MAX_HP),
};

/** Slow and tough. Its bandages burn, so it is weak to the mage's purple. */
export const MUMMY: EnemyData = {
  id: 'mummy',
  name: 'Mummy',
  type: 'undead',
  stats: { pow: 18, vit: 80, spd: 0 },
  vitHpMultiplier: 5,
  maxHp: MUMMY_MAX_HP,
  currentHp: MUMMY_MAX_HP,
  sprite: '/assets/enemy-sprites/mummy_sheet.png',
  admurinSheet: MUMMY_SHEET,
  attackInterval: 4400,
  attackDamage: 24,
  guardBreak: 1.6,
  poise: 0.6,
  weakTo: ['purple'],
  rarityBias: 1,
  lootTable: MUMMY_LOOT,
  expReward: calculateEnemyExpReward(MUMMY_MAX_HP),
  attacks: [
    { name: 'Shamble', damageMultiplier: 1 },
    { name: 'Crushing Grip', damageMultiplier: 1.5, guardBreakMultiplier: 1.5 },
  ],
};

/** The Desert's area boss, guarding the Garden Road. */
export const OBELISK_GUARDIAN: EnemyData = {
  ...ENCHANTED_GOLEM,
  id: 'obelisk-guardian',
  name: 'Obelisk Guardian',
  stats: { pow: 22, vit: 180, spd: 10 },
  maxHp: OBELISK_GUARDIAN_MAX_HP,
  currentHp: OBELISK_GUARDIAN_MAX_HP,
  spriteSize: 'xl',
  attackInterval: 3800,
  attackDamage: 32,
  guardBreak: 2,
  poise: 0.5,
  rarityBias: 2,
  lootTable: OBELISK_GUARDIAN_LOOT,
  expReward: calculateEnemyExpReward(OBELISK_GUARDIAN_MAX_HP),
};

/** The boss of the Pharaoh's Tomb: optional, and harder than the area boss with his Mummies. */
export const PHARAOH: EnemyData = {
  ...MUMMY,
  id: 'pharaoh',
  name: 'Pharaoh',
  stats: { pow: 22, vit: 180, spd: 15 },
  maxHp: PHARAOH_MAX_HP,
  currentHp: PHARAOH_MAX_HP,
  sprite: '/assets/enemy-sprites/pharaoh_sheet.png',
  admurinSheet: PHARAOH_SHEET,
  spriteSize: 'xl',
  attackInterval: 3600,
  attackDamage: 30,
  guardBreak: 1.8,
  poise: 0.5,
  rarityBias: 3,
  lootTable: PHARAOH_LOOT,
  expReward: calculateEnemyExpReward(PHARAOH_MAX_HP),
  attacks: [
    { name: 'Royal Decree', damageMultiplier: 1 },
    { name: 'Curse of Ages', damageMultiplier: 1.6, guardBreakMultiplier: 1.5 },
  ],
};
