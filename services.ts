export type GameResponse<T> = { data: T | null; error: Error | null; code: number };

export const safeFetch = async <T>(fetcher: () => Promise<T>): Promise<GameResponse<T>> => {
  try {
    const data = await fetcher();
    return { data, error: null, code: 200 };
  } catch (err: unknown) {
    const error = err instanceof Error ? err : new Error('unknown engine crash');
    const code = (err as any)?.status || 500;
    
    if (code === 404) console.warn('entity missing in game world');
    else if (code >= 500) console.error('hard engine failure detected');
    
    return { data: null, error, code };
  }
};

export const retryOperation = async <T>(
  op: () => Promise<T>,
  retries: number = 3,
  backoff: number = 500
): Promise<T> => {
  let lastError: any;
  for (let i = 0; i < retries; i++) {
    try {
      return await op();
    } catch (e) {
      lastError = e;
      await new Promise(r => setTimeout(r, backoff * (i + 1)));
    }
  }
  throw lastError;
};