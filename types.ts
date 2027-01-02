export type GameResult<T> = { success: true; data: T } | { success: false; error: Error; code: string };

export class GamingEngineError extends Error {
  constructor(public readonly code: string, message: string, public readonly metadata?: Record<string, unknown>) {
    super(message);
    this.name = 'GamingEngineError';
  }
}

export const catchGamingErrors = <T>(fn: () => T, errorCode: string): GameResult<T> => {
  try {
    return { success: true, data: fn() };
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    return { success: false, error, code: errorCode };
  }
};

export const recoverState = <T>(result: GameResult<T>, fallback: T): T => {
  if (!result.success) {
    console.error(`[dev-toolkit-91] Logic divergence detected: ${result.code}`, result.error);
    return fallback;
  }
  return result.data;
};

export type LatencyProfile = {
  tickRate: number;
  jitterThreshold: number;
  fallbackMode: 'prediction' | 'freeze' | 'teleport';
};