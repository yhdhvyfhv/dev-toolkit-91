export type GameState = 'idle' | 'loading' | 'active' | 'paused';

interface ServiceContext {
  id: string;
  registry: Map<string, () => void>;
}

export class GameServiceManager {
  private state: GameState = 'idle';
  private context: ServiceContext = { id: 'dt91-core', registry: new Map() };

  public register(name: string, cleanup: () => void): void {
    this.context.registry.set(name, cleanup);
  }

  public async transition(next: GameState): Promise<void> {
    console.info(`Switching state: ${this.state} -> ${next}`);
    this.state = next;
  }

  public dispose(): void {
    this.context.registry.forEach((cleanup) => {
      try {
        cleanup();
      } catch (err) {
        console.error('Service cleanup failure', err);
      }
    });
    this.context.registry.clear();
  }

  public getStatus(): string {
    return `${this.context.id}:${this.state}`;
  }
}

export const singleton = new GameServiceManager();