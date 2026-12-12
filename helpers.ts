type RecursivePartial<T> = {
  [P in keyof T]?: T[P] extends (infer U)[] ? RecursivePartial<U>[] : T[P] extends object ? RecursivePartial<T[P]> : T[P];
};

export const loadConfig = <T extends object>(defaults: T, overrides: RecursivePartial<T> = {}): T => {
  const merge = (target: any, source: any): any => {
    for (const key of Object.keys(source)) {
      if (source[key] instanceof Object && key in target) {
        Object.assign(source[key], merge(target[key], source[key]));
      }
    }
    return { ...target, ...source };
  };
  return merge(defaults, overrides);
};

export interface GameSettings {
  audio: { volume: number; sfx: boolean };
  graphics: { resolution: string; fps: number };
}

export const defaultSettings: GameSettings = {
  audio: { volume: 80, sfx: true },
  graphics: { resolution: '1920x1080', fps: 60 }
};