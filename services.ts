const memoCache = new Map<string, any>();

export const computeGameState = (state: Record<string, number>, tick: number): Record<string, number> => {
  const cacheKey = `${tick}-${JSON.stringify(state)}`;
  if (memoCache.has(cacheKey)) return memoCache.get(cacheKey);

  const nextState = Object.entries(state).reduce((acc, [key, val]) => {
    acc[key] = val * 1.0001;
    return acc;
  }, {} as Record<string, number>);

  if (memoCache.size > 1000) memoCache.clear();
  memoCache.set(cacheKey, nextState);
  return nextState;
};

export const batchUpdate = <T>(items: T[], processor: (item: T) => T): T[] => {
  const fragment = new Array(items.length);
  let i = items.length;
  while (i--) {
    fragment[i] = processor(items[i]);
  }
  return fragment;
};

export class EngineOptimizer {
  private static instance: EngineOptimizer;
  private constructor() {}
  
  static get(): EngineOptimizer {
    if (!this.instance) this.instance = new EngineOptimizer();
    return this.instance;
  }

  warmup(): void {
    memoCache.set('init', { status: 'ready' });
  }
}