/**
 * Telemetry service for dev-toolkit-91
 * Tracks player interactions via high-frequency emitters
 */

export interface TelemetryEvent {
  id: string;
  timestamp: number;
  payload: Record<string, unknown>;
}

export type EventProcessor = (event: TelemetryEvent) => Promise<void>;

export class GamingTelemetryService {
  private buffer: TelemetryEvent[] = [];

  /**
   * Records a game state change into the local buffer
   * @param event The event object containing game metadata
   */
  public record(event: TelemetryEvent): void {
    this.buffer.push({ ...event, timestamp: Date.now() });
  }

  /**
   * Flushes telemetry data to the remote sink using an async strategy
   * @param processor Callback function to handle the actual network transmission
   */
  public async flush(processor: EventProcessor): Promise<void> {
    const batch = [...this.buffer];
    this.buffer = [];

    const tasks = batch.map(async (ev) => {
      try {
        await processor(ev);
      } catch (err) {
        console.error(`Telemetry delivery failed for ${ev.id}:`, err);
      }
    });

    await Promise.all(tasks);
  }

  public get pendingCount(): number {
    return this.buffer.length;
  }
}

export const telemetry = new GamingTelemetryService();