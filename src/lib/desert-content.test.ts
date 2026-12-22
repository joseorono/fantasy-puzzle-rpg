import { describe, expect, it } from 'vitest';
import { MAP_REGISTRY } from '~/constants/maps';
import { PHARAOHS_TOMB } from '~/constants/dungeons';
import { MAX_ENEMIES_PER_BATTLE } from '~/constants/party';
import { buildWalkableMask, isMaskWalkable } from './tilemap-collision';
import { findDialogueTriggerAt, findFloorLootAt, findNodeAt, getNodePositions } from './map-content';
import { floodOpenTiles, getUnbeatenGateTiles } from './map-gates';

const desert = MAP_REGISTRY['map-03-desert'];
const nodes = desert.nodes!;
const tileset = desert.tiledData.tilesets?.[0];
const mask = buildWalkableMask(desert.tiledData, desert.walkableLayers, {
  surfaceLayers: desert.surfaceLayers,
  ignoredGids: new Set([...(tileset?.blankGids ?? []), ...(tileset?.overheadGids ?? [])]),
});
const arrival = { row: desert.defaultPlayerPosition.y, col: desert.defaultPlayerPosition.x };

/** Non-gate node ids the player can walk to from the arrival tile once `beatenGates` are cleared. */
function reachableNodes(beatenGates: string[]): Set<string> {
  const gateTiles = getUnbeatenGateTiles(nodes, (node) => beatenGates.includes(node.id));
  const open = floodOpenTiles(mask, gateTiles, [arrival]);
  const isOpen = ({ row, col }: { row: number; col: number }) => open[row * mask.width + col] === 1;
  return new Set(nodes.filter((node) => getNodePositions(node).every(isOpen)).map((node) => node.id));
}

describe('Desert gates', () => {
  const canyon = 'desert_battle_7';
  const temple = 'desert_battle_11';
  const pass = 'desert_battle_14';
  const obelisks = 'desert_battle_20';
  const guardian = 'desert_boss_1';

  it('open the main path one zone at a time', () => {
    const steps: [string[], string, string][] = [
      [[], 'desert_treasure_3', 'desert_dungeon_1'],
      [[canyon], 'desert_dungeon_1', 'desert_town_3'],
      [[canyon, pass], 'desert_town_3', 'desert_treasure_7'],
      [[canyon, pass, obelisks], 'desert_treasure_8', 'desert_next_map'],
      [[canyon, pass, obelisks, guardian], 'desert_next_map', 'desert_treasure_5'],
    ];
    for (const [beaten, reachable, sealed] of steps) {
      const ids = reachableNodes(beaten);
      expect(ids.has(reachable), `${reachable} open after ${beaten.join(', ') || 'no gates'}`).toBe(true);
      expect(ids.has(sealed), `${sealed} sealed after ${beaten.join(', ') || 'no gates'}`).toBe(false);
    }
  });

  it('seal the ruins behind the Temple Steps alone', () => {
    const ids = reachableNodes([canyon, temple]);
    expect(ids.has('desert_treasure_4')).toBe(true);
    expect(ids.has('desert_treasure_5')).toBe(true);
  });

  it('leave every node reachable once beaten', () => {
    const ids = reachableNodes([canyon, temple, pass, obelisks, guardian]);
    expect(nodes.filter((node) => !ids.has(node.id)).map((node) => node.id)).toEqual([]);
  });
});

describe('Desert content', () => {
  it('puts every node on its own walkable tile, off floor loot and triggers', () => {
    for (const node of nodes) {
      for (const { row, col } of getNodePositions(node)) {
        expect(isMaskWalkable(mask, row, col), `${node.id} (${row}, ${col}) walkable`).toBe(true);
        expect(findNodeAt(nodes, row, col), `${node.id} (${row}, ${col}) not shared`).toBe(node);
        expect(findFloorLootAt(desert.floorLoot, row, col), `${node.id} off loot`).toBeUndefined();
        expect(findDialogueTriggerAt(desert.dialogueTriggers, row, col), `${node.id} off triggers`).toBeUndefined();
      }
    }
  });

  it('gives every battle, boss and scene reference its content', () => {
    for (const node of nodes) {
      if (node.type === 'Battle' || node.type === 'Boss') {
        expect(desert.encounters?.[node.id], `${node.id} encounter`).toBeDefined();
      }
      if (node.dialogueScene) expect(desert.dialogueScenes?.[node.dialogueScene], node.dialogueScene).toBeDefined();
    }
    for (const { row, col, scene } of desert.dialogueTriggers ?? []) {
      expect(isMaskWalkable(mask, row, col), `trigger (${row}, ${col}) walkable`).toBe(true);
      expect(desert.dialogueScenes?.[scene], scene).toBeDefined();
    }
  });

  it('fields 3 to 4 distinct enemies per fight, on the map and in the tomb', () => {
    const tombFights = PHARAOHS_TOMB.floors.flatMap((floor) =>
      floor.events.flatMap((event) => (event.type === 'combat' ? [event.encounter] : [])),
    );
    for (const { enemies } of [...Object.values(desert.encounters ?? {}), ...tombFights]) {
      expect(enemies.length).toBeGreaterThanOrEqual(3);
      expect(enemies.length).toBeLessThanOrEqual(MAX_ENEMIES_PER_BATTLE);
      expect(new Set(enemies.map((enemy) => enemy.id)).size).toBe(enemies.length);
      if (enemies.some((enemy) => enemy.spriteSize === 'xl')) expect(enemies.length).toBe(3);
    }
  });
});
