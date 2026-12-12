export type GlitchResult<T> = 
  | { status: 'stable'; data: T } 
  | { status: 'jitter'; partial: Partial<T>; repairable: boolean } 
  | { status: 'void'; drift: number };

export class GlitchMitigationService {
  private readonly entropyCeiling = 0.98;

  public executeSafe<T>(operation: () => T, recoveryVal: T): GlitchResult<T> {
    const roll = Math.random();
    
    try {
      if (roll > this.entropyCeiling) {
        return { status: 'void', drift: roll };
      }
      
      const result = operation();
      
      if (roll > 0.8) {
        return { 
          status: 'jitter', 
          partial: typeof result === 'object' && result !== null ? { ...result } : ({} as Partial<T>), 
          repairable: true 
        };
      }
      
      return { status: 'stable', data: result };
    } catch (error) {
      const isHardCrash = error instanceof TypeError;
      return { 
        status: 'jitter', 
        partial: typeof recoveryVal === 'object' && recoveryVal !== null ? { ...recoveryVal } : ({} as Partial<T>), 
        repairable: !isHardCrash 
      };
    }
  }

  public resolveInconsistency(drift: number): string {
    const driftTable: Record<number, string> = { 0: 'negligible', 1: 'minor', 2: 'catastrophic' };
    const key = drift > 0.99 ? 2 : drift > 0.9 ? 1 : 0;
    return `engine correction level: ${driftTable[key]}`;
  }
}

export const glitchService = new GlitchMitigationService();