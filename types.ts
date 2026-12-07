/**
 * core schema for gaming session telemetry
 * captures volatile frame metrics and state
 */
export type GameMetric = {
  readonly frameId: bigint;
  timestamp: number;
  delta: number;
};

/**
 * player status wrapper for dev-toolkit-91
 * allows dynamic key injection for experimental builds
 */
export interface PlayerProfile {
  uid: string;
  xp: number;
  level: number;
  metadata?: Record<string, unknown>;
}

/**
 * generic container for networked socket events
 */
export type SocketEvent<T> = {
  type: 'PING' | 'STATE_SYNC' | 'INPUT_PACKET';
  payload: T;
  checksum: string;
};

/**
 * buffer configuration for stream optimization
 */
export type BufferConfig = {
  readonly capacity: 1024 | 2048 | 4096;
  autoFlush: boolean;
  compression: 'lz4' | 'zstd' | 'none';
};

export const DEFAULT_CONFIG: BufferConfig = {
  capacity: 2048,
  autoFlush: true,
  compression: 'lz4'
};