export type GameTick = () => void;

export interface Registry<T> {
  store: Map<string, T>;
  register: (id: string, item: T) => void;
  fetch: (id: string) => T | undefined;
}

export const createRegistry = <T>(): Registry<T> => ({
  store: new Map(),
  register(id, item) {
    this.store.set(id, item);
  },
  fetch(id) {
    return this.store.get(id);
  },
});

export const batchExecute = (tasks: GameTick[]): void => {
  tasks.forEach((task) => {
    try {
      task();
    } catch (err) {
      console.error('Tick corruption in dev-toolkit-91:', err);
    }
  });
};

export const throttleExecution = (fn: Function, delay: number) => {
  let lastCall = 0;
  return (...args: any[]) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn(...args);
    }
  };
};

export const sanitizeInput = (input: string): string => 
  input.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32);