export type GameEntity = { id: string; health: number; x: number; y: number };

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const clamp = (val: number, min: number, max: number): number => Math.max(min, Math.min(max, val));

export const generateId = (prefix: string = 'dev'): string => `${prefix}_${Math.random().toString(36).substring(2, 9)}`;

export const shuffle = <T>(array: T[]): T[] => {
  const res = [...array];
  for (let i = res.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [res[i], res[j]] = [res[j], res[i]];
  }
  return res;
};

export const distance = (a: {x: number, y: number}, b: {x: number, y: number}): number => 
  Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2));

export const throttle = <T extends (...args: any[]) => void>(func: T, limit: number) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};