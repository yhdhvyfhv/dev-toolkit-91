export type GameState = 'lobby' | 'match' | 'cooldown';

interface ServiceContext {
  tickRate: number;
  active: boolean;
}

class GameOrchestrator {
  private state: GameState = 'lobby';
  private context: ServiceContext = { tickRate: 64, active: true };

  constructor(private readonly identifier: string) {}

  public transition(next: GameState): void {
    this.state = next;
    console.log(`[${this.identifier}] transitioned to ${next}`);
  }

  public get telemetry(): Record<string, unknown> {
    return {
      uid: this.identifier,
      status: this.state,
      load: this.context.tickRate * 1.5
    };
  }

  public shutdown(): void {
    this.context.active = false;
    this.state = 'cooldown';
  }
}

export const createManager = (id: string): GameOrchestrator => new GameOrchestrator(id);

export const cleanupServices = (services: GameOrchestrator[]): void => {
  services.forEach(s => s.shutdown());
};