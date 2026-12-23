/**
 * Represents the spatial coordinates within the game world grid.
 */
export type Vector2D = [x: number, y: number];

/**
 * Configuration payload for initializing the game engine subsystems.
 */
export interface EngineConfig {
  readonly resolution: Vector2D;
  readonly maxFramerate: 30 | 60 | 120 | 144;
  readonly assetManifestPath: string;
  readonly enableVsync?: boolean;
}

/**
 * Defines distinct operational states for game entities.
 */
export enum EntityState {
  IDLE = 0x0,
  MOVING = 0x1,
  COMBAT = 0x2,
  EXHAUSTED = 0x4,
  VANISHED = 0x8,
}

/**
 * Core data structure for any renderable entity in dev-toolkit-91.
 */
export interface GameEntity {
  readonly id: string;
  name: string;
  position: Vector2D;
  state: EntityState;
  health: number;
  inventory: ReadonlyArray<string>;
}

/**
 * Utility type to extract readonly property keys from an entity.
 */
export type ReadonlyEntityKeys<T extends GameEntity> = {
  [K in keyof T]: T[K] extends Function ? never : K;
}[keyof T];

/**
 * Event payload dispatched during state transitions.
 */
export type StateTransitionEvent = {
  readonly entityId: string;
  readonly previousState: EntityState;
  readonly currentState: EntityState;
  readonly timestamp: number;
};