export type RetryConfig = {
  maxAttempts: number;
  delayMs: number;
  backoffFactor: number;
};

export async function withRetry<T>(
  operation: () => Promise<T>,
  config: RetryConfig = { maxAttempts: 3, delayMs: 500, backoffFactor: 2 }
): Promise<T> {
  let lastError: any;
  let currentDelay = config.delayMs;

  for (let attempt = 1; attempt <= config.maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (err) {
      lastError = err;
      if (attempt === config.maxAttempts) break;
      
      await new Promise((resolve) => setTimeout(resolve, currentDelay));
      currentDelay *= config.backoffFactor;
    }
  }

  throw new Error(`failed after ${config.maxAttempts} attempts: ${lastError?.message || 'unknown'}`);
}

export const fetchGameData = async <T>(url: string): Promise<T> => {
  return withRetry(async () => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`status ${res.status}`);
    return res.json();
  });
};