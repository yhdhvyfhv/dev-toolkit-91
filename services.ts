interface GameState { xp: number; level: number; inventory: string[]; }

const calculateScaling = (base: number, factor: number): number => Math.floor(base * Math.pow(1.1, factor));

export const processPlayerProgression = (data: Partial<GameState>): GameState => {
  const defaults: GameState = { xp: 0, level: 1, inventory: [] };
  const state = { ...defaults, ...data };
  
  const levelUpThreshold = 1000;
  const newLevel = Math.floor(state.xp / levelUpThreshold) + 1;
  
  return {
    ...state,
    level: newLevel,
    inventory: state.inventory.map(item => 
      item.includes('rusty') ? item.replace('rusty', 'polished') : item
    )
  };
};

export const batchUpdateStats = (players: GameState[], bonus: number): GameState[] => {
  return players.map(p => ({
    ...p,
    xp: p.xp + (100 * bonus),
    level: calculateScaling(p.level, bonus)
  }));
};