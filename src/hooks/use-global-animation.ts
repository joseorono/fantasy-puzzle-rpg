import { createContext, useContext } from 'react';
import type { GlobalAnimationType } from '~/constants/animation-system';

export type OnEndCallback = () => void;

interface GlobalAnimationContextValue {
  trigger: (type: GlobalAnimationType, onEnd?: OnEndCallback) => Promise<void>;
  triggerSequence: (sequence: GlobalAnimationType[], onEnd?: OnEndCallback) => Promise<void>;
  /** Triggers a random member of `pool`, avoiding whichever member the previous pool draw played. */
  triggerFromPool: (pool: readonly GlobalAnimationType[], onEnd?: OnEndCallback) => Promise<void>;
}

/**
 * Lives apart from its provider, with type-only project imports, so hot reloads never recreate
 * the context while mounted consumers still hold the old one.
 */
export const GlobalAnimationContext = createContext<GlobalAnimationContextValue | null>(null);

export function useGlobalAnimation() {
  const ctx = useContext(GlobalAnimationContext);
  if (!ctx) throw new Error('useGlobalAnimation must be used within GlobalAnimationProvider');
  return ctx;
}
