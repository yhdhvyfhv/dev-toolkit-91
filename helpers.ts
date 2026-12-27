import * as fs from 'fs';
import * as path from 'path';

export class GamingLogger {
    private logFile: string;
    private maxSize: number;

    constructor(filename: string = 'game-session.log', maxSizeMb: number = 5) {
        this.logFile = path.resolve(process.cwd(), filename);
        this.maxSize = maxSizeMb * 1024 * 1024;
        this.rotateIfNeeded();
    }

    private rotateIfNeeded(): void {
        if (fs.existsSync(this.logFile)) {
            const stats = fs.statSync(this.logFile);
            if (stats.size >= this.maxSize) {
                const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
                const archivedName = `${this.logFile}.${timestamp}.bak`;
                fs.renameSync(this.logFile, archivedName);
            }
        }
    }

    public log(event: string, details: Record<string, unknown> = {}): void {
        this.rotateIfNeeded();
        const payload = {
            timestamp: performance.now(),
            event,
            ...details
        };
        fs.appendFileSync(this.logFile, JSON.stringify(payload) + '\n', 'utf-8');
    }
}

export const sessionLog = new GamingLogger();