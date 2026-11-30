export const memoizeProcess = <T extends (...args: any[]) => any>(fn: T, ttl: number = 5000) => {
  const cache = new Map<string, { value: ReturnType<T>; expiry: number }>();
  return (...args: Parameters<T>): ReturnType<T> => {
    const key = JSON.stringify(args);
    const entry = cache.get(key);
    if (entry && entry.expiry > Date.now()) return entry.value;
    const result = fn(...args);
    cache.set(key, { value: result, expiry: Date.now() + ttl });
    if (cache.size > 100) cache.delete(cache.keys().next().value!);
    return result;
  };
};

export const batchUpdate = <T>(items: T[], chunkSize: number = 50): T[][] => {
  return Array.from({ length: Math.ceil(items.length / chunkSize) }, (_, i) =>
    items.slice(i * chunkSize, i * chunkSize + chunkSize)
  );
};

export class EntityPool<T> {
  private pool: T[] = [];
  constructor(private factory: () => T) {}
  acquire(): T {
    return this.pool.pop() ?? this.factory();
  }
  release(item: T): void {
    if (this.pool.length < 1000) this.pool.push(item);
  }
}