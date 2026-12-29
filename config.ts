export type GameEnvironment = 'arcade' | 'simulation' | 'tournament';

interface GameSettings {
  readonly tickRate: number;
  readonly gravity: number;
  readonly seed: string;
  readonly debug: boolean;
}

const DEFAULTS: GameSettings = {
  tickRate: 144,
  gravity: -9.81,
  seed: Math.random().toString(36).substring(7),
  debug: false,
};

class ConfigEngine {
  private readonly manifest: GameSettings;

  constructor(overrides: Partial<GameSettings> = {}) {
    this.manifest = Object.freeze({ ...DEFAULTS, ...overrides });
  }

  public get<K extends keyof GameSettings>(key: K): GameSettings[K] {
    const value = this.manifest[key];
    if (value === undefined) throw new Error(`config key ${key} is missing`);
    return value;
  }

  public get physicsStep(): number {
    return Math.abs(this.manifest.gravity) / this.manifest.tickRate;
  }

  public deriveProxyConfig() {
    return new Proxy(this.manifest, {
      get: (target, prop: string) => {
        const key = prop as keyof GameSettings;
        if (key === 'debug') return target.debug || !!(globalThis as any).DEBUG_MODE;
        return target[key];
      }
    });
  }
}

export const EngineConfig = new ConfigEngine({
  tickRate: 60,
  gravity: -12.5,
});

export const LiveSettings = EngineConfig.deriveProxyConfig();