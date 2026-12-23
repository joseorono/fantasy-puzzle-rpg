import { useState } from 'react';
import { useSetAtom } from 'jotai';
import { useRouterActions, useRouterState, useParty } from '~/stores/game-store';
import { setupBattleAtom } from '~/stores/battle-atoms';
import { ConsumableItems, EquipmentItems, ConsumableItemIds } from '~/constants/inventory';
import { INITIAL_ENEMIES } from '~/constants/party';
import { EXP_PINATA_FROGS, EXP_PINATA_TARGET_LEVEL, EXP_PINATA_TOTAL_EXP } from '~/constants/enemies/debug';
import {
  BADGER,
  BAT,
  BROWN_WOLF,
  DINO_REX,
  DINO_TRI,
  ENCHANTED_GOLEM,
  GIANT_FROG,
  MINOTAUR,
  RIDER,
  SKELETON,
  SMALL_GOLEM,
  SMALL_SLIME,
  STONE_GOLEM,
  SWAMP_FROG,
} from '~/constants/enemies/world-00';
import { ALL_MAPS } from '~/constants/maps';
import { useSaveGameActions } from '~/hooks/use-save-game';
import { DefeatEpilogue } from '~/components/battle/defeat-epilogue';
import { createLootTable } from '~/types/loot';
import { cn } from '~/lib/utils';
import type { EnemyData } from '~/types/rpg-elements';

/**
 * Battle scenarios surfaced in the Battles section, the same way `ALL_MAPS` drives the Maps
 * section: add an entry and a button shows up. `setupBattle` clones them into battle state.
 */
const BATTLE_DEMOS: {
  id: string;
  label: string;
  className: string;
  location: string;
  title?: string;
  enemies: EnemyData[];
}[] = [
  {
    id: 'initial',
    label: 'Battle Demo',
    className: 'bg-blue-500 hover:bg-blue-600',
    location: 'Forest',
    enemies: INITIAL_ENEMIES,
  },
  {
    id: 'exp-pinata',
    label: `EXP Piñata Frogs (→ Lv ${EXP_PINATA_TARGET_LEVEL})`,
    className: 'bg-amber-500 hover:bg-amber-600',
    location: 'Swamp',
    title: `Three harmless frogs worth ${EXP_PINATA_TOTAL_EXP} EXP between them — clears a level-1 party to level ${EXP_PINATA_TARGET_LEVEL}.`,
    enemies: EXP_PINATA_FROGS,
  },
  {
    id: 'badger',
    label: 'Badger (Admurin)',
    className: 'bg-rose-600 hover:bg-rose-700',
    location: 'Forest',
    title: 'Admurin Badger: animated sheet enemy (idle, hurt, attack A/B) whose second attack is a heavy hit.',
    enemies: [{ ...BADGER, id: 'badger-1' }],
  },
  {
    id: 'swamp-frog',
    label: 'Swamp Frog (Admurin)',
    className: 'bg-emerald-600 hover:bg-emerald-700',
    location: 'Swamp',
    title: 'Admurin Frogger: animated sheet enemy (idle, hurt, tongue/spit) with a fast second attack.',
    enemies: [{ ...SWAMP_FROG, id: 'swamp-frog-1' }],
  },
  {
    id: 'giant-frog',
    label: 'Swamp + Giant Frog',
    className: 'bg-emerald-700 hover:bg-emerald-800',
    location: 'Swamp',
    title: 'The Fairy Forest FOE (xl card) next to a regular Swamp Frog (md card), to compare sizes.',
    enemies: [
      { ...SWAMP_FROG, id: 'swamp-frog-1' },
      { ...GIANT_FROG, id: 'giant-frog-1' },
    ],
  },
  {
    id: 'bat-slime',
    label: 'Bats + Slime (tecopena)',
    className: 'bg-fuchsia-700 hover:bg-fuchsia-800',
    location: 'Forest',
    title: 'Fast glass-jaw bats (weak to green) next to a slow, sturdy slime (weak to purple).',
    enemies: [
      { ...BAT, id: 'bat-1', name: 'Bat A' },
      { ...SMALL_SLIME, id: 'small-slime-1' },
      { ...BAT, id: 'bat-2', name: 'Bat B' },
    ],
  },
  {
    id: 'skeleton',
    label: 'Skeleton (MonoPixelArt)',
    className: 'bg-stone-600 hover:bg-stone-700',
    location: 'Forge',
    title: 'Sword skeleton with a slash and a quick lunge; weak to blue.',
    enemies: [{ ...SKELETON, id: 'skeleton-1' }],
  },
  {
    id: 'stone-golem',
    label: 'Stone Golem (weak to Ultimates)',
    className: 'bg-slate-600 hover:bg-slate-700',
    location: 'Forest',
    title: 'The roaming FOE: only Ultimates exploit its weakness.',
    enemies: [{ ...STONE_GOLEM, id: 'stone-golem-1' }],
  },
  {
    id: 'dino-rex',
    label: 'Dino Rex',
    className: 'bg-orange-600 hover:bg-orange-700',
    location: 'Forest',
    title: 'Dino Rex: the split attack_B concatenated into one animation, the stomp as a third attack, black ability.',
    enemies: [{ ...DINO_REX, id: 'dino-rex-1' }],
  },
  {
    id: 'dino-tri',
    label: 'Dino Tri',
    className: 'bg-orange-500 hover:bg-orange-600',
    location: 'Forest',
    title: 'Dino Tri: the pack has no hurt row (so hits show only the recoil) and sit/thought were skipped.',
    enemies: [{ ...DINO_TRI, id: 'dino-tri-1' }],
  },
  {
    id: 'rider',
    label: 'Rider',
    className: 'bg-teal-600 hover:bg-teal-700',
    location: 'Castle Garden',
    title:
      "Rider: the Castle Garden FOE — fast (spd 50), very sturdy (500 HP, hard to stagger), weak to the rogue's green orbs. Attacks: Trample, then a heavy Leap.",
    enemies: [{ ...RIDER, id: 'rider-1' }],
  },
  {
    id: 'brown-wolf',
    label: 'Brown Wolf',
    className: 'bg-lime-700 hover:bg-lime-800',
    location: 'Forest',
    title:
      'Brown Wolf: a balanced mid-tier predator (150 HP, quick 2.56s attacks, no elemental weakness). Attacks: Bite, then a heavy Pounce (the run row).',
    enemies: [{ ...BROWN_WOLF, id: 'brown-wolf-1' }],
  },
  {
    id: 'small-golem',
    label: 'Small Golem',
    className: 'bg-stone-500 hover:bg-stone-600',
    location: 'Forest',
    title:
      'Small Golem: a rocky mini-tank (160 HP, slow ~4s attacks, hard to stagger). Attacks: Tackle, then a heavy Roll.',
    enemies: [{ ...SMALL_GOLEM, id: 'small-golem-1' }],
  },
  {
    id: 'enchanted-golem',
    label: 'Enchanted Golem',
    className: 'bg-violet-600 hover:bg-violet-700',
    location: 'Forest',
    title:
      'Enchanted Golem: an armoured elite (260 HP, ~3.6s attacks, very hard to stagger). Attacks: Strike, then a heavy Slam.',
    enemies: [{ ...ENCHANTED_GOLEM, id: 'enchanted-golem-1' }],
  },
  {
    id: 'minotaur',
    label: 'Minotaur',
    className: 'bg-red-700 hover:bg-red-800',
    location: 'Forest',
    title:
      'Minotaur: a horned brute elite (400 HP, ~3.1s swings, very hard to stagger). Attacks: Cleave, then a heavy Gore.',
    enemies: [{ ...MINOTAUR, id: 'minotaur-1' }],
  },
  {
    id: 'gank-squad',
    label: 'Gank Squad (4 elites)',
    className: 'bg-red-900 hover:bg-red-950',
    location: 'Forest',
    title:
      'The four highest-DPS enemies at once, a full 4-enemy row: Badger, Giant Frog, Stone Golem, Rider. For testing defeat.',
    enemies: [
      { ...BADGER, id: 'gank-badger' },
      { ...GIANT_FROG, id: 'gank-giant-frog' },
      { ...STONE_GOLEM, id: 'gank-stone-golem' },
      { ...RIDER, id: 'gank-rider' },
    ],
  },
];

/**
 * Router test view - demonstrates navigation
 */
export default function RouterTestView() {
  const router = useRouterState();
  const party = useParty();
  const setupBattle = useSetAtom(setupBattleAtom);
  const { loadSlot } = useSaveGameActions();
  const [isGameOverShown, setIsGameOverShown] = useState(false);
  const { goToTownHub, goToBattleDemo, goToMap, goToDialogueDemo, goToBattleRewards, goToDebug, goBack } =
    useRouterActions();

  return (
    <div id="router-test" className="flex flex-col items-center justify-center gap-2.5 p-5">
      <h3 className="mb-2 text-xl font-bold">Router Test</h3>

      <div className="mb-2">
        <strong>Current View:</strong> {router.currentView}
      </div>

      <div className="mb-4">
        <strong>History:</strong> {router.history.map((entry) => entry.view).join(' → ') || 'None'}
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        <button
          className="rounded bg-blue-500 px-3 py-2 text-white transition-colors hover:bg-blue-600"
          onClick={() =>
            goToTownHub({
              townName: 'Test Town',
              innCost: { coins: 20, gold: 0, silver: 0, iron: 0, copper: 0 },
              itemsForSell: [...ConsumableItemIds],
              onLeaveCallback: () => goBack(),
            })
          }
        >
          Town Hub
        </button>

        <button
          className="rounded bg-blue-500 px-3 py-2 text-white transition-colors hover:bg-blue-600"
          onClick={() => goToDialogueDemo({})}
        >
          Dialogue Demo
        </button>

        <button
          className="rounded bg-blue-500 px-3 py-2 text-white transition-colors hover:bg-blue-600"
          onClick={() =>
            goToBattleRewards({
              lootTable: createLootTable(
                [
                  { item: EquipmentItems.find((e) => e.id === 'iron-sword')! },
                  { item: EquipmentItems.find((e) => e.id === 'iron-armor')! },
                ],
                [
                  { item: ConsumableItems.find((c) => c.id === 'potion')! },
                  { item: ConsumableItems.find((c) => c.id === 'energy-potion')! },
                ],
                { item: { coins: 100, gold: 3, silver: 12, iron: 5, copper: 8 } },
              ),
              expReward: 250,
            })
          }
        >
          Battle Rewards
        </button>

        <button
          className="rounded bg-red-700 px-3 py-2 text-white transition-colors hover:bg-red-800"
          title="Opens the game over book without a fight. Main Menu comes back here; picking a save really loads it."
          onClick={() => setIsGameOverShown(true)}
        >
          Game Over Book
        </button>

        <button
          className="rounded bg-blue-500 px-3 py-2 text-white transition-colors hover:bg-blue-600"
          onClick={() => goToDebug()}
        >
          Debug
        </button>

        <button
          className="rounded bg-emerald-500 px-3 py-2 text-white transition-colors hover:bg-emerald-600"
          onClick={() => goToMap({ mapId: 'map-00-apprentice-forge', showLoadingScreen: true })}
        >
          Apprentice Forge
        </button>

        <button
          className="rounded bg-emerald-500 px-3 py-2 text-white transition-colors hover:bg-emerald-600"
          onClick={() => goToMap({ mapId: 'map-01-fairy-forest', showLoadingScreen: true })}
        >
          Fairy Forest
        </button>

        <button
          className="rounded bg-emerald-500 px-3 py-2 text-white transition-colors hover:bg-emerald-600"
          onClick={() => goToMap({ mapId: 'map-03-desert', showLoadingScreen: true })}
        >
          Desert
        </button>

        <button
          className="rounded bg-emerald-500 px-3 py-2 text-white transition-colors hover:bg-emerald-600"
          onClick={() => goToMap({ mapId: 'map-02-castle-garden', showLoadingScreen: true })}
        >
          Castle Garden
        </button>

        <button
          className={`rounded px-3 py-2 transition-colors ${
            router.history.length > 0
              ? 'bg-gray-500 text-white hover:bg-gray-600'
              : 'cursor-not-allowed bg-gray-300 text-gray-500'
          }`}
          onClick={() => goBack()}
          disabled={router.history.length === 0}
        >
          Go Back
        </button>
      </div>

      <div className="mt-4 flex flex-col items-center gap-2">
        <h4 className="text-lg font-bold">Maps</h4>

        {/* Generated from the registry, so a new map shows up here on its own. */}
        <div className="flex flex-wrap justify-center gap-2">
          {ALL_MAPS.map((map) => (
            <button
              key={map.id}
              className="rounded bg-blue-500 px-3 py-2 text-white transition-colors hover:bg-blue-600"
              onClick={() => goToMap({ mapId: map.id, showLoadingScreen: true })}
            >
              {map.displayMapName}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-col items-center gap-2">
        <h4 className="text-lg font-bold">Battles</h4>

        {/* Driven by BATTLE_DEMOS above, so a new scenario shows up here on its own. */}
        <div className="flex flex-wrap justify-center gap-2">
          {BATTLE_DEMOS.map((demo) => (
            <button
              key={demo.id}
              className={cn('rounded px-3 py-2 text-white transition-colors', demo.className)}
              title={demo.title}
              onClick={() => {
                // Fresh encounter before navigating, mirroring the map's startBattle so the demo is deterministic.
                setupBattle({ enemies: demo.enemies, party });
                goToBattleDemo({ enemyId: demo.enemies[0].id, location: demo.location, canFlee: true });
              }}
            >
              {demo.label}
            </button>
          ))}
        </div>
      </div>

      {isGameOverShown && (
        <DefeatEpilogue
          setting="map"
          onLoadSlot={(slotId) => {
            if (!loadSlot(slotId)) setIsGameOverShown(false);
          }}
          onMainMenu={() => setIsGameOverShown(false)}
        />
      )}
    </div>
  );
}
