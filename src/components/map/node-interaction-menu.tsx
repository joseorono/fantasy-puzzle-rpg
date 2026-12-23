import { useEffect, useRef, useState, type ComponentProps } from 'react';
import type { InteractiveMapNode } from '~/types/map-node';
import type { MapNodeType } from '~/stores/slices/map-progress.types';
import type { Position } from '~/types/geometry';
import { FrostyRpgIcon, type FrostyRpgIconName } from '~/components/sprite-icons/frost-icons';
import { ToffecButton } from '~/components/ui-custom/toffec-button';
import { KeyHintPill } from '~/components/ui-custom/key-hint-pill';
import { ToffecBeigeCornersWrapper } from '~/components/cursor/toffec-beige-corners-wrapper';
import { Tooltip, TooltipTrigger, TooltipContent } from '~/components/ui-custom/tooltip';
import { useWindowKeyDown } from '~/hooks/use-window-keydown';
import { nextSelectableIndex } from '~/lib/keyboard-selection';
import { cn } from '~/lib/utils';
import { MAP_EXIT_NODE_TYPES, MAP_NODE_TYPE_LABELS, NODE_MENU_CLOSE_MS } from '~/constants/map';
import { soundService } from '~/services/sound-service';
import { CONTEXT_MENU_SOUND, CONTEXT_MENU_VOLUME, SoundNames } from '~/constants/audio';
import { getCycleStep, isConfirmKey } from '~/constants/keyboard';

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
  /** False while anything else on the map owns the keyboard. */
  isKeyboardEnabled?: boolean;
  /**
   * The menu came back with the map (after a battle, say) rather than being walked into. Nothing
   * starts selected, so an Enter meant for the previous screen can't start the fight again.
   */
  isReopened?: boolean;
}

interface NodeAction {
  id: string;
  label: string;
  icon: FrostyRpgIconName;
  variant: ComponentProps<typeof ToffecButton>['variant'];
  disabled?: boolean;
  tooltip?: string;
  run: () => void;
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
 *
 * Keyboard: Enter/Space runs the selected action, Q/E change it. The arrows and WASD stay with
 * the character, since walking off the node is how the menu is dismissed.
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
  isKeyboardEnabled = false,
  isReopened = false,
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

  const handleAction = (actionFn: () => void) => {
    if (isClosingInternal) return;
    if (CONTEXT_MENU_SOUND) soundService.playSound(CONTEXT_MENU_SOUND, CONTEXT_MENU_VOLUME, 0.1, 0.05);
    setIsClosingInternal(true);
    onActionPendingChange?.(true);
    actionTimerRef.current = setTimeout(() => {
      actionTimerRef.current = null;
      actionFn();
      onActionPendingChange?.(false);
      // Talk leaves the menu mounted: bring it back, with nothing selected so an Enter meant
      // for the dialogue can't replay it.
      setIsClosingInternal(false);
      setSelectedId(null);
    }, NODE_MENU_CLOSE_MS);
  };

  // The buttons and the keyboard share this list, so a key can't run what its button has disabled.
  const actions: NodeAction[] = [];
  if (onFight && (node.type === 'Battle' || node.type === 'Boss')) {
    actions.push({ id: 'fight', label: 'Fight', icon: 'steelSword', variant: 'orange', run: onFight });
  }
  if (onEnter && (node.type === 'Town' || node.type === 'Dungeon')) {
    actions.push({ id: 'enter', label: 'Enter', icon: 'elixir', variant: 'cream', run: onEnter });
  }
  if (onRandomize && node.type === 'Dungeon') {
    // The remix is a post-clear replay mode — it only unlocks once the dungeon has been beaten.
    actions.push({
      id: 'randomize',
      label: 'Randomize',
      icon: 'skull',
      variant: 'indigolay-red',
      disabled: !isCompleted,
      tooltip: isCompleted
        ? 'A remixed run — shuffled floors and enemies with bonus loot, and no story. The boss still waits at the end.'
        : 'Clear this dungeon first to unlock its remix — shuffled floors and enemies with bonus loot, and no story.',
      run: onRandomize,
    });
  }
  if (onOpenChest && node.type === 'Treasure' && !isCompleted) {
    actions.push({ id: 'open', label: 'Open', icon: 'sealedScroll', variant: 'tan', run: onOpenChest });
  }
  if (onTravel && MAP_EXIT_NODE_TYPES.includes(node.type)) {
    actions.push({ id: 'travel', label: 'Travel', icon: 'copperKey', variant: 'cream', run: onTravel });
  }
  if (onEnter && node.type === 'Mystery') {
    actions.push({ id: 'interact', label: 'Interact', icon: 'pouch', variant: 'indigolay-red', run: onEnter });
  }
  if (onViewDialogue && node.dialogueScene) {
    actions.push({ id: 'talk', label: 'Talk', icon: 'openBook', variant: 'tan', run: onViewDialogue });
  }
  const enabledActions = actions.filter((action) => !action.disabled);

  const [selectedId, setSelectedId] = useState<string | null>(isReopened ? null : (enabledActions[0]?.id ?? null));

  function moveSelection(step: 1 | -1) {
    const selectedIndex = actions.findIndex((action) => action.id === selectedId);
    const fromIndex = selectedIndex === -1 && step === -1 ? actions.length : selectedIndex;
    const nextIndex = nextSelectableIndex(actions, fromIndex, step);
    if (nextIndex === -1 || nextIndex === selectedIndex) return;
    soundService.playSound(SoundNames.clickChangeTab, 0.35, 0.1, 0.05);
    setSelectedId(actions[nextIndex].id);
  }

  useWindowKeyDown((event) => {
    const step = getCycleStep(event.key);
    if (step === null && !isConfirmKey(event.key)) return;
    // Claimed even when nothing runs, so a click-focused button can't fire a second time.
    event.preventDefault();
    if (event.repeat || isClosing) return;

    if (step !== null) {
      moveSelection(step);
      return;
    }
    const selectedAction = enabledActions.find((action) => action.id === selectedId);
    if (selectedAction) handleAction(selectedAction.run);
    else moveSelection(1);
  }, isKeyboardEnabled);

  function renderActionButton({ label, icon, variant, disabled, run }: NodeAction) {
    return (
      <ToffecButton
        variant={variant}
        size="sm"
        className="nim-btn disabled:pointer-events-none"
        onClick={() => handleAction(run)}
        disabled={disabled}
      >
        <FrostyRpgIcon name={icon} size={16} />
        {label}
      </ToffecButton>
    );
  }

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
        {actions.map((action) => (
          <ToffecBeigeCornersWrapper
            key={action.id}
            className={cn('nim-action', action.disabled && 'nim-action--disabled')}
            forceDisplay={action.id === selectedId}
          >
            {action.tooltip ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  {/* span wrapper: ToffecButton doesn't forward a ref for Radix to anchor to. The
                      disabled button drops pointer events so hover still reaches this span —
                      browsers don't dispatch pointer events on disabled controls. */}
                  <span className={cn('nim-btn-tooltip', action.disabled && 'cursor-not-allowed')}>
                    {renderActionButton(action)}
                  </span>
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-[240px]">
                  {action.tooltip}
                </TooltipContent>
              </Tooltip>
            ) : (
              renderActionButton(action)
            )}
          </ToffecBeigeCornersWrapper>
        ))}
      </div>

      {enabledActions.length > 0 && (
        <KeyHintPill
          size="sm"
          className="nim-key-hint"
          items={[
            ...(enabledActions.length > 1 ? [{ keys: ['Q', 'E'], label: 'choose' }] : []),
            { keys: ['Enter'], label: 'select' },
          ]}
        />
      )}
    </div>
  );
}
