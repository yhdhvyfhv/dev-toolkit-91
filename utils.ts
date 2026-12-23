export type GameNetPacket = { payload: ArrayBuffer; attempts: number; maxRetries: number; };
export type BackoffStrategy = (attempt: number) => number;

export async function resurrectConnection<T>(
  operation: () => Promise<T>,
  maxResurrections: number = 3,
  cooldown: BackoffStrategy = (n) => Math.pow(2, n) * 100
): Promise<T> {
  let currentAttempt = 0;
  while (true) {
    try {
      return await operation();
    } catch (glitch) {
      currentAttempt++;
      if (currentAttempt > maxResurrections) {
        throw new Error(`Fatal net drop after ${currentAttempt} resurrection casts: ${glitch}`);
      }
      const waitTime = cooldown(currentAttempt);
      await new Promise((resolve) => setTimeout(resolve, waitTime));
    }
  }
}

export const exponentialDoomCooldown: BackoffStrategy = (n) => Math.min(1000 * Math.pow(1.5, n), 10000);
