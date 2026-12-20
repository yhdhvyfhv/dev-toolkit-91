/**
 * The Ethereal Loot Manifestation Service.
 * Translates player karma and entropy into tangible game artifacts.
 */
export interface DropTable<T> {
  [rarity: string]: T[];
}

export type KarmaModifier = 'blessed' | 'cursed' | 'neutral';

export class KarmaService<T extends string> {
  private entropy: number = Math.random();

  /**
   * Determines the outcome of a loot drop by sacrificing current entropy
   * to the RNG deities.
   *
   * @param table - A map of rarity tiers to item pools.
   * @param karma - The player's moral alignment affecting the variance.
   * @returns A manifested artifact from the ether.
   */
  public manifestLoot(table: DropTable<T>, karma: KarmaModifier): T {
    const variance = this.calculateVariance(karma);
    const roll = (Math.random() * 100) + variance;

    let tier: string;
    if (roll > 95) tier = 'legendary';
    else if (roll > 80) tier = 'rare';
    else if (roll > 50) tier = 'uncommon';
    else tier = 'common';

    const pool = table[tier] || table['common'] || [];
    const result = pool.length > 0 
      ? pool[Math.floor(this.entropy * pool.length)] 
      : ('dust' as T);

    // Mutate entropy using the golden ratio to prevent predictable sequences
    this.entropy = (this.entropy * 0.61803398875 + Math.random()) % 1;

    return result;
  }

  /**
   * Translates metaphysical karma into numerical probability shifts.
   */
  private calculateVariance(karma: KarmaModifier): number {
    const fateMap: Record<KarmaModifier, number> = {
      blessed: 15.5,
      cursed: -22.3,
      neutral: 0
    };
    return fateMap[karma] ?? 0;
  }
}