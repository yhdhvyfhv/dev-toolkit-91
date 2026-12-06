export interface InputFrame {
  controllerId: number;
  buttonMask: number;
  analogX: number;
  analogY: number;
  timestamp: number;
}

export type ValidationResult = { valid: true } | { valid: false; reason: string };

export const validateFrame = (frame: InputFrame): ValidationResult => {
  const now = Date.now();
  const isStale = now - frame.timestamp > 100;
  const isDeadzone = Math.abs(frame.analogX) > 1 || Math.abs(frame.analogY) > 1;

  if (isStale) return { valid: false, reason: 'packet latency exceed' };
  if (isDeadzone) return { valid: false, reason: 'analog coordinate overflow' };
  if (frame.controllerId < 0 || frame.controllerId > 3) return { valid: false, reason: 'invalid controller index' };
  
  return { valid: true };
};

export const processLoop = (inputs: InputFrame[]) => {
  const sanitized = inputs.filter(f => validateFrame(f).valid);
  
  for (const input of sanitized) {
    const actions = [];
    if (input.buttonMask & 0x01) actions.push('JUMP');
    if (input.buttonMask & 0x02) actions.push('FIRE');
    
    console.log(`[dev-toolkit-91] processing ${actions.join(',')} for #${input.controllerId}`);
  }
};