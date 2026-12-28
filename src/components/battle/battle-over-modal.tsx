import { useEffect, useRef, useState } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';
import {
  gameStatusAtom,
  enemiesAtom,
  partyAtom,
  resetBattleAtom,
  scoreAtom,
  maxComboAtom,
  itemsUsedAtom,
  ultimateSkillsUsedAtom,
  enemiesBrokenAtom,
  battleStartedAtAtom,
  battleStartingHpTotalAtom,
  lastBattleRatingAtom,
} from '~/stores/battle-atoms';
import { BattleRatingScreen } from '~/components/battle/battle-rating-screen';
import { computeBattleRating, computeHpKeptPct, type BattleRatingResult } from '~/lib/battle-rating';
import { VICTORY_FLAVOR_BY_STARS } from '~/constants/battle-rating';
import { activeDungeonIdAtom, resetDungeonRunAtom } from '~/stores/dungeon-atoms';
import { useRouterActions, usePartyActions, useViewData } from '~/stores/game-store';
import { isGameStartedAtom } from '~/stores/app-atoms';
import { isConfirmKey } from '~/constants/keyboard';
import { useWindowKeyDown } from '~/hooks/use-window-keydown';
import { cn } from '~/lib/utils';
import { FrostyRpgIcon } from '~/components/sprite-icons/frost-icons';
import { combineLootFromEnemies } from '~/lib/loot';
import { NarikWoodBitFont } from '~/components/bitmap-fonts/narik-wood';
import { NarikRedwoodBitFont } from '~/components/bitmap-fonts/narik-redwood';
import { ToffecButton } from '~/components/ui-custom/toffec-button';
import { IndigolayDivider } from '~/components/dividers/indigolay-divider';
import { SparkleLayer } from '~/components/effects/sparkle-layer';
import { DefeatEpilogue } from '~/components/battle/defeat-epilogue';
import { soundService } from '~/services/sound-service';
import {
  GAME_OVER_SOUND,
  GAME_OVER_SOUND_VOLUME,
  VICTORY_FANFARE_SOUND,
  VICTORY_FANFARE_VOLUME,
  VICTORY_CONTINUE_SOUND,
  VICTORY_CONTINUE_VOLUME,
  DEFEAT_CONTINUE_SOUND,
  DEFEAT_CONTINUE_VOLUME,
} from '~/constants/audio';
import { DEFEAT_EPILOGUE_TIMING } from '~/constants/defeat-epilogue';
import { useSaveGameActions } from '~/hooks/use-save-game';
import { warmUpBookClips } from '~/lib/magic-book';

export function BattleOverModal() {
  const gameStatus = useAtomValue(gameStatusAtom);
  const enemies = useAtomValue(enemiesAtom);
  const battleParty = useAtomValue(partyAtom);
  const score = useAtomValue(scoreAtom);
  const maxCombo = useAtomValue(maxComboAtom);
  const itemsUsed = useAtomValue(itemsUsedAtom);
  const ultimateSkillsUsed = useAtomValue(ultimateSkillsUsedAtom);
  const enemiesBroken = useAtomValue(enemiesBrokenAtom);
  const startedAt = useAtomValue(battleStartedAtAtom);
  const startingHpTotal = useAtomValue(battleStartingHpTotalAtom);
  const resetBattle = useSetAtom(resetBattleAtom);
  const resetDungeonRun = useSetAtom(resetDungeonRunAtom);
  const isInDungeonRun = useAtomValue(activeDungeonIdAtom) !== null;
  const isBossFight = useViewData('battle-demo')?.isBossFight === true;
  const setLastRating = useSetAtom(lastBattleRatingAtom);
  const setGameStarted = useSetAtom(isGameStartedAtom);
  const { goToBattleRewards, reset: resetRouter } = useRouterActions();
  const { syncBattleHp, fullyHealParty } = usePartyActions();
  const { loadSlot } = useSaveGameActions();

  // On victory, show the arcade rating first; the VICTORY card follows once dismissed.
  const [victoryPhase, setVictoryPhase] = useState<'rating' | 'summary'>('rating');
  // Snapshot the rating once, at the win moment — shared by the rating screen and the send-off line.
  const ratingRef = useRef<BattleRatingResult | null>(null);
  // handleContinue grants loot and navigates, so held-Enter auto-repeat must not run it twice.
  const hasContinuedRef = useRef(false);
  // Defeat fades to black, then the game over book asks where to go next.
  const [isEpilogueShown, setIsEpilogueShown] = useState(false);
  // The DEFEAT card shows up mid-fight with Continue over the board, so Continue and Enter are
  // ignored until this arms; tile clicks still landing as the party falls can't dismiss it unseen.
  const [isDefeatInputArmed, setIsDefeatInputArmed] = useState(false);

  // Battle-end ceremony: the outcome sting plays — game-over on defeat, fanfare on victory —
  // while the battle screen cuts its music. The effect only re-runs when the status value itself changes,
  // so a playing→won/lost transition fires it once per ending without any further arming logic.
  useEffect(() => {
    if (gameStatus !== 'won' && gameStatus !== 'lost') return;
    if (gameStatus === 'lost' && GAME_OVER_SOUND) soundService.playSound(GAME_OVER_SOUND, GAME_OVER_SOUND_VOLUME);
    if (gameStatus === 'won' && VICTORY_FANFARE_SOUND)
      soundService.playSound(VICTORY_FANFARE_SOUND, VICTORY_FANFARE_VOLUME);
  }, [gameStatus]);

  // A JS timer, not the fade-in's animationend, so reduced motion can't shrink the delay to 1ms.
  useEffect(() => {
    if (gameStatus !== 'lost') return;
    warmUpBookClips();
    const timeoutId = setTimeout(() => setIsDefeatInputArmed(true), DEFEAT_EPILOGUE_TIMING.cardInputDelayMs);
    return () => clearTimeout(timeoutId);
  }, [gameStatus]);

  // Enter/Space presses Continue on the VICTORY and DEFEAT cards (the rating phase binds its own
  // handler). Defeat waits for isDefeatInputArmed inside handleContinue.
  useWindowKeyDown((event) => {
    if (gameStatus === 'won' && victoryPhase !== 'summary') return;
    if (gameStatus !== 'won' && gameStatus !== 'lost') return;
    if (isEpilogueShown) return;
    if (!isConfirmKey(event.key)) return;
    event.preventDefault();
    // A key held since the fight must not ride auto-repeat through the arming delay.
    if (gameStatus === 'lost' && event.repeat) return;
    handleContinue();
  });

  // Only a decided fight gets a card; a walked-out training fight ('abandoned') has nothing to show.
  if (gameStatus !== 'won' && gameStatus !== 'lost') return null;

  const isVictory = gameStatus === 'won';

  if (isVictory && ratingRef.current === null) {
    const maxHpTotal = battleParty.reduce((sum, c) => sum + c.maxHp, 0);
    const currentHpTotal = battleParty.reduce((sum, c) => sum + c.currentHp, 0);
    ratingRef.current = computeBattleRating({
      elapsedMs: Date.now() - startedAt,
      score,
      maxCombo,
      hpKeptPct: computeHpKeptPct(startingHpTotal, currentHpTotal, maxHpTotal),
      itemsUsed,
      ultimateSkillsUsed,
      enemiesBroken,
    });
  }

  if (isVictory && victoryPhase === 'rating' && ratingRef.current) {
    return <BattleRatingScreen result={ratingRef.current} onContinue={() => setVictoryPhase('summary')} />;
  }

  const victoryFlavor =
    (ratingRef.current && VICTORY_FLAVOR_BY_STARS[ratingRef.current.stars]) ?? 'You live to fight another day!';

  function handleContinue() {
    if (!isVictory && !isDefeatInputArmed) return;
    if (hasContinuedRef.current) return;
    hasContinuedRef.current = true;
    const continueSound = isVictory ? VICTORY_CONTINUE_SOUND : DEFEAT_CONTINUE_SOUND;
    const continueVolume = isVictory ? VICTORY_CONTINUE_VOLUME : DEFEAT_CONTINUE_VOLUME;
    if (continueSound) soundService.playSound(continueSound, continueVolume);
    if (isVictory) {
      // Carry post-battle HP back to the persistent party before showing rewards.
      syncBattleHp(battleParty);
      // Publish the rating so a dungeon run can record this floor's stars on return
      // (computed once here — the elapsed-time clock keeps running through the reward screens).
      setLastRating(ratingRef.current);
      // The star rating grants a loot bonus on money + resources (not items/XP).
      const lootMultiplier = ratingRef.current?.lootMultiplier ?? 1;
      const { lootTable, expReward } = combineLootFromEnemies(enemies, lootMultiplier);
      goToBattleRewards({ lootTable, expReward, lootMultiplier });
    } else {
      setIsEpilogueShown(true);
    }
  }

  function finishDefeat() {
    // Defeat: auto-heal the party, reset combat + navigation, and return to the start menu.
    // Also tear down any active dungeon run so re-entry starts fresh at Floor 1
    // (harmless outside a dungeon — the atoms are already at their defaults).
    fullyHealParty();
    resetBattle();
    resetDungeonRun();
    resetRouter();
    setGameStarted(false);
  }

  return (
    <div className="gom-backdrop">
      {/* Ambient drifting sparkles across the backdrop, behind the card —
          gold for victory, red for defeat */}
      <SparkleLayer count={20} variant={isVictory ? 'gold' : 'red'} zIndex={0} />

      <div className={cn('gom-modal', isVictory ? 'gom-modal--victory' : 'gom-modal--defeat')}>
        <div className="gom-content">
          {/* Icon medallion */}
          <div className={cn('gom-icon', isVictory ? 'gom-icon--victory' : 'gom-icon--defeat')}>
            <FrostyRpgIcon name={isVictory ? 'chalice' : 'skull'} size={40} />
          </div>

          {/* Title — bitmap font */}
          <div className="gom-title-group">
            <div className="gom-title">
              {isVictory ? (
                <NarikWoodBitFont text="VICTORY" size={3} />
              ) : (
                <NarikRedwoodBitFont text="DEFEAT" size={3} />
              )}
            </div>
            <p className="gom-subtitle pixel-font">
              {isVictory ? 'You defeated the enemy!' : 'Your party was defeated!'}
            </p>
          </div>

          {/* Divider */}
          <IndigolayDivider variant={isVictory ? 'victory' : 'defeat'} />

          {/* Message */}
          <div className={cn('gom-message pixel-font', isVictory ? 'gom-message--victory' : 'gom-message--defeat')}>
            {isVictory ? (
              <>
                <p style={{ marginBottom: '0.5rem' }}>Congratulations!</p>
                <p>{victoryFlavor}</p>
              </>
            ) : (
              <>
                <p style={{ marginBottom: '0.5rem' }}>Game Over</p>
                <p>Better luck next time, hero!</p>
              </>
            )}
          </div>

          {/* Continue button */}
          <ToffecButton
            variant={isVictory ? 'cream' : 'tan'}
            onClick={handleContinue}
            className={cn('crt-top-highlight mt-5', isVictory ? 'gom-btn--victory' : 'gom-btn--defeat')}
          >
            Continue
          </ToffecButton>
        </div>
      </div>

      {isEpilogueShown && (
        // Loading doesn't reset the battle: that would set the lost fight playing again while it's
        // still mounted. The load replaces everything else, and the next battle re-arms itself.
        <DefeatEpilogue
          setting={isBossFight ? 'boss' : isInDungeonRun ? 'dungeon' : 'map'}
          onLoadSlot={(slotId) => {
            // The save is gone: leave for the title screen rather than stay on black.
            // Silent: the book already riffled its pages for this load on screen.
            if (!loadSlot(slotId, { silent: true })) finishDefeat();
          }}
          onMainMenu={finishDefeat}
        />
      )}
    </div>
  );
}
