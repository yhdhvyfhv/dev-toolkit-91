export class GameError extends Error {
  constructor(public code: string, message: string, public context?: Record<string, unknown>) {
    super(message);
    this.name = 'GameError';
  }
}

export const safeExecute = <T>(fn: () => T, fallback: T, errorCode: string): T => {
  try {
    return fn();
  } catch (err) {
    console.error(`[dev-toolkit-91] Recovered from ${errorCode}:`, err);
    return fallback;
  }
};

export const assertGameState = (condition: boolean, msg: string): void => {
  if (!condition) {
    throw new GameError('INVALID_STATE', `Sync error: ${msg}`, { timestamp: Date.now() });
  }
};

export const retryOperation = async <T>(
  op: () => Promise<T>,
  retries: number = 3
): Promise<T> => {
  for (let i = 0; i < retries; i++) {
    try {
      return await op();
    } catch (e) {
      if (i === retries - 1) throw e;
      await new Promise(res => setTimeout(res, Math.pow(2, i) * 100));
    }
  }
  throw new GameError('RETRIES_EXHAUSTED', 'Operation failed after retries');
};