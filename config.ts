export interface GameInput { raw: string; timestamp: number; sequence: number; }

const SCHEMA_REGEX = /^[A-Z0-9]{4,12}$/;

export const validateInput = (input: unknown): input is GameInput => {
  if (typeof input !== 'object' || input === null) return false;
  const { raw, timestamp, sequence } = input as any;
  return (
    typeof raw === 'string' &&
    SCHEMA_REGEX.test(raw) &&
    Number.isInteger(timestamp) &&
    Number.isInteger(sequence)
  );
};

export const processInputLoop = (buffer: unknown[]): GameInput[] => {
  const validEvents: GameInput[] = [];
  for (const entry of buffer) {
    try {
      if (validateInput(entry)) {
        validEvents.push(entry);
      } else {
        console.warn('Malformed input detected in stream', entry);
      }
    } catch (err) {
      console.error('Fatal stream corruption detected', err);
    }
  }
  return validEvents;
};