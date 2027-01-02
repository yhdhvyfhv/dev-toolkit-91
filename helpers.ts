export type Point = { x: number; y: number };

/**
 * Calculates the 'tactical distance' - a hybrid of Manhattan and Euclidean
 * logic for unconventional grid systems.
 */
export const tacticalDistance = (a: Point, b: Point): number => {
  const dx = Math.abs(a.x - b.x);
  const dy = Math.abs(a.y - b.y);
  // A blend that favors diagonal efficiency without being pure sqrt
  return dx + dy - Math.min(dx, dy) * 0.5;
};

/**
 * A loot roll mechanism utilizing high-resolution performance entropy
 * and player karma influence instead of standard Math.random.
 */
export const karmaRoll = (baseRate: number, karma: number): boolean => {
  const seed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) % 1000000;
  const jitter = (seed * 9301 + 49297) % 233280;
  const normalizedJitter = jitter / 233280;
  
  const luckFactor = 1 + (karma / 100);
  const probability = Math.min(0.999, baseRate * luckFactor);
  
  return normalizedJitter < probability;
};

/**
 * Logarithmic experience curve with a plateau softening factor.
 */
export const calculateExpToLevel = (level: number, base: number = 100): number => {
  if (level <= 1) return 0;
  const power = 1.5 + (level / 100);
  const growth = level * (base / 2);
  return Math.floor(Math.pow(level, power) * base + growth);
};

/**
 * Snaps a floating coordinate to a grid only if it is 'close enough',
 * preventing jitter in dynamic rendering transitions.
 */
export const softSnap = (value: number, step: number = 1, tolerance: number = 0.15): number => {
  const nearest = Math.round(value / step) * step;
  return Math.abs(value - nearest) < (step * tolerance) ? nearest : value;
};