export type GameTick = number;
export type Vector2 = { x: number; y: number };
export type EntityId = string & { readonly __brand: unique symbol };

export interface GameObject {
  id: EntityId;
  position: Vector2;
  velocity: Vector2;
  active: boolean;
}

export type Effect = (target: GameObject) => void;

export interface GameState {
  entities: Map<EntityId, GameObject>;
  frame: GameTick;
  deltaTime: number;
}

export class EntityFactory {
  static create(id: string, x: number, y: number): GameObject {
    return {
      id: id as EntityId,
      position: { x, y },
      velocity: { x: 0, y: 0 },
      active: true
    };
  }
}

export type EntityQuery = {
  filter: (e: GameObject) => boolean;
  map: (e: GameObject) => any;
};

export const QuerySystem = {
  select: (entities: GameObject[], query: EntityQuery) => 
    entities.filter(query.filter).map(query.map)
};

export type SystemConfig = {
  tickRate: number;
  maxEntities: number;
  enablePhysics: boolean;
};