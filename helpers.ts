export async function retryable<T>(fn: () => Promise<T>, attempts: number = 3, delay: number = 1000): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (i < attempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, delay * Math.pow(2, i)));
      }
    }
  }
  throw lastError;
}

export const fetchWithBackoff = async <T>(url: string, options: RequestInit = {}): Promise<T> => {
  return retryable(async () => {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json() as Promise<T>;
  });
};

export const gamingSessionRetry = <T>(task: () => Promise<T>) => retryable(task, 5, 500);