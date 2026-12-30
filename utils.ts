export type GameEntity = { id: string; health: number; x: number; y: number };

export const lerp = (start: number, end: number, amt: number): number => (1 - amt) * start + amt * end;

export const clamp = (val: number, min: number, max: number): number => Math.min(Math.max(val, min), max);

export const distance = (a: { x: number; y: number }, b: { x: number; y: number }): number =>
  Math.hypot(b.x - a.x, b.y - a.y);

export const randomInt = (min: number, max: number): number => Math.floor(Math.random() * (max - min + 1) + min);

export const shuffle = <T>(array: T[]): T[] => {
  const res = [...array];
  for (let i = res.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [res[i], res[j]] = [res[j], res[i]];
  }
  return res;
};

export const debounce = <F extends (...args: any[]) => void>(func: F, delay: number) => {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<F>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), delay);
  };
};

export const isColliding = (a: GameEntity, b: GameEntity, radius: number): boolean => distance(a, b) < radius * 2;

export const throttle = <F extends (...args: any[]) => void>(func: F, limit: number) => {
  let inThrottle = false;
  return (...args: Parameters<F>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};