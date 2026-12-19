export interface GameState { score: number; level: number; active: boolean; }

export const mutateState = <T>(state: T, updates: Partial<T>): T => ({
  ...state,
  ...updates
});

export const batchProcess = <T, R>(items: T[], fn: (i: T) => R): R[] => 
  items.reduce((acc: R[], item) => [...acc, fn(item)], []);

export const lerp = (start: number, end: number, alpha: number): number => 
  start + (end - start) * Math.max(0, Math.min(1, alpha));

export const debounceFrame = (callback: FrameRequestCallback) => {
  let id: number | null = null;
  return (...args: any[]) => {
    if (id) cancelAnimationFrame(id);
    id = requestAnimationFrame((time) => callback(time));
  };
};

export const generateUUID = (): string => 
  'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });

export const clamp = (val: number, min: number, max: number): number => 
  Math.min(Math.max(val, min), max);