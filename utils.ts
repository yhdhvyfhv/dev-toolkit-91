export class GamingError extends Error {
  constructor(public code: string, message: string, public context?: Record<string, unknown>) {
    super(message);
    this.name = 'GamingError';
  }
}

export const safeExecute = <T>(fn: () => T, fallback: T, errorCode: string): T => {
  try {
    return fn();
  } catch (err) {
    console.error(`[dev-toolkit-91] Caught ${errorCode}:`, err);
    return fallback;
  }
};

export const assertGameState = (condition: boolean, stateName: string): void => {
  if (!condition) {
    throw new GamingError('INVALID_STATE', `Corruption detected in ${stateName}`, { timestamp: Date.now() });
  }
};

export const recoverFromEnginePanic = (error: unknown, resetState: () => void): void => {
  const isEnginePanic = error instanceof GamingError && error.code === 'ENGINE_PANIC';
  if (isEnginePanic) {
    console.warn('Initiating emergency state recovery...');
    resetState();
  } else {
    throw error;
  }
};

export const validateAssetLoad = <T>(asset: T | null | undefined, assetId: string): T => {
  if (asset === null || asset === undefined) {
    throw new GamingError('ASSET_MISSING', `Critical asset load failure: ${assetId}`);
  }
  return asset;
};