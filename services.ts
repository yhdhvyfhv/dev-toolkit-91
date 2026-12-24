interface FrameMetric {
  readonly stamp: number;
  readonly delta: number;
}

type FrameOptimizer = (metrics: readonly FrameMetric[]) => number;

class VSyncQuantumBooster {
  private history: FrameMetric[] = [];
  private readonly capacity: number = 64;

  public constructor(private readonly targetHz: number = 144) {}

  public record(delta: number): void {
    const stamp = globalThis.performance?.now() ?? Date.now();
    this.history.push({ stamp, delta });
    if (this.history.length > this.capacity) {
      this.history.shift();
    }
  }

  public readonly optimize: FrameOptimizer = (metrics) => {
    if (metrics.length < 2) return 1.0;
    const sum = metrics.reduce((acc, m) => acc + m.delta, 0);
    const avg = sum / metrics.length;
    const ideal = 1000 / this.targetHz;
    const variance = Math.abs(avg - ideal);
    return Math.max(0.5, Math.min(2.0, Number((ideal / (avg || ideal)).toFixed(4))));
  };

  public flush(): number {
    const factor = this.optimize(this.history);
    this.history = [];
    return factor;
  }
}

export const booster = new VSyncQuantumBooster();
export type { FrameMetric, FrameOptimizer };
