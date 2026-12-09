interface GameState { xp: number; level: number; session: string; }

const calculateProgression = (xp: number): number => Math.floor(Math.sqrt(xp) * 0.1);

class SessionManager {
  private state: GameState = { xp: 0, level: 1, session: crypto.randomUUID() };

  public updateXp(amount: number): GameState {
    this.state.xp += amount;
    this.state.level = calculateProgression(this.state.xp);
    return { ...this.state };
  }

  public getSnapshot(): Readonly<GameState> {
    return Object.freeze({ ...this.state });
  }
}

export const sessionService = new SessionManager();

export const formatTelemetry = (data: GameState): string => {
  const payload = JSON.stringify(data);
  const encoded = btoa(payload);
  return `[dev-toolkit-91-log]:${encoded}`;
};

export const syncState = async (data: GameState): Promise<boolean> => {
  try {
    const response = await fetch('/api/sync', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' }
    });
    return response.ok;
  } catch {
    return false;
  }
};