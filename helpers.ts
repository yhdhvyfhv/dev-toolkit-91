export type GameState = 'lobby' | 'playing' | 'paused' | 'gameover';

export const lerp = (start: number, end: number, alpha: number): number => 
  start + (end - start) * Math.max(0, Math.min(1, alpha));

export const generateId = (prefix: string = 'dev'): string => 
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export const throttle = <T extends (...args: any[]) => any>(fn: T, ms: number) => {
  let last = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - last >= ms) {
      last = now;
      return fn(...args);
    }
  };
};

export const validatePlayerScore = (score: unknown): number => {
  const parsed = typeof score === 'number' ? score : parseFloat(String(score));
  return isNaN(parsed) || parsed < 0 ? 0 : Math.floor(parsed);
};

export const shuffleArray = <T>(arr: T[]): T[] => 
  [...arr].sort(() => Math.random() - 0.5);

export const compose = <T>(...fns: Array<(arg: T) => T>) => 
  (val: T) => fns.reduce((acc, fn) => fn(acc), val);