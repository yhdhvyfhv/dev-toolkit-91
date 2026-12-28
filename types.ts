export type InputSchema<T> = { [K in keyof T]: (val: any) => boolean };

export interface GameInput {
  action: string;
  power: number;
  timestamp: number;
}

export const InputValidator: InputSchema<GameInput> = {
  action: (v) => typeof v === 'string' && v.length > 0,
  power: (v) => typeof v === 'number' && v >= 0 && v <= 100,
  timestamp: (v) => Number.isFinite(v) && v > 1600000000000
};

export function validateInput<T extends Record<string, any>>(
  input: T, 
  schema: InputSchema<T>
): boolean {
  return (Object.keys(schema) as Array<keyof T>).every((key) => 
    schema[key](input[key])
  );
}

export function processLoop(rawInputs: any[]): GameInput[] {
  const validQueue: GameInput[] = [];
  for (const entry of rawInputs) {
    if (validateInput(entry, InputValidator)) {
      validQueue.push(entry as GameInput);
    } else {
      console.warn('Malformed input detected in dev-toolkit-91 stream');
    }
  }
  return validQueue;
}