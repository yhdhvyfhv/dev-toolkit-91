type DeepPartial<T> = { [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]; };

interface GameConfig {
  graphics: { resolution: string; vsync: boolean; fpsCap: number };
  audio: { masterVolume: number; sfxMuted: boolean };
}

const DEFAULT_CONFIG: GameConfig = {
  graphics: { resolution: '3840x2160', vsync: false, fpsCap: 240 },
  audio: { masterVolume: 0.8, sfxMuted: false }
};

function deepMerge<T>(target: T, source: DeepPartial<T>): T {
  const result = { ...target };
  for (const key of Object.keys(source) as (keyof T)[]) {
    const val = source[key];
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      result[key] = deepMerge(target[key], val as DeepPartial<T[keyof T]>);
    } else if (val !== undefined) {
      result[key] = val as T[keyof T];
    }
  }
  return result;
}

export function loadConfig(userConfig: DeepPartial<GameConfig> = {}): GameConfig {
  const envOverrides: DeepPartial<GameConfig> = {
    graphics: { fpsCap: process.env.FPS_CAP ? parseInt(process.env.FPS_CAP, 10) : undefined }
  };
  return deepMerge(deepMerge(DEFAULT_CONFIG, userConfig), envOverrides);
}