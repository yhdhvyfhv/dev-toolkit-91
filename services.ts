export type GameEntity = { id: string; health: number; active: boolean };

export const mutateEntityState = <T extends GameEntity>(list: T[], id: string, patch: Partial<T>): T[] => {
  return list.map((item) => (item.id === id ? { ...item, ...patch } : item));
};

export const calculateProbability = (chance: number): boolean => Math.random() < chance;

export const debounceFrame = <F extends (...args: any[]) => void>(fn: F, limit: number) => {
  let last = 0;
  return (...args: Parameters<F>) => {
    const now = Date.now();
    if (now - last > limit) {
      last = now;
      fn(...args);
    }
  };
};

export const cycleThroughStates = <T>(states: T[], current: T): T => {
  const index = states.indexOf(current);
  return states[(index + 1) % states.length];
};

export const sanitizeInput = (input: string): string => input.replace(/[^a-z0-9_-]/gi, '').toLowerCase();