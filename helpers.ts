export type GameEntity = { id: string; health: number; x: number; y: number };

export const clamp = (val: number, min: number, max: number): number => Math.max(min, Math.min(max, val));

export const calculateDistance = (a: { x: number; y: number }, b: { x: number; y: number }): number => 
  Math.hypot(b.x - a.x, b.y - a.y);

export const throttleEntityUpdate = <T extends (...args: any[]) => any>(fn: T, limit: number) => {
  let lastCall = 0;
  return (...args: Parameters<T>): ReturnType<T> | void => {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      return fn(...args);
    }
  };
};

export const rollD20 = (modifier: number = 0): number => Math.floor(Math.random() * 20) + 1 + modifier;

export const sanitizeEntityState = <T extends Record<string, any>>(entity: T): Partial<T> => {
  const clean: any = {};
  for (const key in entity) {
    if (entity[key] !== null && entity[key] !== undefined) {
      clean[key] = entity[key];
    }
  }
  return clean;
};

export const lerp = (start: number, end: number, alpha: number): number => start + (end - start) * alpha;