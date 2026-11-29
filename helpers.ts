export const memoizeCompute = <T, R>(fn: (arg: T) => R, cacheSize = 100): (arg: T) => R => {
  const cache = new Map<T, R>();
  const keys: T[] = [];
  return (arg: T): R => {
    if (cache.has(arg)) return cache.get(arg)!;
    const result = fn(arg);
    if (keys.length >= cacheSize) {
      const oldest = keys.shift();
      if (oldest !== undefined) cache.delete(oldest);
    }
    cache.set(arg, result);
    keys.push(arg);
    return result;
  };
};

export const batchProcess = <T, R>(items: T[], processor: (item: T) => R, chunkSize = 50): R[] => {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize);
    results.push(...chunk.map(processor));
  }
  return results;
};

export const heavyTaskScheduler = (task: () => void, frameBudget = 16): void => {
  const start = performance.now();
  const loop = () => {
    if (performance.now() - start < frameBudget) {
      task();
    } else {
      requestAnimationFrame(loop);
    }
  };
  requestAnimationFrame(loop);
};