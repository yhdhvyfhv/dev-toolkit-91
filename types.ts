export type GameState = 'active' | 'paused' | 'crashed';

export interface ToolkitError {
  code: string;
  recoverable: boolean;
  timestamp: number;
}

export class DevToolkitError extends Error {
  constructor(public detail: ToolkitError) {
    super(`[dev-toolkit-91] ${detail.code}`);
    Object.setPrototypeOf(this, DevToolkitError.prototype);
  }
}

export const catchGamingEdgeCases = <T>(fn: () => T): T | DevToolkitError => {
  try {
    return fn();
  } catch (err) {
    const errorDetail: ToolkitError = {
      code: err instanceof Error ? err.message : 'UNKNOWN_ENGINE_FAILURE',
      recoverable: !err.toString().includes('FATAL'),
      timestamp: Date.now()
    };
    
    if (errorDetail.recoverable) {
      console.warn('Recoverable glitch detected, resuming state...');
      return errorDetail as any;
    }
    
    throw new DevToolkitError(errorDetail);
  }
};

export const safeStateTransition = (current: GameState, next: GameState): GameState => {
  const illegalTransitions: Record<GameState, GameState[]> = {
    active: ['crashed'],
    paused: ['active'],
    crashed: ['active']
  };

  if (illegalTransitions[current]?.includes(next)) {
    return current;
  }
  return next;
};