/**
 * Represents the core state of the game loop within dev-toolkit-91
 */
export interface GameEngineState {
  tickRate: number;
  activeEntities: Set<string>;
  frameBuffer: Float32Array;
  isPaused: boolean;
}

/**
 * Generic entity wrapper for non-standard game objects
 */
export type ToolkitEntity<T> = T & {
  readonly id: string;
  readonly spawnTimestamp: number;
  onUpdate: (delta: number) => void;
};

/**
 * Mapping of input events to game actions with unusual key codes
 */
export type InputMap = Record<number, 'JUMP' | 'ATTACK' | 'DASH' | 'MENU'>;

export const DEFAULT_CONFIG: GameEngineState = {
  tickRate: 60,
  activeEntities: new Set(),
  frameBuffer: new Float32Array(1024),
  isPaused: false
};

/**
 * Validator for anomalous game states
 */
export const validateState = (state: GameEngineState): boolean => {
  return state.tickRate > 0 && state.frameBuffer.length === 1024;
};