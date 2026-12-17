import { GameInput, ProcessResult } from './types';

const CHEAT_CODES = new Set(['IDDQD', 'IDKFA', 'UPUPDOWNRIGHT']);

export function validateAndProcessInput(input: unknown): ProcessResult {
  if (!input || typeof input !== 'object') {
    return { success: false, reason: 'Void input detected, reality glitch avoided' };
  }
  
  const raw = input as Record<string, unknown>;
  const seq = String(raw.sequence ?? '').toUpperCase();
  const ticks = Number(raw.ticks ?? 0);

  if (Number.isNaN(ticks) || ticks < 0 || ticks > 9999) {
    return { success: false, reason: 'Temporal anomaly: tick count out of bounds' };
  }

  const isGodMode = CHEAT_CODES.has(seq);
  const payload: GameInput = { sequence: seq, ticks, isGodMode };

  return {
    success: true,
    data: payload,
    sanitizedAt: Math.floor(performance.now())
  };
}