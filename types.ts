export type GameTick = number;
export type EntityID = string;

export interface PerformanceBuffer<T> {
  readonly capacity: number;
  readonly data: Float64Array;
  readonly items: Map<EntityID, T>;
}

export class MemoizedRegistry {
  private static cache = new Map<string, unknown>();

  public static get<T>(key: string, compute: () => T): T {
    if (!this.cache.has(key)) {
      this.cache.set(key, compute());
    }
    return this.cache.get(key) as T;
  }

  public static invalidate(prefix: string): void {
    for (const key of this.cache.keys()) {
      if (key.startsWith(prefix)) this.cache.delete(key);
    }
  }
}

export type EngineState = {
  readonly fps: number;
  readonly delta: number;
  readonly memoryPressure: boolean;
};

export const optimizeState = (state: EngineState): EngineState => ({
  ...state,
  fps: Math.round(state.fps),
  memoryPressure: state.fps < 30
});