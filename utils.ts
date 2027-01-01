export type GameNetPayload<T> = { endpoint: string; data: T; priority: number; };
export type BackoffStrategy = (attempt: number) => number;

export async function invokeWithResilience<T, R>(
  payload: GameNetPayload<T>,
  handler: (p: GameNetPayload<T>) => Promise<R>,
  maxRetries: number = 3,
  backoff: BackoffStrategy = (n) => Math.pow(2, n) * 100
): Promise<R> {
  let currentAttempt = 0;
  
  while (true) {
    try {
      return await handler(payload);
    } catch (err) {
      currentAttempt++;
      if (currentAttempt > maxRetries) {
        throw new Error(`Critical drop on [${payload.endpoint}] after ${maxRetries} salvos: ${(err as Error).message}`);
      }
      const waitMs = backoff(currentAttempt) + Math.random() * 50;
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }
  }
}

export const createJitteredBackoff = (base: number): BackoffStrategy => {
  return (attempt) => base * attempt + Math.floor(Math.random() * 75);
};