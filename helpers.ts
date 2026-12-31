export type LootRarity = 'trash' | 'common' | 'rare' | 'epic' | 'legendary';

export interface LootItem {
  readonly id: string;
  name: string;
  rarity: LootRarity;
  dropWeight: number;
}

export const rollLootTable = <T extends LootItem>(items: readonly T[], luckModifier: number = 1.0): T => {
  const adjusted = items.map(item => ({
    item,
    weight: item.dropWeight * (item.rarity === 'legendary' ? luckModifier * 1.5 : luckModifier)
  }));
  
  const totalWeight = adjusted.reduce((acc, curr) => acc + curr.weight, 0);
  let threshold = Math.random() * totalWeight;
  
  for (const entry of adjusted) {
    if (threshold < entry.weight) return entry.item;
    threshold -= entry.weight;
  }
  
  return items[items.length - 1];
};

export const formatPlayerScore = (score: number, prefix: string = 'XP'): string => {
  const suffixes = ['', 'K', 'M', 'B', 'T'];
  const tier = Math.log10(Math.max(1, score)) / 3 | 0;
  if (tier === 0) return `${prefix}: ${score}`;
  const scaled = (score / Math.pow(10, tier * 3)).toFixed(1);
  return `${prefix}: ${scaled}${suffixes[tier]}`;
};