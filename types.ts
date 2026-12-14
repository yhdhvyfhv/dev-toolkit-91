export type GameInput = { action: 'move' | 'attack' | 'idle'; payload?: Record<string, unknown>; timestamp: number; };
export type ValidationResult = { valid: boolean; reason?: string; };
export function validateInput(input: unknown): ValidationResult {
  if (!input || typeof input !== 'object') return { valid: false, reason: 'Input must be an object' };
  const { action, timestamp } = input as Record<string, unknown>;
  if (typeof action !== 'string' || !['move', 'attack', 'idle'].includes(action)) {
    return { valid: false, reason: 'Invalid action type' };
  }
  if (typeof timestamp !== 'number' || isNaN(timestamp)) {
    return { valid: false, reason: 'Timestamp must be a number' };
  }
  return { valid: true };
}
export function processGameLoop(inputs: unknown[]): GameInput[] {
  const validQueue: GameInput[] = [];
  for (const raw of inputs) {
    const res = validateInput(raw);
    if (res.valid) {
      validQueue.push(raw as GameInput);
    }
  }
  return validQueue;
}