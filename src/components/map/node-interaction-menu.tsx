import { useEffect, useRef, useState } from 'react';
import type { InteractiveMapNode } from '~/types/map-node';
import type { MapNodeType } from '~/stores/slices/map-progress.types';
import type { Position } from '~/types/geometry';
import { FrostyRpgIcon, type FrostyRpgIconName } from '~/components/sprite-icons/frost-icons';
import { ToffecButton } from '~/components/ui-custom/toffec-button';
import { Tooltip, TooltipTrigger, TooltipContent } from '~/components/ui-custom/tooltip';
import { cn } from '~/lib/utils';
import { MAP_EXIT_NODE_TYPES, MAP_NODE_TYPE_LABELS, NODE_MENU_CLOSE_MS } from '~/constants/map';
import { soundService } from '~/services/sound-service';
import { CONTEXT_MENU_SOUND, CONTEXT_MENU_VOLUME } from '~/constants/audio';

interface NodeInteractionMenuProps {
  node: InteractiveMapNode;
  isCompleted: boolean;
  onFight?: () => void;
  onEnter?: () => void;
  onRandomize?: () => void;
  onOpenChest?: () => void;
  onTravel?: () => void;
  onViewDialogue?: () => void;
  /** True from the click on an action until it runs, or is cancelled by the menu unmounting. */
  onActionPendingChange?: (isPending: boolean) => void;
  characterPosition: Position;
  isClosing?: boolean;
}

const NODE_ICONS: Record<MapNodeType, FrostyRpgIconName> = {
  Battle: 'steelSword',
  Boss: 'redBook',
  Town: 'elixir',
  Dungeon: 'skull',
  Treasure: 'parchment',
  Mystery: 'pouch',
  NextMap: 'copperKey',
  PreviousMap: 'copperKey',
};

/**
 * Floating menu for interacting with map nodes
 */
export function NodeInteractionMenu({
  node,
  isCompleted,
  onFight,
  onEnter,
  onRandomize,
  onOpenChest,
  onTravel,
  onViewDialogue,
  onActionPendingChange,
  characterPosition,
  isClosing: externalIsClosing = false,
}: NodeInteractionMenuProps) {
  const [isClosingInternal, setIsClosingInternal] = useState(false);
  const isClosing = externalIsClosing || isClosingInternal;
  const actionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // A FOE's contact unmounts the menu: the action must not fire under the battle transition.
  useEffect(() => {
    return () => {
      if (actionTimerRef.current === null) return;
      clearTimeout(actionTimerRef.current);
      actionTimerRef.current = null;
      onActionPendingChange?.(false);
    };
  }, [onActionPendingChange]);

  const handleAction = (actionFn?: () => void) => {
    if (!actionFn || isClosingInternal) return;
    if (CONTEXT_MENU_SOUND) soundService.playSound(CONTEXT_MENU_SOUND, CONTEXT_MENU_VOLUME, 0.1, 0.05);
    setIsClosingInternal(true);
    onActionPendingChange?.(true);
    actionTimerRef.current = setTimeout(() => {
      actionTimerRef.current = null;
      actionFn();
      onActionPendingChange?.(false);
    }, NODE_MENU_CLOSE_MS);
  };

  const canFight = node.type === 'Battle' || node.type === 'Boss';
  const canEnter = node.type === 'Town' || node.type === 'Dungeon';
  const canOpenChest = node.type === 'Treasure' && !isCompleted;
  const canInteract = node.type === 'Mystery';
  // The remix is a post-clear replay mode — it only unlocks once the dungeon has been beaten.
  const canRandomize = node.type === 'Dungeon' && isCompleted;
  const canTravel = MAP_EXIT_NODE_TYPES.includes(node.type);

  // Position tooltip to the right of character, or left if too close to edge
  const tooltipWidth = 280;
  const offset = 50;
  const tooltipLeft = characterPosition.x + offset;
  const shouldFlipLeft = tooltipLeft + tooltipWidth > window.innerWidth - 20;
  const finalLeft = shouldFlipLeft ? characterPosition.x - tooltipWidth - offset : tooltipLeft;
  const finalTop = Math.max(20, Math.min(characterPosition.y - 80, window.innerHeight - 350));

  return (
    <div
      className={`nim fixed z-50 ${isClosing ? 'nim--leaving' : ''}`}
      style={{
        left: `${finalLeft}px`,
        top: `${finalTop}px`,
        width: `${tooltipWidth}px`,
      }}
    >
      {/* Arrow pointer */}
      <div
        className={`nim-arrow ${shouldFlipLeft ? 'nim-arrow--right' : 'nim-arrow--left'}`}
        style={{
          [shouldFlipLeft ? 'right' : 'left']: '-16px',
          top: '80px',
        }}
      />

      {/* Node header */}
      <div className="nim-header">
        <div className="nim-icon-wrapper">
          <FrostyRpgIcon name={NODE_ICONS[node.type]} size={28} />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="nim-title pixel-font">{node.name}</h2>
          <p className="nim-type pixel-font">{MAP_NODE_TYPE_LABELS[node.type]}</p>
        </div>
      </div>

      {/* Completion status */}
      <div className="nim-status">
        <span className="nim-status-label pixel-font">Completed:</span>
        <span
          className={`nim-status-value pixel-font ${isCompleted ? 'nim-status-value--true' : 'nim-status-value--false'}`}
        >
          {isCompleted ? 'Yes' : 'No'}
        </span>
      </div>

      {/* Description */}
      {node.description && (
        <div className="nim-description">
          <p>{node.description}</p>
        </div>
      )}

      {/* Action buttons */}
      <div className="nim-actions">
        {canFight && onFight && (
          <ToffecButton variant="orange" size="sm" className="nim-btn" onClick={() => handleAction(onFight)}>
            <FrostyRpgIcon name="steelSword" size={16} />
            Fight
          </ToffecButton>
        )}

        {canEnter && onEnter && (
          <ToffecButton variant="cream" size="sm" className="nim-btn" onClick={() => handleAction(onEnter)}>
            <FrostyRpgIcon name="elixir" size={16} />
            Enter
          </ToffecButton>
        )}

        {node.type === 'Dungeon' && onRandomize && (
          <Tooltip>
            <TooltipTrigger asChild>
              {/* span wrapper: ToffecButton doesn't forward a ref for Radix to anchor to. The
                  disabled button drops pointer events so hover still reaches this span —
                  browsers don't dispatch pointer events on disabled controls. */}
              <span className={cn('nim-btn-tooltip', !canRandomize && 'cursor-not-allowed')}>
                <ToffecButton
                  variant="indigolay-red"
                  size="sm"
                  className="nim-btn disabled:pointer-events-none"
                  onClick={() => handleAction(onRandomize)}
                  disabled={!canRandomize}
                >
                  <FrostyRpgIcon name="skull" size={16} />
                  Randomize
                </ToffecButton>
              </span>
            </TooltipTrigger>
            <TooltipContent side="top" className="max-w-[240px]">
              {canRandomize
                ? 'A remixed run — shuffled floors and enemies with bonus loot, and no story. The boss still waits at the end.'
                : 'Clear this dungeon first to unlock its remix — shuffled floors and enemies with bonus loot, and no story.'}
            </TooltipContent>
          </Tooltip>
        )}

        {canOpenChest && onOpenChest && (
          <ToffecButton variant="tan" size="sm" className="nim-btn" onClick={() => handleAction(onOpenChest)}>
            <FrostyRpgIcon name="sealedScroll" size={16} />
            Open
          </ToffecButton>
        )}

        {canTravel && onTravel && (
          <ToffecButton variant="cream" size="sm" className="nim-btn" onClick={() => handleAction(onTravel)}>
            <FrostyRpgIcon name="copperKey" size={16} />
            Travel
          </ToffecButton>
        )}

        {canInteract && onEnter && (
          <ToffecButton variant="indigolay-red" size="sm" className="nim-btn" onClick={() => handleAction(onEnter)}>
            <FrostyRpgIcon name="pouch" size={16} />
            Interact
          </ToffecButton>
        )}

        {node.dialogueScene && onViewDialogue && (
          <ToffecButton variant="tan" size="sm" className="nim-btn" onClick={() => handleAction(onViewDialogue)}>
            <FrostyRpgIcon name="openBook" size={16} />
            Talk
          </ToffecButton>
        )}
      </div>
    </div>
  );
}
