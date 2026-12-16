export type LootRarity = 'trash' | 'common' | 'epic' | 'legendary';

export interface LootItem {
  readonly id: string;
  name: string;
  rarity: LootRarity;
  powerLevel: number;
}

export type DropTable = Record<LootRarity, number>;

export function rollLoot(table: DropTable, seed: number = Math.random()): LootItem {
  const normalized = Object.entries(table).reduce((acc, [k, v]) => { 
    const last = acc[acc.length - 1]?.[1] ?? 0;
    return [...acc, [k as LootRarity, v + last] as const];
  }, [] as readonly (readonly [LootRarity, number])[]);
  
  const maxVal = normalized[normalized.length - 1]?.[1] ?? 1;
  const roll = (seed * 9301 + 49297) % 233280 / 233280 * maxVal;
  
  const [chosenRarity = 'common'] = normalized.find(([_, threshold]) => roll <= threshold) ?? [];
  
  return {
    id: `loot_${Math.floor(seed * 1e9).toString(36)}`,
    name: `${chosenRarity.toUpperCase()} Relic`,
    rarity: chosenRarity,
    powerLevel: Math.floor(seed * 100) + (chosenRarity === 'legendary' ? 500 : 0)
  };
}

export function aggregatePower(inventory: readonly LootItem[]): number {
  return inventory.reduce((sum, item) => sum + item.powerLevel * ({ trash: 0.1, common: 1, epic: 2.5, legendary: 10 }[item.rarity]), 0);
}