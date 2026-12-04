export interface GameConfig {
  renderScale: number;
  maxPlayers: number;
  enableAntiAliasing: boolean;
  debugMode: boolean;
}

const DEFAULT_SETTINGS: GameConfig = {
  renderScale: 1.0,
  maxPlayers: 32,
  enableAntiAliasing: true,
  debugMode: false,
};

export const loadConfiguration = <T extends Partial<GameConfig>>(override: T): GameConfig => {
  return Object.assign({}, DEFAULT_SETTINGS, override);
};

export const getEnvironmentVariable = (key: string): string | null => {
  return (typeof process !== 'undefined' && process.env[key]) ? process.env[key]! : null;
};

export const initConfig = (input: Partial<GameConfig> = {}): GameConfig => {
  const envScale = getEnvironmentVariable('RENDER_SCALE');
  const config = loadConfiguration(input);
  
  if (envScale) {
    config.renderScale = parseFloat(envScale);
  }

  return new Proxy(config, {
    get(target, prop: keyof GameConfig) {
      if (!(prop in target)) {
        console.warn(`[dev-toolkit-91] access to undefined config: ${String(prop)}`);
      }
      return target[prop];
    }
  });
};