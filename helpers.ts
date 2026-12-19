export type InputSchema<T> = { [K in keyof T]: (val: any) => boolean };

export const validateFrame = <T extends Record<string, any>>(
  data: T,
  schema: InputSchema<T>
): boolean => {
  return Object.keys(schema).every((key) => schema[key as keyof T](data[key]));
};

export const createBoundsChecker = (min: number, max: number) => (v: number) => v >= min && v <= max;

export const sanitizeInput = <T extends Record<string, any>>(
  input: any,
  schema: InputSchema<T>,
  defaults: T
): T => {
  if (typeof input !== 'object' || input === null) return defaults;
  
  const result = { ...defaults };
  for (const key in schema) {
    if (schema[key](input[key])) {
      result[key] = input[key];
    }
  }
  return result;
};

export const processInputLoop = <T extends Record<string, any>>(
  stream: any[],
  schema: InputSchema<T>,
  defaults: T,
  handler: (data: T) => void
): void => {
  for (const raw of stream) {
    try {
      const clean = sanitizeInput(raw, schema, defaults);
      if (validateFrame(clean, schema)) {
        handler(clean);
      }
    } catch (e) {
      console.warn('frame corruption detected, skipping packet');
    }
  }
};