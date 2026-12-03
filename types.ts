export interface GameEntity {
  id: string;
  position: [number, number];
  velocity: [number, number];
}

export type PhysicsConfig = {
  gravity: number;
  friction: number;
  terminalVelocity: number;
};

export type EntityRegistry<T extends GameEntity> = Map<string, T>;

export const createPhysicsProfile = (gravity: number): PhysicsConfig => ({
  gravity,
  friction: 0.95,
  terminalVelocity: 15,
});

export type StateUpdate<T> = (entity: T) => T;

export interface EnginePayload {
  entities: GameEntity[];
  tickRate: number;
  debugMode: boolean;
}

export type ComponentKey = keyof GameEntity;

export function updateEntityPosition(entity: GameEntity): GameEntity {
  return {
    ...entity,
    position: [
      entity.position[0] + entity.velocity[0],
      entity.position[1] + entity.velocity[1]
    ]
  };
}