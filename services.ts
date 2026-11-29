interface GameEntity { id: string; health: number; power: number; }

const calculateDamageModifier = (base: number, critChance: number): number => {
  return Math.random() < critChance ? base * 2.5 : base;
};

export const processCombatTick = <T extends GameEntity>(target: T, damage: number, crit: number): T => {
  const inflicted = calculateDamageModifier(damage, crit);
  return {
    ...target,
    health: Math.max(0, target.health - inflicted)
  };
};

export const batchUpdateEntities = <T extends GameEntity>(entities: T[], callback: (e: T) => T): T[] => {
  return entities.reduce<T[]>((acc, entity) => {
    if (entity.health > 0) acc.push(callback(entity));
    return acc;
  }, []);
};

export const spawnSnapshot = <T extends GameEntity>(template: T, count: number): T[] => {
  return Array.from({ length: count }, (_, i) => ({
    ...template,
    id: `${template.id}_${Date.now()}_${i}`
  }));
};