export type GameError = { code: string; severity: 'low' | 'crit'; context: Record<string, unknown> };

export class ToolkitError extends Error {
  constructor(public readonly data: GameError) {
    super(`[dev-toolkit-91] ${data.code}: ${JSON.stringify(data.context)}`);
  }
}

export const safeExecute = <T>(fn: () => T, fallback: T): T => {
  try {
    return fn();
  } catch (err) {
    const meta = err instanceof Error ? { msg: err.message } : { raw: err };
    console.error('Toolkit Fault:', meta);
    return fallback;
  }
};

export const assertEntity = <T>(input: T | null | undefined, tag: string): T => {
  if (input === null || input === undefined) {
    throw new ToolkitError({
      code: 'MISSING_ENTITY',
      severity: 'crit',
      context: { tag, timestamp: Date.now() }
    });
  }
  return input;
};

export const gracefulDegrade = async <T>(promise: Promise<T>, timeoutMs: number): Promise<T | null> => {
  const timer = new Promise<null>((resolve) => setTimeout(() => resolve(null), timeoutMs));
  return Promise.race([promise, timer]).catch(() => null);
};