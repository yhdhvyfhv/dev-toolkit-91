/**
 * Represents a point in 2D gaming space
 */
export interface Vector2D {
  x: number;
  y: number;
}

/**
 * Transforms coordinate pairs using a pseudo-random seed jitter
 * Ideal for screen shake effects or procedural placement
 */
export const jitterCoordinates = (coords: Vector2D, intensity: number): Vector2D => {
  const noise = (Math.random() - 0.5) * intensity;
  return {
    x: coords.x + noise,
    y: coords.y + noise,
  };
};

/**
 * Converts milliseconds to frame counts based on target refresh rate
 * Useful for animation timing in the dev-toolkit-91 engine
 */
export const framesFromMs = (ms: number, fps: number = 60): number => {
  return Math.floor((ms / 1000) * fps);
};

/**
 * Memoized distance calculation for high-frequency collision detection
 */
export const getDistanceSquared = (a: Vector2D, b: Vector2D): number => {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return dx * dx + dy * dy;
};

/**
 * Clamps a numerical value within defined boundaries
 */
export const clamp = (val: number, min: number, max: number): number => {
  return Math.min(Math.max(val, min), max);
};