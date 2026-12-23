import { useAtomValue, useSetAtom, useStore } from 'jotai';
import { useEffect, useLayoutEffect, useState } from 'react';
import { EnemyDisplay } from '~/components/battle/enemy-display';
import { BattlePauseOverlay } from '~/components/battle/battle-pause-overlay';
import { PartyDisplay } from '~/components/battle/party-display';
import { Match3Board } from '~/components/battle/match3-board';
import { BattleOverModal } from '~/components/battle/battle-over-modal';
import { BattleItemBar } from '~/components/battle/battle-item-bar';
import { DamageNumber } from '~/components/battle/damage-number';
import { FloatingParticles } from '~/components/effects/floating-particles';
import { PreemptiveStrikeIndicator } from '~/components/battle/preemptive-strike-indicator';
import { BoardReshuffleIndicator } from '~/components/battle/board-reshuffle-indicator';
import { LineClearIndicator } from '~/components/battle/line-clear-indicator';
import {
  gameStatusAtom,
  battleTickAtom,
  ensureFreshBattleAtom,
  isTrainingBattleAtom,
  abandonBattleAtom,
  armedLineClearAtom,
} from '~/stores/battle-atoms';
import { useParty, useRouterActions, useViewData } from '~/stores/game-store';
import { SkillActivationEffect } from '~/components/battle/skill-activation-effect';
import { SkillBurstOverlay } from '~/components/battle/skill-burst-overlay';
import { soundService } from '~/services/sound-service';
import { BATTLE_MUSIC } from '~/constants/audio';
import { KeyboardKeys } from '~/constants/keyboard';
import { BATTLE_TICK_DELTA_SECONDS, BATTLE_TICK_INTERVAL_MS } from '~/constants/battle';
import { BattleTopBar } from '~/components/battle/battle-top-bar';
import { useEnemyAttackTimers } from '~/hooks/use-enemy-attack-timers';
import { useWindowKeyDown } from '~/hooks/use-window-keydown';

export default function BattleScreen() {
  const gameStatus = useAtomValue(gameStatusAtom);
  const battleTick = useSetAtom(battleTickAtom);
  const party = useParty();
  const ensureFreshBattle = useSetAtom(ensureFreshBattleAtom);
  const isTraining = useAtomValue(isTrainingBattleAtom);
  const abandonBattle = useSetAtom(abandonBattleAtom);
  const { goBack } = useRouterActions();
  const store = useStore();
  const [isBattlePaused, setIsBattlePaused] = useState(false);

  // Background can be overridden per-encounter (e.g. dungeon/floor art) via view data.
  const battleData = useViewData('battle-demo');
  const bgImage = battleData?.bgImage ?? '/assets/bg/battle/simple_battle_background.jpg';
  // Fixed at entry, so clearing the view data on the way out can't switch tracks.
  const [battleMusic] = useState(() => BATTLE_MUSIC[battleData?.battleMusic ?? 'standard']);

  function toggleBattlePause() {
    if (gameStatus !== 'playing' && isBattlePaused !== true) return;
    setIsBattlePaused((prev) => prev !== true);
  }

  function resumeBattle() {
    setIsBattlePaused(false);
  }

  // Training only: nothing to bank (HP is not synced, items were not consumed), so mark the fight
  // over and return to where it was launched from. Marking it first is what lets the next entry
  // re-arm instead of resuming this dummy fight.
  function leaveTraining() {
    abandonBattle();
    goBack();
  }

  // On entering the battle view onto an already-finished fight, re-arm a fresh battle
  // (enemies back to full HP) so re-entry always restarts. Runs before paint to avoid a
  // one-frame flash of the victory/defeat modal. Mount-only: capture the party as it is on entry.
  useLayoutEffect(() => {
    ensureFreshBattle(party);
    setIsBattlePaused(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useWindowKeyDown((event) => {
    if (event.key !== KeyboardKeys.Escape) return;

    // Escape unwinds one level: it puts an aimed line-clear item away before it reaches the pause.
    // Read through the store so arming never re-renders the battle screen.
    if (store.get(armedLineClearAtom)) {
      event.preventDefault();
      store.set(armedLineClearAtom, null);
      return;
    }

    if (gameStatus !== 'playing' && isBattlePaused !== true) return;

    event.preventDefault();
    toggleBattlePause();
  });

  useEffect(() => {
    if (gameStatus === 'playing') return;
    setIsBattlePaused(false);
  }, [gameStatus]);

  // Drives enemy attacks and exposes per-enemy countdown timing for the top bar.
  const enemyTimers = useEnemyAttackTimers(isBattlePaused);

  // Skill cooldown + Guard decay tick loop
  useEffect(() => {
    if (gameStatus !== 'playing' || isBattlePaused === true) return;

    const interval = setInterval(() => {
      battleTick(BATTLE_TICK_DELTA_SECONDS);
    }, BATTLE_TICK_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [gameStatus, isBattlePaused, battleTick]);

  // Battle music: cuts out when the fight ends, so the outcome sting plays alone.
  const isFighting = gameStatus === 'playing';
  useEffect(() => {
    if (!isFighting) return;
    soundService.startMusic(battleMusic.sound, battleMusic.volume);
    return () => soundService.stopMusic(battleMusic.sound);
  }, [isFighting, battleMusic]);

  return (
    <div className="game-view flex h-full min-h-0 flex-col overflow-x-hidden overflow-y-auto">
      {/* Retro screen effect overlay */}
      <div className="retro-screen pointer-events-none fixed inset-0 z-50" />

      {/* Main container - constrained to game view height */}
      <div className="relative flex min-h-0 flex-1 flex-col">
        <BattleTopBar enemyTimers={enemyTimers} isBattlePaused={isBattlePaused} onPauseToggle={toggleBattlePause} />

        {/* Centered callout when a hit lands on a still-observing enemy. */}
        <PreemptiveStrikeIndicator />
        {/* Centered callout when a dead board had to be reshuffled. */}
        <BoardReshuffleIndicator />
        {/* Centered callout as a Row/Column Clear resolves on the board. */}
        <LineClearIndicator />

        {/* Main battle area - Split view */}
        <div className="battleContainer">
          <div className="battleArea">
            {/* Right/Bottom section - Party */}
            <div
              className="partySection relative"
              style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <PartyDisplay />
              <DamageNumber target="party" />
              <SkillActivationEffect />
            </div>
            {/* Left/Top section - Enemy */}
            <div
              className="enemySection relative border-b-4 border-gray-700"
              style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <EnemyDisplay isBattlePaused={isBattlePaused} />
            </div>
          </div>

          {/* Bottom section - Match-3 Board */}
          <div
            id="boardSection"
            className="boardSection relative border-t-2 border-amber-700 bg-gradient-to-b from-amber-950/80 to-amber-900/60 p-2 sm:p-3 md:p-4"
            style={{ '--board-bg-image': `url(${bgImage})` } as React.CSSProperties}
          >
            {/* Decorative background pattern */}
            <div className="board-pattern-layer absolute inset-0 opacity-5">
              <div className="board-grid-pattern pixel-art absolute inset-0" />
            </div>

            <div className="relative z-1 flex flex-col items-center sm:p-3 md:p-4">
              <div id="boardWrapper" className="relative mx-auto max-w-xl">
                <Match3Board isBattlePaused={isBattlePaused} />
              </div>
              <BattleItemBar isBattlePaused={isBattlePaused} />
            </div>
          </div>
        </div>

        {isBattlePaused === true && (
          <BattlePauseOverlay onResume={resumeBattle} onLeave={isTraining ? leaveTraining : undefined} />
        )}
      </div>

      {/* Floating particles effect */}
      <FloatingParticles />

      {/* Ace Attorney-style skill burst overlay */}
      <SkillBurstOverlay />

      {/* Game Over Modal */}
      <BattleOverModal />
    </div>
  );
}
