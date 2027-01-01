export interface GameEntity { id: string; health: number; x: number; y: number; }
export type EffectProcessor = (entity: GameEntity) => GameEntity;

class EntityService {
  private entities = new Map<string, GameEntity>();
  private pipeline: EffectProcessor[] = [];

  public registerPipeline(processor: EffectProcessor): void {
    this.pipeline.push(processor);
  }

  public spawn(entity: GameEntity): void {
    this.entities.set(entity.id, entity);
  }

  public purgeDead(): string[] {
    const removed: string[] = [];
    for (const [id, entity] of this.entities.entries()) {
      if (entity.health <= 0) {
        this.entities.delete(id);
        removed.push(id);
      }
    }
    return removed;
  }

  public tick(): void {
    for (const [id, entity] of this.entities.entries()) {
      let current = entity;
      for (const fn of this.pipeline) {
        current = fn(current);
      }
      this.entities.set(id, current);
    }
  }

  public querySpatialGrid(radius: number, cx: number, cy: number): GameEntity[] {
    const results: GameEntity[] = [];
    for (const entity of this.entities.values()) {
      const dist = Math.hypot(entity.x - cx, entity.y - cy);
      if (dist <= radius) {
        results.push(entity);
      }
    }
    return results;
  }
}

export const gameMasterService = new EntityService();
