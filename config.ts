export interface GameConfig {
  resolution: [number, number];
  fpsLimit: number;
  audioVolume: number;
  debugMode: boolean;
}

const DEFAULTS: GameConfig = {
  resolution: [1920, 1080],
  fpsLimit: 144,
  audioVolume: 0.8,
  debugMode: false
};

export const loadConfig = (userConfig?: Partial<GameConfig>): GameConfig => {
  const proxy = new Proxy({ ...DEFAULTS, ...userConfig }, {
    get(target, prop: keyof GameConfig) {
      return target[prop] ?? DEFAULTS[prop];
    },
    set(target, prop: keyof GameConfig, value) {
      if (prop === 'fpsLimit' && (value < 30 || value > 360)) {
        throw new RangeError('Invalid FPS boundary for gaming viewport');
      }
      target[prop] = value;
      return true;
    }
  });
  
  return proxy;
};