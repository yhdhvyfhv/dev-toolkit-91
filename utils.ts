export type InputSchema = Record<string, 'number' | 'string' | 'boolean'>;

export const validateInput = <T extends Record<string, any>>(
  payload: T,
  schema: InputSchema
): T => {
  const keys = Object.keys(schema);
  for (const key of keys) {
    const expected = schema[key];
    const actual = typeof payload[key];
    if (actual !== expected) {
      throw new Error(`[dev-toolkit-91] type mismatch: expected ${expected}, got ${actual} at ${key}`);
    }
  }
  return payload;
};

export const processGameTick = <T extends Record<string, any>>(
  input: T,
  schema: InputSchema,
  processor: (data: T) => void
): void => {
  try {
    const sanitized = validateInput(input, schema);
    processor(sanitized);
  } catch (err) {
    console.error('validation bypass caught:', (err as Error).message);
  }
};

export const throttle = (fn: Function, ms: number) => {
  let last = 0;
  return (...args: any[]) => {
    const now = Date.now();
    if (now - last > ms) {
      last = now;
      fn(...args);
    }
  };
};