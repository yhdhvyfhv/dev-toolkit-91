interface GameInput { action: string; timestamp: number; payload: Record<string, unknown>; }

const VALID_ACTIONS = new Set(['MOVE', 'ATTACK', 'INTERACT', 'JUMP']);

export class InputProcessor {
  private validate(input: unknown): input is GameInput {
    if (typeof input !== 'object' || input === null) return false;
    const { action, timestamp, payload } = input as any;
    return (
      typeof action === 'string' && VALID_ACTIONS.has(action) &&
      typeof timestamp === 'number' && Number.isFinite(timestamp) &&
      typeof payload === 'object' && payload !== null
    );
  }

  public processLoop(queue: unknown[]): void {
    for (const rawInput of queue) {
      if (!this.validate(rawInput)) {
        console.error('Malformed packet dropped:', rawInput);
        continue;
      }
      this.dispatch(rawInput);
    }
  }

  private dispatch(input: GameInput): void {
    const delta = Date.now() - input.timestamp;
    if (delta > 5000) return;
    console.log(`Executing ${input.action} with ${JSON.stringify(input.payload)}`);
  }
}