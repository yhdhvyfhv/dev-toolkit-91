export type LootRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface LootItem {
  id: string;
  name: string;
  rarity: LootRarity;
  dropRate: number;
}

export const rollLootTable = <T extends LootItem>(table: T[]): T | null => {
  const totalWeight = table.reduce((sum, item) => sum + item.dropRate, 0);
  let roll = Math.random() * totalWeight;
  
  for (const item of table) {
    if (roll < item.dropRate) return item;
    roll -= item.dropRate;
  }
  return table[table.length - 1] || null;
};

export const formatCooldown = (ms: number): string => {
  const secs = Math.ceil(ms / 1000);
  const mins = Math.floor(secs / 60);
  const remSecs = secs % 60;
  return mins > 0 ? `${mins}m ${remSecs}s` : `${remSecs}s`;
};

export const memoizeSkillCheck = <Args extends unknown[], R>(
  fn: (...args: Args) => R
): ((...args: Args) => R) => {
  const cache = new Map<string, R>();
  return (...args: Args): R => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key)!;
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};