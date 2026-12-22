import type { AdmurinEnemySheet } from '~/types/admurin-enemies';

export const MUMMY_SHEET: AdmurinEnemySheet = {
  image: '/assets/enemy-sprites/mummy_sheet.png',
  cellW: 64,
  cellH: 64,
  pixelated: true,
  animations: {
    idle: { row: 0, frames: 4, frameDurationMs: 170, source: 'idle', rect: { x: 24, y: 33, width: 16, height: 31 } },
    move: { row: 1, frames: 6, frameDurationMs: 80, source: 'move', rect: { x: 21, y: 31, width: 24, height: 33 } },
    hurt: { row: 2, frames: 2, frameDurationMs: 120, source: 'hurt', rect: { x: 20, y: 33, width: 20, height: 31 } },
    attacks: [
      { row: 3, frames: 6, frameDurationMs: 70, source: 'attack1', rect: { x: 21, y: 31, width: 24, height: 33 } },
    ],
  },
};
