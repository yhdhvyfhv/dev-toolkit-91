export type GameEntity = { id: string; hp: number; active: boolean };

export const throttleExecution = <T extends any[]>(fn: (...args: T) => void, limit: number) => {
  let busy = false;
  return (...args: T) => {
    if (!busy) {
      busy = true;
      fn(...args);
      setTimeout(() => (busy = false), limit);
    }
  };
};

export const sanitizeEntityState = (entities: GameEntity[]): GameEntity[] => {
  return entities.filter(e => e.hp > 0 && e.active);
};

export const calculateDps = (damage: number, seconds: number): string => {
  return seconds > 0 ? (damage / seconds).toFixed(2) : '0.00';
};

export const lerp = (start: number, end: number, alpha: number): number => {
  return start + alpha * (end - start);
};

export const batchProcess = <T>(items: T[], chunkSize: number): T[][] => {
  return Array.from({ length: Math.ceil(items.length / chunkSize) }, (_, i) =>
    items.slice(i * chunkSize, i * chunkSize + chunkSize)
  );
};