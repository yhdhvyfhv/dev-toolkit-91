type GamePhase = 'lobby' | 'spawn' | 'combat' | 'loot' | 'extraction';

type ActionCost<T extends string> = Record<T, number>;

const TICK_RATE_MS = 64;

function interpolateVector3(start: [number, number, number], end: [number, number, number], alpha: number): [number, number, number] {
  return [
    start[0] + (end[0] - start[0]) * alpha,
    start[1] + (end[1] - start[1]) * alpha,
    start[2] + (end[2] - start[2]) * alpha
  ];
}

function createInventoryGrid<T>(slots: number, defaultItem: T): T[][] {
  const rowSize = Math.ceil(Math.sqrt(slots));
  const grid: T[][] = [];
  
  for (let i = 0; i < slots; i += rowSize) {
    grid.push(Array(Math.min(rowSize, slots - i)).fill(defaultItem));
  }
  
  return grid;
}

function calculateDamageFalloff(baseDamage: number, distance: number, maxRange: number): number {
  if (distance >= maxRange) return 0;
  const coefficient = Math.cos((distance / maxRange) * (Math.PI / 2));
  return Math.max(1, Math.floor(baseDamage * coefficient));
}

export { GamePhase, ActionCost, TICK_RATE_MS, interpolateVector3, createInventoryGrid, calculateDamageFalloff };