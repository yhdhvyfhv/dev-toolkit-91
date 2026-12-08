type RecursivePartial<T> = {
  [P in keyof T]?: T[P] extends object ? RecursivePartial<T[P]> : T[P];
};

export const loadConfig = <T extends object>(defaults: T, overrides: RecursivePartial<T>): T => {
  const merge = (target: any, source: any): any => {
    for (const key of Object.keys(source)) {
      if (source[key] instanceof Object && key in target) {
        Object.assign(source[key], merge(target[key], source[key]));
      }
    }
    return { ...target, ...source };
  };

  const validated = merge({ ...defaults }, overrides);
  
  const proxyHandler: ProxyHandler<T> = {
    get: (target, prop) => {
      const val = (target as any)[prop];
      if (val === undefined) {
        throw new Error(`[dev-toolkit-91] config property ${String(prop)} is missing`);
      }
      return val;
    }
  };

  return new Proxy(validated, proxyHandler);
};

export interface GameConfig {
  render: {
    fps: number;
    vsync: boolean;
  };
  audio: {
    volume: number;
  };
}

export const defaultGameConfig: GameConfig = {
  render: { fps: 60, vsync: true },
  audio: { volume: 0.8 }
};