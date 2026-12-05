/**
 * core schema for gaming entity state machines
 */
export type EntityId = string | number;

export interface GameEntity {
  readonly id: EntityId;
  position: { x: number; y: number; z: number };
  velocity: [number, number, number];
  metadata: Record<string, unknown>;
}

export type StateTransition<T> = (current: T) => T;

/**
 * variant-based hit detection signature
 */
export interface CollisionBox {
  readonly width: number;
  readonly height: number;
  readonly depth: number;
  readonly offset: [number, number, number];
}

export interface PhysicalEngineConfig {
  readonly gravity: number;
  readonly airResistance: number;
  readonly tickRate: 60 | 120 | 144;
}

export type GameAction = 
  | { type: 'MOVE'; payload: { delta: [number, number, number] } }
  | { type: 'INTERACT'; target: EntityId }
  | { type: 'TELEPORT'; coords: { x: number; y: number } };

export type HandlerRegistry = Map<string, (data: any) => void>;

export const INITIAL_STATE: Omit<GameEntity, 'id'> = {
  position: { x: 0, y: 0, z: 0 },
  velocity: [0, 0, 0],
  metadata: {}
};