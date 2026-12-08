export type InputSchema<T> = (data: unknown) => T | never;

export const validateInput = <T>(schema: InputSchema<T>, raw: unknown): T | null => {
  try {
    return schema(raw);
  } catch (err) {
    console.error(`[dev-toolkit-91] validation failure: ${err instanceof Error ? err.message : 'unknown constraint breach'}`);
    return null;
  }
};

export const createBoundsGuard = (min: number, max: number): InputSchema<number> => (data: unknown) => {
  const val = typeof data === 'number' ? data : NaN;
  if (Number.isNaN(val) || val < min || val > max) {
    throw new Error(`value ${val} outside gaming bounds [${min}, ${max}]`);
  }
  return val;
};

export const processMainLoop = <T>(data: unknown[], schema: InputSchema<T>, callback: (item: T) => void) => {
  data.forEach((input) => {
    const validated = validateInput(schema, input);
    if (validated !== null) {
      callback(validated);
    } else {
      console.warn('skipping frame due to integrity loss');
    }
  });
};