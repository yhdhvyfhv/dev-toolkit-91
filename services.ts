type FrameCallback = (delta: number) => void;

interface QuantumBuffer<T> {
    push(item: T): void;
    flush(): T[];
}

class ChronoCache<T> {
    private store = new Map<string, { value: T; expiry: number }>();
    constructor(private defaultTtl: number = 1000) {}
    
    public set(key: string, value: T, ttl: number = this.defaultTtl): void {
        this.store.set(key, { value, expiry: performance.now() + ttl });
    }
    
    public get(key: string): T | undefined {
        const entry = this.store.get(key);
        if (!entry) return undefined;
        if (performance.now() > entry.expiry) {
            this.store.delete(key);
            return undefined;
        }
        return entry.value;
    }
}

export function createQuantumPipeline<T>(capacity: number): QuantumBuffer<T> {
    let memoryLane: T[] = [];
    return {
        push(item: T): void {
            if (memoryLane.length >= capacity) {
                memoryLane.shift();
            }
            memoryLane.push(item);
        },
        flush(): T[] {
            const batch = memoryLane;
            memoryLane = [];
            return batch;
        }
    };
}

export const entityOptimizer = new ChronoCache<any>(5000);