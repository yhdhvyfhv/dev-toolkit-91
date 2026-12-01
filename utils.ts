export class GameEngineError extends Error {
  constructor(public code: string, message: string, public context?: Record<string, unknown>) {
    super(message);
    this.name = 'GameEngineError';
  }
}

export const safeExecute = <T>(fn: () => T, fallback: T, logger?: (e: unknown) => void): T => {
  try {
    return fn();
  } catch (err) {
    if (logger) logger(err);
    return fallback;
  }
};

export const attemptAsync = async <T>(promise: Promise<T>, retries = 3): Promise<T> => {
  try {
    return await promise;
  } catch (error) {
    if (retries > 0) {
      await new Promise((res) => setTimeout(res, 100));
      return attemptAsync(promise, retries - 1);
    }
    throw new GameEngineError('FATAL_RETRY_EXHAUSTED', 'Operation failed after retries', { error });
  }
};

export const sanitizeGameState = <T extends Record<string, unknown>>(state: T): Partial<T> => {
  const clean = { ...state };
  Object.keys(clean).forEach((key) => {
    if (clean[key] === undefined || clean[key] === null) {
      delete clean[key];
    }
  });
  return clean as Partial<T>;
};