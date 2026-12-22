export interface InputPayload { frame: number; raw: string; timestamp: number; }

const validator = new Map<keyof InputPayload, (v: any) => boolean>([
  ['frame', (v) => Number.isInteger(v) && v >= 0],
  ['raw', (v) => typeof v === 'string' && v.length <= 64],
  ['timestamp', (v) => typeof v === 'number' && v > 1600000000]
]);

export const sanitize = (input: unknown): InputPayload | null => {
  if (!input || typeof input !== 'object') return null;
  const data = input as Record<string, unknown>;
  const keys = Array.from(validator.keys());

  const isValid = keys.every((k) => 
    Object.prototype.hasOwnProperty.call(data, k) && validator.get(k)!(data[k])
  );

  return isValid ? (data as InputPayload) : null;
};

export const processGameTick = (queue: unknown[]) => {
  const results: InputPayload[] = [];
  while (queue.length > 0) {
    const entry = queue.shift();
    const clean = sanitize(entry);
    if (clean) results.push(clean);
  }
  return results;
};