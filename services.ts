export class GameEngineError extends Error {
  constructor(public code: string, public context: Record<string, any>) {
    super(`[${code}] Gaming engine failure`);
  }
}

export const safeExecute = async <T>(task: () => Promise<T>, fallback: T): Promise<T> => {
  try {
    return await task();
  } catch (err: unknown) {
    const error = err instanceof Error ? err : new Error(String(err));
    console.warn(`[dev-toolkit-91] Resilient execution triggered: ${error.message}`);
    return fallback;
  }
};

export const validateGameState = (state: unknown): boolean => {
  if (state === null || typeof state !== 'object') return false;
  const schema = ['playerPos', 'tick', 'entities'];
  return schema.every((key) => key in (state as object));
};

export const handleSocketTimeout = (timeoutMs: number = 5000): Promise<never> => {
  return new Promise((_, reject) => 
    setTimeout(() => reject(new GameEngineError('ERR_TIMEOUT', { timeoutMs })), timeoutMs)
  );
};