type GameTicker = () => boolean;

interface LootTable<T> {
    items: T[];
    weights: number[];
}

export function rollLoot<T>(table: LootTable<T>): T | null {
    if (table.items.length !== table.weights.length || table.items.length === 0) {
        return null;
    }
    const totalWeight = table.weights.reduce((sum, w) => sum + w, 0);
    let randomRoll = Math.random() * totalWeight;
    
    for (let i = 0; i < table.items.length; i++) {
        if (randomRoll < table.weights[i]) {
            return table.items[i];
        }
        randomRoll -= table.weights[i];
    }
    return table.items[table.items.length - 1];
}

export function createFrameThrottle(fps: number): GameTicker {
    const interval = 1000 / fps;
    let lastTime = 0;
    
    return () => {
        const now = performance.now();
        if (now - lastTime >= interval) {
            lastTime = now - ((now - lastTime) % interval);
            return true;
        }
        return false;
    };
}

export function interpolateVector(start: [number, number], end: [number, number], alpha: number): [number, number] {
    const clampedAlpha = Math.max(0, Math.min(1, alpha));
    return [
        start[0] + (end[0] - start[0]) * clampedAlpha,
        start[1] + (end[1] - start[1]) * clampedAlpha
    ];
}