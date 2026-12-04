export type GameTick = () => void;

export const throttle = <T extends (...args: any[]) => void>(fn: T, delay: number) => {
  let last = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - last >= delay) {
      last = now;
      fn(...args);
    }
  };
};

export const lerp = (start: number, end: number, amt: number) => (1 - amt) * start + amt * end;

export const memoizeEntity = <T>(fn: (id: string) => T) => {
  const cache = new Map<string, T>();
  return (id: string) => {
    if (!cache.has(id)) cache.set(id, fn(id));
    return cache.get(id)!;
  };
};

export const batchProcess = <T>(items: T[], chunkSize: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    chunks.push(items.slice(i, i + chunkSize));
  }
  return chunks;
};

export const clamp = (val: number, min: number, max: number) => Math.min(Math.max(val, min), max);