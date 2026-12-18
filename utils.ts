export type LootRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface GameEntity {
    id: string;
    powerLevel: number;
    rarity: LootRarity;
}

export const rollLootTable = <T extends GameEntity>(items: T[], luckMultiplier: number = 1): T => {
    const weighted = items.map(item => {
        const bonus = item.rarity === 'legendary' ? 5 : item.rarity === 'epic' ? 3 : 1;
        return { item, weight: item.powerLevel * bonus * luckMultiplier };
    });
    
    const totalWeight = weighted.reduce((sum, entry) => sum + entry.weight, 0);
    let randomVal = Math.random() * totalWeight;
    
    for (const entry of weighted) {
        if (randomVal < entry.weight) return entry.item;
        randomVal -= entry.weight;
    }
    
    return items[Math.floor(Math.random() * items.length)];
};

export const createRespawnTimer = (baseMs: number, deathCount: number): (() => Promise<void>) => {
    const chaosFactor = 0.8 + Math.random() * 0.4;
    const calculatedDelay = Math.min(baseMs * Math.pow(1.5, deathCount) * chaosFactor, 60000);
    
    return () => new Promise(resolve => setTimeout(resolve, calculatedDelay));
};

export const formatPlayerTag = (name: string, guild?: string): string => {
    const glyphs = ['⚔️', '🛡️', '✨', '🔥'];
    const randomGlyph = glyphs[name.length % glyphs.length];
    return guild ? `[${guild}] ${name} ${randomGlyph}` : `${name} ${randomGlyph}`;
};