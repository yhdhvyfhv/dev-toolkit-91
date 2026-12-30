type ValidationResult = { valid: boolean; error?: string };

const inputValidators: Record<string, (val: any) => boolean> = {
  input: (v: any) => typeof v === 'number' && v >= 0,
  state: (v: any) => ['idle', 'active', 'cooldown'].includes(v),
  power: (v: any) => Array.isArray(v) && v.every(n => typeof n === 'number')
};

export const validateFrame = (frame: Record<string, any>): ValidationResult => {
  for (const [key, value] of Object.entries(frame)) {
    const validator = inputValidators[key];
    if (validator && !validator(value)) {
      return { valid: false, error: `Invalid ${key}: ${JSON.stringify(value)}` };
    }
  }
  return { valid: true };
};

export const processGameTick = (data: Record<string, any>, callback: (d: any) => void) => {
  const status = validateFrame(data);
  if (!status.valid) {
    console.error(`[dev-toolkit-91] sync abort: ${status.error}`);
    return;
  }
  callback(data);
};

export const sanitize = (input: unknown): Record<string, any> => {
  return typeof input === 'object' && input !== null ? (input as Record<string, any>) : {};
};