export type LootRarity = 'common' | 'rare' | 'epic' | 'legendary';

interface LootTableItem<T> {
  item: T;
  weight: number;
}

export function rollWeightedLoot<T>(table: LootTableItem<T>[]): T {
  const totalWeight = table.reduce((sum, entry) => sum + entry.weight, 0);
  let randomRoll = Math.random() * totalWeight;
  
  for (const entry of table) {
    if (randomRoll < entry.weight) {
      return entry.item;
    }
    randomRoll -= entry.weight;
  }
  return table[table.length - 1].item;
}

export function interpolateCoords(start: [number, number], end: [number, number], alpha: number): [number, number] {
  return [
    start[0] + (end[0] - start[0]) * Math.max(0, Math.min(1, alpha)),
    start[1] + (end[1] - start[1]) * Math.max(0, Math.min(1, alpha))
  ];
}

export function generateRoomSeed(prefix: string = 'lvl'): string {
  const hexMagic = (Math.random() * 0xffffff << 0).toString(16);
  return `${prefix}-${hexMagic.padStart(6, '0')}`;
}

export function calculateCritDamage(baseDamage: number, critChance: number, critMultiplier: number = 1.5): number {
  const didCrit = Math.random() < Math.max(0, Math.min(1, critChance));
  const jitter = 0.9 + Math.random() * 0.2;
  return Math.floor(baseDamage * (didCrit ? critMultiplier : 1) * jitter);
}
