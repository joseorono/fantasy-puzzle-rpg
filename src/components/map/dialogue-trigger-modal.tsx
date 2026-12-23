import { useState } from 'react';
import { FrostyRpgIcon } from '~/components/sprite-icons/frost-icons';
import { ToffecButton } from '~/components/ui-custom/toffec-button';
import { KeyHintPill } from '~/components/ui-custom/key-hint-pill';
import { ToffecBeigeCornersWrapper } from '~/components/cursor/toffec-beige-corners-wrapper';
import { useKeyboardSelection } from '~/hooks/use-keyboard-selection';
import { useWindowKeyDown } from '~/hooks/use-window-keydown';
import { getNavDirection, isCancelKey, isConfirmKey } from '~/constants/keyboard';
import { SoundNames } from '~/constants/audio';
import { soundService } from '~/services/sound-service';

interface DialogueTriggerModalProps {
  isOpen: boolean;
  /** False while another surface, such as the pause menu, covers the prompt. */
  isKeyboardEnabled: boolean;
  onAccept: () => void;
  onDecline: () => void;
}

/**
 * Pixel-art styled confirmation modal shown when the player steps onto a
 * dialogue trigger tile. Reuses the NodeInteractionMenu visual language.
 *
 * Keyboard: left/right pick an answer, Enter/Space confirms it, Escape/Backspace declines.
 */
export function DialogueTriggerModal({ isOpen, isKeyboardEnabled, onAccept, onDecline }: DialogueTriggerModalProps) {
  const [isClosing, setIsClosing] = useState(false);

  const selection = useKeyboardSelection([[{ id: 'accept' }, { id: 'decline' }]], {
    onMove: () => soundService.playSound(SoundNames.clickChangeTab, 0.35, 0.1, 0.05),
  });

  const handleClose = (callback: () => void) => {
    if (isClosing) return;
    setIsClosing(true);
    selection.clear();
    setTimeout(() => {
      setIsClosing(false);
      callback();
    }, 180);
  };

  // Claimed in the capture phase, so Escape declines instead of opening the pause menu.
  useWindowKeyDown(
    (event) => {
      const direction = getNavDirection(event.key);
      if (!direction && !isConfirmKey(event.key) && !isCancelKey(event.key)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      // The key that walked the player here is often still held.
      if (event.repeat || isClosing) return;

      if (direction === 'left' || direction === 'right') selection.move(direction);
      else if (isCancelKey(event.key)) handleClose(onDecline);
      else if (isConfirmKey(event.key) && selection.isSelected('accept')) handleClose(onAccept);
      else if (isConfirmKey(event.key) && selection.isSelected('decline')) handleClose(onDecline);
    },
    isOpen && isKeyboardEnabled,
    { capture: true },
  );

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-[2px] transition-opacity duration-200 ${
        isClosing ? 'opacity-0' : 'animate-fade-in opacity-100'
      }`}
      onClick={() => handleClose(onDecline)}
    >
      <div className={`nim w-[320px] ${isClosing ? 'nim--leaving' : ''}`} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="nim-header">
          <div className="nim-icon-wrapper">
            <FrostyRpgIcon name="openBook" size={28} />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="nim-title pixel-font">Event Discovered!</h2>
            <p className="nim-type pixel-font">Dialogue</p>
          </div>
        </div>

        {/* Description */}
        <div className="nim-description">
          <p>You've discovered something interesting. Would you like to investigate?</p>
        </div>

        {/* Actions */}
        <div className="nim-actions">
          <ToffecBeigeCornersWrapper className="nim-action" forceDisplay={selection.isSelected('accept')}>
            <ToffecButton variant="cream" size="sm" className="nim-btn" onClick={() => handleClose(onAccept)}>
              <FrostyRpgIcon name="openBook" size={16} />
              Yes
            </ToffecButton>
          </ToffecBeigeCornersWrapper>
          <ToffecBeigeCornersWrapper className="nim-action" forceDisplay={selection.isSelected('decline')}>
            <ToffecButton variant="orange" size="sm" className="nim-btn" onClick={() => handleClose(onDecline)}>
              No
            </ToffecButton>
          </ToffecBeigeCornersWrapper>
        </div>

        <KeyHintPill
          size="sm"
          className="nim-key-hint"
          items={[
            { keys: ['←', '→'], label: 'choose' },
            { keys: ['Enter'], label: 'confirm' },
            { keys: ['Esc'], label: 'no' },
          ]}
        />
      </div>
    </div>
  );
}
