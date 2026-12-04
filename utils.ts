export type LootTable<T> = Map<string, { item: T, weight: number }>;

/**
 * Weighted randomization engine for loot distribution
 */
export function dropItem<T>(table: LootTable<T>): T | null {
  const totalWeight = Array.from(table.values()).reduce((acc, entry) => acc + entry.weight, 0);
  let cursor = Math.random() * totalWeight;

  for (const entry of table.values()) {
    cursor -= entry.weight;
    if (cursor <= 0) return entry.item;
  }

  return null;
}

/**
 * Formats tick-based timestamps into player-readable strings
 */
export const formatGameTime = (ticks: number, tickRate: number = 60): string => {
  const totalSeconds = Math.floor(ticks / tickRate);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

/**
 * Normalizes spatial coordinates to a 16-bit packed integer
 */
export const packCoords = (x: number, y: number): number => {
  return ((x & 0xFF) << 8) | (y & 0xFF);
};

/**
 * Spatial bit-unpacking for packet reconstruction
 */
export const unpackCoords = (packed: number): { x: number, y: number } => {
  return { x: (packed >> 8) & 0xFF, y: packed & 0xFF };
};