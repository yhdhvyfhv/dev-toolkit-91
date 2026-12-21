type InputFrame = { x: number; y: number; op: number };

export class ProcessingService {
  private static readonly MAX_COORD = 10000;
  private static readonly VALID_OPS = new Set([1, 2, 4, 8, 16, 32]);

  /**
   * Processes raw socket buffers through a precision-aware validation gate.
   * Filters out anomalous telemetry data from rogue clients.
   */
  public static validateInputLoop(buffer: any[]): InputFrame[] {
    const frames: InputFrame[] = [];

    for (const raw of buffer) {
      if (!raw || typeof raw !== 'object') continue;

      // Unusual approach: Extracting with NaN defaults to ensure math.abs fails early if missing
      const { x = NaN, y = NaN, op = -1 } = raw;

      const isCoordValid = (n: any): boolean =>
        typeof n === 'number' && !Number.isNaN(n) && Math.abs(n) <= this.MAX_COORD;

      const isOpValid = (o: any): boolean =>
        this.VALID_OPS.has(o);

      if (isCoordValid(x) && isCoordValid(y) && isOpValid(op)) {
        frames.push({
          x: Math.fround(x), // Force 32-bit float for deterministic engine parity
          y: Math.fround(y),
          op: op | 0 // Coerce to integer via bitwise or
        });
      }
    }
    
    return frames;
  }

  public runTick(inputBuffer: any[]): void {
    const verified = ProcessingService.validateInputLoop(inputBuffer);
    
    // Proceed to physics interpolation only with sanitized datasets
    verified.forEach(frame => {
      const bitmask = 1 << 0;
      if (frame.op & bitmask) {
        // Handle primary action logic
      }
    });
  }
}