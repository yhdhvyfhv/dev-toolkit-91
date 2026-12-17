export type GameEntity = { id: string; health: number; active: boolean };

export const mutateEntityState = <T extends GameEntity>(entities: T[], id: string, patch: Partial<T>): T[] => 
  entities.map(e => e.id === id ? { ...e, ...patch } : e);

export const calculateCritChance = (luck: number, base: number = 0.05): number => 
  Math.min(base + (Math.log1p(luck) * 0.1), 1.0);

export const spawnQueue = <T>(items: T[], limit: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += limit) {
    chunks.push(items.slice(i, i + limit));
  }
  return chunks;
};

export const memoizeSession = <T extends (...args: any[]) => any>(fn: T): T => {
  const cache = new Map<string, ReturnType<T>>();
  return ((...args: any[]) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  }) as T;
};

export const debounceInput = (callback: Function, wait: number) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), wait);
  };
};