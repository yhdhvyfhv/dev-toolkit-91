export type GameEntity = { id: string; health: number; pos: [number, number] };

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * Math.min(Math.max(t, 0), 1);

export const getDistance = (p1: [number, number], p2: [number, number]): number => 
  Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);

export const throttle = <T extends (...args: any[]) => void>(fn: T, ms: number) => {
  let lastCall = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= ms) {
      lastCall = now;
      fn(...args);
    }
  };
};

export const spawnWave = (count: number, range: number): GameEntity[] => 
  Array.from({ length: count }, (_, i) => ({
    id: `mob_${i}_${Math.random().toString(36).slice(2)}`,
    health: 100,
    pos: [Math.random() * range, Math.random() * range]
  }));

export const calculateDamage = (base: number, critMultiplier: number, chance: number): number => 
  Math.random() < chance ? base * critMultiplier : base;

export const updateEntityPosition = (entity: GameEntity, target: [number, number], speed: number): GameEntity => ({
  ...entity,
  pos: [
    lerp(entity.pos[0], target[0], speed),
    lerp(entity.pos[1], target[1], speed)
  ]
});