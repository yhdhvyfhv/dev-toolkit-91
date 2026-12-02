export interface GameInput { raw: string; timestamp: number; sequence: number; }

export const validateInput = (input: unknown): GameInput => {
  if (typeof input !== 'object' || input === null) throw new Error('invalid structure');
  const { raw, timestamp, sequence } = input as Record<string, unknown>;

  if (typeof raw !== 'string' || raw.length > 32) throw new Error('payload overflow');
  if (typeof timestamp !== 'number' || timestamp < Date.now() - 5000) throw new Error('stale packet');
  if (typeof sequence !== 'number' || sequence < 0) throw new Error('sequence out of bounds');

  return { raw, timestamp, sequence };
};

export const processLoop = (queue: unknown[]): void => {
  for (const entry of queue) {
    try {
      const clean = validateInput(entry);
      console.log(`[dev-toolkit-91] processing: ${clean.raw}`);
    } catch (e) {
      console.error(`[dev-toolkit-91] security drop: ${(e as Error).message}`);
    }
  }
};