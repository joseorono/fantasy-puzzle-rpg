import type { AdmurinEnemySheet } from '~/types/admurin-enemies';

export const PHARAOH_SHEET: AdmurinEnemySheet = {
  image: '/assets/enemy-sprites/pharaoh_sheet.png',
  cellW: 64,
  cellH: 64,
  pixelated: true,
  animations: {
    idle: { row: 0, frames: 4, frameDurationMs: 170, source: 'idle', rect: { x: 24, y: 32, width: 17, height: 32 } },
    move: { row: 1, frames: 6, frameDurationMs: 80, source: 'move', rect: { x: 21, y: 30, width: 24, height: 34 } },
    hurt: { row: 2, frames: 2, frameDurationMs: 120, source: 'hurt', rect: { x: 24, y: 32, width: 19, height: 32 } },
    attacks: [
      { row: 3, frames: 6, frameDurationMs: 70, source: 'attack1', rect: { x: 21, y: 30, width: 24, height: 34 } },
    ],
  },
};
