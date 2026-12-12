/**
 * Telemetry service for dev-toolkit-91 tracking
 */

interface SessionMetric {
  readonly playerId: string;
  readonly latency: number;
  readonly gameEngine: 'godot' | 'unity' | 'unreal';
  readonly timestamp: number;
}

export type EnginePayload = Omit<SessionMetric, 'timestamp'>;

/**
 * Dispatches hardware diagnostics to the gaming backend
 * @param payload Metric data captured from game state
 */
export const dispatchTelemetry = async (payload: EnginePayload): Promise<boolean> => {
  const packet: SessionMetric = {
    ...payload,
    timestamp: Date.now(),
  };

  try {
    const response = await fetch('https://api.dev-toolkit-91.io/telemetry', {
      method: 'POST',
      body: JSON.stringify(packet),
      headers: { 'Content-Type': 'application/json' },
    });
    return response.ok;
  } catch (err) {
    console.error('Telemetric ingestion failure:', err);
    return false;
  }
};

/**
 * Normalizes tick-rate variance for netcode calculations
 */
export const normalizeTick = (delta: number, tickRate: number = 60): number => {
  const factor = 1000 / tickRate;
  return Math.round(delta / factor) * factor;
};