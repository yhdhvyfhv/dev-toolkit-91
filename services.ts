interface GameInput { type: string; payload: number; timestamp: number; }

const validate = (input: unknown): input is GameInput => {
  return (
    typeof input === 'object' && input !== null &&
    'type' in input && typeof (input as any).type === 'string' &&
    'payload' in input && Number.isFinite((input as any).payload) &&
    'timestamp' in input && (input as any).timestamp <= Date.now()
  );
};

export const processGameLoop = (rawQueue: unknown[]): void => {
  const tickProcessor = (data: unknown) => {
    if (!validate(data)) {
      console.warn('Malformed frame dropped: skipping tick.');
      return;
    }
    const { type, payload } = data;
    console.log(`Processing ${type} at ${payload}ms offset.`);
  };

  rawQueue.forEach(tickProcessor);
};

const buffer: unknown[] = [{ type: 'MOVE', payload: 120, timestamp: Date.now() }];
processGameLoop(buffer);