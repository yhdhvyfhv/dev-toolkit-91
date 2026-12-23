import * as fs from 'fs';
import * as path from 'path';

export interface LoggerConfig {
    logDir: string;
    maxFileSizeKB: number;
    maxFiles: number;
}

export class GamingLogger {
    private currentFile: string;
    
    constructor(private config: LoggerConfig) {
        if (!fs.existsSync(config.logDir)) {
            fs.mkdirSync(config.logDir, { recursive: true });
        }
        this.currentFile = path.join(config.logDir, 'game-session.log');
    }

    public log(message: string, level: 'INFO' | 'WARN' | 'ERROR' = 'INFO'): void {
        const timestamp = new Date().toISOString();
        const entry = `[${timestamp}] [${level}] ${message}\n`;
        
        this.rotateIfNeeded(Buffer.byteLength(entry, 'utf8'));
        fs.appendFileSync(this.currentFile, entry, { encoding: 'utf8' });
    }

    private rotateIfNeeded(incomingBytes: number): void {
        if (!fs.existsSync(this.currentFile)) return;
        const stats = fs.statSync(this.currentFile);
        const sizeKB = (stats.size + incomingBytes) / 1024;

        if (sizeKB > this.config.maxFileSizeKB) {
            for (let i = this.config.maxFiles - 1; i >= 1; i--) {
                const oldName = path.join(this.config.logDir, `game-session.${i}.log`);
                const newName = path.join(this.config.logDir, `game-session.${i + 1}.log`);
                if (fs.existsSync(oldName)) {
                    if (i + 1 <= this.config.maxFiles) {
                        fs.renameSync(oldName, newName);
                    } else {
                        fs.unlinkSync(oldName);
                    }
                }
            }
            const firstBackup = path.join(this.config.logDir, 'game-session.1.log');
            fs.renameSync(this.currentFile, firstBackup);
        }
    }
}