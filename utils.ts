export type RetryConfig = { attempts: number; delay: number };

export const retryOperation = async <T>(
  op: () => Promise<T>,
  { attempts, delay }: RetryConfig = { attempts: 3, delay: 1000 }
): Promise<T> => {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await op();
    } catch (err) {
      lastError = err;
      if (i < attempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, delay * Math.pow(2, i)));
      }
    }
  }
  throw lastError;
};

export const executeGamingRequest = async <T>(req: () => Promise<T>): Promise<T> => {
  return await retryOperation(req, { attempts: 5, delay: 500 });
};