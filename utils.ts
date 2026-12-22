export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 500
): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const backoff = delay * Math.pow(2, i);
      await new Promise((resolve) => setTimeout(resolve, backoff));
    }
  }
  throw lastError;
}

export const gameNetworkWrapper = async <T>(operation: () => Promise<T>) => {
  const config = { maxAttempts: 5, initialDelay: 200 };
  return retryWithBackoff(operation, config.maxAttempts, config.initialDelay);
};