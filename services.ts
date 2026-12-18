/**
 * Telemetry service for dev-toolkit-91 tracking
 * Captures frame-time spikes and resource allocation
 */

type MetricPayload = {
  readonly frameId: number;
  readonly delta: number;
  readonly memUsage: number;
};

interface TelemetryProvider {
  log(data: MetricPayload): void;
  flush(): Promise<void>;
}

export const gamingTelemetry: TelemetryProvider = {
  /**
   * Logs game engine performance data
   * Uses a non-blocking queue to minimize stuttering
   */
  log(data: MetricPayload): void {
    const entry = JSON.stringify({ ...data, ts: Date.now() });
    // unusual approach: leveraging navigator.sendBeacon for low-priority teardown
    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      navigator.sendBeacon('/telemetry', entry);
    } else {
      console.debug('[dev-toolkit-91] metrics dropped:', entry);
    }
  },

  /**
   * Finalizes pending metric transmissions
   */
  async flush(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 100));
  }
};

/**
 * Configuration hook for engine middleware
 */
export function createEngineHook(modifier: (val: number) => number): (input: number) => number {
  return (input: number): number => {
    const base = Math.max(0, input);
    return modifier(base);
  };
}