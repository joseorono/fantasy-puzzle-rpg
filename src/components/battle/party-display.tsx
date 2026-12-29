import { useAtomValue, useSetAtom } from 'jotai';
import {
  partyMemberIdsAtom,
  partyMemberAtom,
  partyHealthPercentageAtom,
  guardPercentageAtom,
  lastMatchedTypeAtom,
  lastDamageAtom,
  activateSkillAtom,
} from '~/stores/battle-atoms';
import type { CharacterSpriteProps } from '~/types/components';
import { cn } from '~/lib/utils';
import { useState, useEffect, useRef } from 'react';
import { DamageDisplay } from '~/components/ui-custom/damage-display';
import { CHARACTER_BATTLE_COLORS } from '~/constants/party';
import { StellaBattlerSprite } from '~/components/battle/stella-battler-sprite';
import { useBattlerMotion } from '~/hooks/use-battler-motion';
import {
  HP_THRESHOLD_BG,
  HP_THRESHOLD_BAR_VARIANT,
  ORB_TYPE_BAR_VARIANT,
  PARTY_STATS_ICON_MIN_OPACITY,
  PARTY_STATS_ICON_DIM_FILTER,
} from '~/constants/ui';
import { IndigolayBar } from '~/components/ui-custom/indigolay-bar';
import { PARTY_BAR_SEGMENTS } from '~/constants/battle';
import { getHpThreshold } from '~/lib/rpg-calculations';
import { getSelectedSkill, resolveCharacterCooldown } from '~/lib/skill-system';
import { SkillIcon } from '~/components/skill-sprite-icons/skill-icon';
import { triggerHitstop } from '~/lib/animation-strategies';
import { isReducedMotion } from '~/lib/reduced-motion';
import { BattleHpBar } from '~/components/battle/battle-hp-bar';
import { soundService } from '~/services/sound-service';
import { playClassDeathVoice, playClassSkillSound } from '~/services/combat-audio';
import {
  GUARD_BLOCK_CLIP,
  GUARD_BLOCK_FULL_VOLUME,
  GUARD_BLOCK_PARTIAL_VOLUME,
  GUARD_BLOCK_SOUND,
} from '~/constants/audio';
import NumberFlow from '@number-flow/react';
import { SNAPPY_SPIN_TIMING, SNAPPY_TRANSFORM_TIMING, SNAPPY_OPACITY_TIMING } from '~/constants/number-flow';

/** Matches the smallest generated sheet, so the pixel art renders 1:1 instead of downscaled. */
const READY_SKILL_ICON_SIZE = 32;

function getPartyStatsIconOpacity(fillPercentage: number) {
  const normalizedPercentage = Math.max(0, Math.min(100, fillPercentage));

  return PARTY_STATS_ICON_MIN_OPACITY + ((1 - PARTY_STATS_ICON_MIN_OPACITY) * normalizedPercentage) / 100;
}

function CharacterSprite({ character, onActivateSkill }: CharacterSpriteProps) {
  const colors = CHARACTER_BATTLE_COLORS[character.class];
  const lastDamage = useAtomValue(lastDamageAtom);
  const maxCooldownSeconds = resolveCharacterCooldown(character);
  const cooldownPercentage = ((maxCooldownSeconds - character.skillCooldown) / maxCooldownSeconds) * 100;
  const isSkillReady = character.skillCooldown <= 0;
  const isDead = character.currentHp <= 0;
  const skill = getSelectedSkill(character);
  const [showDamage, setShowDamage] = useState(false);
  const [damageAmount, setDamageAmount] = useState(0);
  const [isActivating, setIsActivating] = useState(false);
  const battlerMotion = useBattlerMotion(character, isActivating);

  function handleClick() {
    if (isDead || !isSkillReady || !onActivateSkill) return;
    onActivateSkill(character.id);
    playClassSkillSound(character.class, skill.id);
    setIsActivating(true);
    setTimeout(() => setIsActivating(false), 600);
    // Freeze-frame on damaging casts (heals get their feedback over the party instead).
    if (skill.target === 'enemy' || skill.target === 'allEnemy') {
      triggerHitstop();
    }
  }

  // Show damage animation when this character is hit
  useEffect(() => {
    if (
      lastDamage &&
      lastDamage.target === 'party' &&
      lastDamage.characterId === character.id &&
      lastDamage.amount > 0
    ) {
      setDamageAmount(lastDamage.amount);
      setShowDamage(true);
      const timer = setTimeout(() => setShowDamage(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [lastDamage, character.id]);

  // Death voice: cries when this hero's HP reaches zero. A mount that starts dead (a battle
  // reset revives everyone first, so this never happens in practice) stays silent; a hero
  // revived mid-fight re-arms the watcher, so a second death cries again.
  const prevHpRef = useRef(character.currentHp);
  useEffect(() => {
    const wasAlive = prevHpRef.current > 0;
    prevHpRef.current = character.currentHp;
    if (wasAlive && character.currentHp <= 0) {
      playClassDeathVoice(character.class);
    }
  }, [character.currentHp, character.class]);

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Character sprite */}
      <div className="group relative">
        {/* Soft rim glow when skill is ready */}
        {isSkillReady && !isDead && (
          <div className={cn('absolute inset-0 rounded-lg opacity-40 blur-lg', colors.glow)} />
        )}

        {/* Character container */}
        <div
          onClick={handleClick}
          className={cn(
            'party-battler-box relative h-21 w-18 rounded-lg border-2 transition-all duration-300 sm:h-26 sm:w-21 sm:border-3 md:h-29 md:w-24',
            isDead ? 'border-gray-500 bg-gray-600 opacity-50 grayscale' : colors.bg,
            !isDead && colors.border,
            !isDead && isSkillReady && 'party-battler-box--ready cursor-pointer hover:scale-110',
            !isDead && !isSkillReady && 'cursor-default',
            isActivating && 'skill-activate',
          )}
        >
          {/* Battler sprite, clipped to the box; feet planted on its bottom edge */}
          <div className="party-battler-clip">
            <StellaBattlerSprite
              characterClass={character.class}
              motion={battlerMotion.motion}
              mode={battlerMotion.mode}
              cycleMs={battlerMotion.cycleMs}
              playId={battlerMotion.playId}
            />
          </div>

          {/* Ready Skill Badge seated on top-right corner of the character frame */}
          {!isDead && isSkillReady && (
            <div className="pointer-events-none absolute -top-3 -right-3 z-20 flex items-center justify-center">
              <div className="relative flex items-center justify-center overflow-hidden rounded border-2 border-[#d4a574] p-0 shadow-md">
                <SkillIcon
                  characterClass={character.class}
                  position={skill.icon}
                  size={READY_SKILL_ICON_SIZE}
                  sheetSize={32}
                />
              </div>
            </div>
          )}
        </div>

        {/* Damage number animation with 8bitcn styling */}
        {showDamage && (
          <div className="damage-number motion-hold pointer-events-none absolute -top-8 left-1/2 z-30 -translate-x-1/2 sm:-top-10">
            <DamageDisplay amount={damageAmount} type="damage" className="text-base sm:text-lg" />
          </div>
        )}
      </div>

      {/* Individual HP bar */}
      <BattleHpBar
        currentHp={character.currentHp}
        maxHp={character.maxHp}
        thresholdColors={HP_THRESHOLD_BG}
        className="mb-0.5 max-w-[70px] sm:max-w-[80px]"
      />

      {/* Character name */}
      <div
        className={cn(
          'pixel-font flex h-3.5 items-center justify-center text-[8px] font-bold uppercase sm:text-[10px]',
          isDead ? 'text-gray-500 line-through' : colors.text,
        )}
      >
        <span className="truncate">{character.name}</span>
        {isDead && <span className="ml-0.5 text-red-500">✝</span>}
      </div>

      {/* Skill cooldown bar */}
      <div className="w-full max-w-[75px] sm:max-w-[85px]">
        <div className="pixel-font mb-0.5 flex h-4 items-center justify-center overflow-hidden text-center">
          {isSkillReady ? (
            <span
              className={cn(
                'pixel-font max-w-[75px] truncate text-[9px] font-extrabold tracking-wider uppercase drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.95)] sm:max-w-[85px] sm:text-[10px]',
                colors.text,
              )}
            >
              {skill.name}
            </span>
          ) : (
            <span className="pixel-font text-[9px] font-medium tracking-wider text-[#b0a8a0] drop-shadow-[0_1px_1px_rgba(0,0,0,0.95)] sm:text-[10px]">
              CD: <span className="font-bold text-[#f2d2af]">{Math.ceil(character.skillCooldown)}s</span>
            </span>
          )}
        </div>
        <div className="relative h-2 rounded-sm border border-[#5c3e23] bg-[#120a05] sm:h-2.5">
          <div
            className={cn(
              'h-full transition-all duration-300 ease-linear',
              colors.cooldown,
              isSkillReady && 'animate-pulse',
            )}
            style={{ width: `${cooldownPercentage}%` }}
          >
            {/* Shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </div>
          {/* Pixel border effect */}
          <div
            className="pointer-events-none absolute inset-0 rounded-sm"
            style={{
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.6)',
            }}
          />
        </div>
      </div>
    </div>
  );
}

interface PartyMemberSlotProps {
  characterId: string;
  onActivateSkill: (characterId: string) => void;
}

// Subscribes to one hero, so a cooldown tick re-renders only the sprites whose hero moved and not
// the party panel (HP/Guard bars, counters) around them.
function PartyMemberSlot({ characterId, onActivateSkill }: PartyMemberSlotProps) {
  const character = useAtomValue(partyMemberAtom(characterId));
  if (!character) return null;
  return <CharacterSprite character={character} onActivateSkill={onActivateSkill} />;
}

export function PartyDisplay() {
  const partyMemberIds = useAtomValue(partyMemberIdsAtom);
  const partyHealthPercentage = useAtomValue(partyHealthPercentageAtom);
  const guardPercentage = useAtomValue(guardPercentageAtom);
  const lastMatchedType = useAtomValue(lastMatchedTypeAtom);
  const lastDamage = useAtomValue(lastDamageAtom);
  const activateSkill = useSetAtom(activateSkillAtom);
  const [showPulse, setShowPulse] = useState(false);
  const isPartyHealthEmpty = partyHealthPercentage <= 0;
  const isGuardEmpty = guardPercentage <= 0;
  const partyHealthIconOpacity = getPartyStatsIconOpacity(partyHealthPercentage);
  const guardIconOpacity = getPartyStatsIconOpacity(guardPercentage);

  // Guard feedback: shimmer while charging, shatter + popup when a hit is mitigated.
  const [guardCharging, setGuardCharging] = useState(false);
  const [guardBlock, setGuardBlock] = useState<{ full: boolean; key: number } | null>(null);
  const prevGuardRef = useRef(0);
  const guardBlockKeyRef = useRef(0);
  const isGuardFull = guardPercentage >= 99.5;

  // Trigger pulse animation when type changes. Skipped under reduced motion: without the crossfade
  // the colour swap is a hard blink on every match.
  useEffect(() => {
    if (lastMatchedType && !isReducedMotion()) {
      setShowPulse(true);
      const timer = setTimeout(() => setShowPulse(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [lastMatchedType]);

  // Shimmer the Guard bar whenever it gains charge.
  useEffect(() => {
    if (guardPercentage > prevGuardRef.current + 0.01) {
      setGuardCharging(true);
      const timer = setTimeout(() => setGuardCharging(false), 450);
      prevGuardRef.current = guardPercentage;
      return () => clearTimeout(timer);
    }
    prevGuardRef.current = guardPercentage;
  }, [guardPercentage]);

  // Shatter + "BLOCK!" popup (and a metallic clang) when an incoming hit was mitigated by Guard.
  useEffect(() => {
    if (lastDamage && lastDamage.target === 'party' && lastDamage.wasGuarded) {
      guardBlockKeyRef.current += 1;
      setGuardBlock({ full: !!lastDamage.blocked, key: guardBlockKeyRef.current });
      if (GUARD_BLOCK_SOUND) {
        const volume = lastDamage.blocked ? GUARD_BLOCK_FULL_VOLUME : GUARD_BLOCK_PARTIAL_VOLUME;
        soundService.playSound(GUARD_BLOCK_SOUND, volume, 0, 0, 1, GUARD_BLOCK_CLIP);
      }
      const timer = setTimeout(() => setGuardBlock(null), 800);
      return () => clearTimeout(timer);
    }
  }, [lastDamage]);

  // The HP bar rests on its health threshold — the same mapping the pause-menu party
  // cards use — and flashes the matched orb's colour for the pulse's lifetime.
  // `showPulse` is what bounds that flash: `lastMatchedType` is only ever set on a
  // match and never cleared, so keying off it alone pinned the tint for the whole
  // battle and left the threshold branch unreachable.
  // Gray is excluded so a gray match doesn't wash the bar out mid-fight.
  const getHealthBarVariant = () => {
    if (showPulse && lastMatchedType && lastMatchedType !== 'gray') {
      return ORB_TYPE_BAR_VARIANT[lastMatchedType];
    }
    return HP_THRESHOLD_BAR_VARIANT[getHpThreshold(partyHealthPercentage)];
  };

  return (
    <div
      id="party-display-root"
      className="relative flex h-full flex-col items-center justify-center gap-3 p-2 sm:gap-4 sm:p-3 md:gap-5 md:p-4"
    >
      {/* Party members grid */}
      <div id="party-members-grid" className="relative flex items-center justify-center">
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2 md:gap-3 xl:gap-5 2xl:gap-8">
          {partyMemberIds.split(',').map((characterId) => (
            <PartyMemberSlot key={characterId} characterId={characterId} onActivateSkill={activateSkill} />
          ))}
        </div>
      </div>

      {/* Party Info — HEROES label to the left of the stacked HP + Guard bars (compact) */}
      <div
        id="party-stats-panel"
        className="relative z-10 mb-2 flex w-full max-w-sm items-center gap-2 px-2 xl:translate-y-[-5px] 2xl:translate-y-[0]"
      >
        {/* HEROES label, left of the bars to reclaim vertical space */}
        <h2 className="pixel-font shrink-0 text-[9px] leading-tight font-bold tracking-wider text-white uppercase sm:text-[11px]">
          HEROES
        </h2>

        {/* Stacked HP + Guard bars */}
        <div id="party-bars" className="flex min-w-0 flex-1 flex-col gap-1">
          {/* Party Health Bar */}
          <div id="party-hp-row" className="flex items-center gap-1.5">
            <span
              className="flex w-5 shrink-0 justify-center"
              style={{
                opacity: partyHealthIconOpacity,
                filter: isPartyHealthEmpty === true ? PARTY_STATS_ICON_DIM_FILTER : undefined,
              }}
            >
              <img src="/assets/icons/indigolay/icon-hp.png" alt="HP" className="h-5 w-5" />
            </span>
            <IndigolayBar
              id="party-hp-bar"
              className={cn('min-w-0 flex-1', showPulse && 'brightness-125')}
              variant={getHealthBarVariant()}
              size="sm"
              percentage={partyHealthPercentage}
              segments={PARTY_BAR_SEGMENTS}
            >
              <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </IndigolayBar>
            <span
              id="party-hp-percent"
              className="pixel-font inline-flex w-[3.25rem] shrink-0 items-center justify-end text-[9px] font-bold whitespace-nowrap text-white sm:text-[11px]"
            >
              <NumberFlow
                value={Math.round(partyHealthPercentage)}
                spinTiming={SNAPPY_SPIN_TIMING}
                transformTiming={SNAPPY_TRANSFORM_TIMING}
                opacityTiming={SNAPPY_OPACITY_TIMING}
              />
              %
            </span>
          </div>

          {/* Party Guard Bar */}
          <div id="party-guard-row" className="flex items-center gap-1.5">
            <span
              className="flex w-5 shrink-0 justify-center"
              style={{
                opacity: guardIconOpacity,
                filter: isGuardEmpty === true ? PARTY_STATS_ICON_DIM_FILTER : undefined,
              }}
            >
              <img
                src="/assets/icons/indigolay/icon-sys-defense.png"
                alt="Guard"
                className={cn(
                  'h-5 w-5',
                  !isGuardEmpty && guardCharging && 'guard-icon-charging',
                  !isGuardEmpty && isGuardFull && 'guard-icon-full',
                )}
              />
            </span>
            <IndigolayBar
              id="party-guard-bar"
              className={cn('min-w-0 flex-1', isGuardFull && 'guard-bar-full')}
              variant="slate"
              size="sm"
              percentage={guardPercentage}
              segments={PARTY_BAR_SEGMENTS}
              overlay={
                guardBlock && (
                  <div
                    key={guardBlock.key}
                    className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
                  >
                    <div
                      className={cn('guard-shatter absolute inset-0', guardBlock.full ? 'bg-white/70' : 'bg-white/30')}
                    />
                    <span
                      className={cn(
                        'guard-block-popup pixel-font relative font-bold text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.85)]',
                        guardBlock.full ? 'text-[11px] sm:text-sm' : 'text-[8px] sm:text-[10px]',
                      )}
                    >
                      {guardBlock.full ? 'BLOCK!' : 'GUARD'}
                    </span>
                  </div>
                )
              }
            >
              <div
                className={cn(
                  'absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent',
                  guardCharging ? 'guard-shimmer' : 'opacity-0',
                )}
              />
            </IndigolayBar>
            <span
              id="party-guard-percent"
              className="pixel-font inline-flex w-[3.25rem] shrink-0 items-center justify-end text-[9px] font-bold whitespace-nowrap text-white sm:text-[11px]"
            >
              <NumberFlow
                value={Math.round(guardPercentage)}
                spinTiming={SNAPPY_SPIN_TIMING}
                transformTiming={SNAPPY_TRANSFORM_TIMING}
                opacityTiming={SNAPPY_OPACITY_TIMING}
              />
              %
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
