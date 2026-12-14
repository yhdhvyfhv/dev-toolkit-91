interface GameConfig {
  renderScale: number;
  audioVolume: number;
  debugMode: boolean;
}

const DEFAULT_CONFIG: GameConfig = {
  renderScale: 1.0,
  audioVolume: 0.8,
  debugMode: false
};

/**
 * Overwrites defaults with user input using a functional cascade
 * for flexible game setting injection in dev-toolkit-91.
 */
export function loadConfig(userOverride: Partial<GameConfig>): GameConfig {
  const config = { ...DEFAULT_CONFIG, ...userOverride };
  
  return Object.freeze({
    ...config,
    renderScale: Math.max(0.1, Math.min(2.0, config.renderScale)),
    audioVolume: Math.max(0, Math.min(1, config.audioVolume))
  });
}

export const activeConfig = loadConfig({});