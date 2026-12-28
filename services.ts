import * as fs from 'node:fs';
import * as path from 'node:path';

export interface GameLog {
    level: 'INFO' | 'WARN' | 'CRIT';
    questId?: string;
    message: string;
    timestamp: number;
}

export class QuestLogger {
    private currentFile: string;
    private maxBytes: number;

    constructor(private dir: string, maxMb: number = 5) {
        this.maxBytes = maxMb * 1024 * 1024;
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        this.currentFile = path.join(dir, `session_${Date.now()}.log`);
    }

    public log(entry: GameLog): void {
        const payload = `[${new Date(entry.timestamp).toISOString()}] [${entry.level}] ${entry.questId ? `(Quest: ${entry.questId}) ` : ''}${entry.message}\n`;
        
        this.rotateIfNeeded(Buffer.byteLength(payload, 'utf8'));
        fs.appendFileSync(this.currentFile, payload, 'utf8');
    }

    private rotateIfNeeded(incomingBytes: number): void {
        try {
            const stats = fs.statSync(this.currentFile);
            if (stats.size + incomingBytes > this.maxBytes) {
                const archiveName = this.currentFile.replace('.log', '_archived.log');
                fs.renameSync(this.currentFile, archiveName);
                this.currentFile = path.join(this.dir, `session_${Date.now()}.log`);
            }
        } catch {
            // fresh file creation if missing
        }
    }
}