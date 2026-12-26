type LootRarity = 'common' | 'rare' | 'epic' | 'legendary';
interface LootItem { id: string; name: string; rarity: LootRarity; power: number; }
const DROP_TABLE: Record<LootRarity, number> = { common: 0.6, rare: 0.25, epic: 0.1, legendary: 0.05 };
export function rollLoot(seed: number, pool: Omit<LootItem, 'rarity'>[]): LootItem {
  const roll = Math.abs(Math.sin(seed * 9999)) % 1;
  let cumulative = 0;
  let selectedRarity: LootRarity = 'common';
  for (const [rarity, chance] of Object.entries(DROP_TABLE)) {
    cumulative += chance;
    if (roll <= cumulative) { selectedRarity = rarity as LootRarity; break; }
  }
  const baseItem = pool[Math.floor(Math.abs(Math.cos(seed)) * pool.length)] || pool[0];
  const multiplier = { common: 1, rare: 1.5, epic: 2.5, legend: 4 }[selectedRarity === 'legendary' ? 'legend' : selectedRarity];
  return { ...baseItem, id: `${baseItem.id}_${seed}`, rarity: selectedRarity, power: Math.round(baseItem.power * multiplier) };
}
export function calculateCombatPower(inventory: LootItem[]): number {
  return inventory.reduce((total, item) => {
    const rarityWeight = { common: 1, rare: 2, epic: 4, legendary: 10 }[item.rarity];
    return total + (item.power * rarityWeight);
  }, 0);
}