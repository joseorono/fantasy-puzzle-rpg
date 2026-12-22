import type { AdmurinEnemySheet } from '~/types/admurin-enemies';
import type { EnemyData } from '~/types/rpg-elements';
import { calculateEnemyExpReward, calculateMaxHp } from '~/lib/rpg-calculations';
import { DINO_REX_LOOT } from './loot-tables';

export const DINO_REX_SHEET: AdmurinEnemySheet = {
  image: '/assets/enemy-sprites/dino-rex_sheet.png',
  cellW: 384,
  cellH: 128,
  animations: {
    idle: { row: 0, frames: 5, frameDurationMs: 140, source: 'idle', rect: { x: 147, y: 44, width: 82, height: 84 } },
    move: { row: 1, frames: 8, frameDurationMs: 80, source: 'move', rect: { x: 147, y: 43, width: 82, height: 85 } },
    hurt: { row: 2, frames: 4, frameDurationMs: 80, source: 'hurt', rect: { x: 146, y: 42, width: 89, height: 86 } },
    attacks: [
      { row: 3, frames: 21, frameDurationMs: 70, source: 'attack_A', rect: { x: 131, y: 10, width: 194, height: 118 } },
      { row: 4, frames: 22, frameDurationMs: 70, source: 'attack_B', rect: { x: 106, y: 41, width: 133, height: 87 } },
      { row: 5, frames: 5, frameDurationMs: 70, source: 'stomp', rect: { x: 146, y: 41, width: 93, height: 87 } },
    ],
    ability: {
      row: 6,
      frames: 25,
      frameDurationMs: 80,
      source: 'ability',
      rect: { x: 147, y: 44, width: 104, height: 84 },
    },
  },
};

// HP is pulled out so `expReward` can be derived from it — see `calculateEnemyExpReward`.
const DINO_REX_MAX_HP = calculateMaxHp(100, 55, 5); // 375 HP

export const DINO_REX: EnemyData = {
  id: 'dino-rex',
  name: 'Dino Rex',
  type: 'beast',
  stats: { pow: 16, vit: 55, spd: 5 },
  vitHpMultiplier: 5,
  maxHp: DINO_REX_MAX_HP,
  currentHp: 0, // Set to maxHp below, after the literal.
  sprite: '/assets/enemy-sprites/dino-rex_sheet.png',
  admurinSheet: DINO_REX_SHEET,
  spriteSize: 'lg',
  attackInterval: 4000, // Slow and heavy
  attackDamage: 22, // Base damage before POW modifier
  guardBreak: 1.6, // Its full weight lands on the party Guard meter
  poise: 0.7, // Bulky, but it can be toppled
  rarityBias: 0,
  expReward: calculateEnemyExpReward(DINO_REX_MAX_HP),
  lootTable: DINO_REX_LOOT,
  attacks: [
    { name: 'Body Slam', damageMultiplier: 1 },
    { name: 'Tail Sweep', damageMultiplier: 1.6, guardBreakMultiplier: 1.5 },
    { name: 'Stomp', damageMultiplier: 1 },
  ],
};

DINO_REX.currentHp = DINO_REX.maxHp;
