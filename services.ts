import * as fs from 'fs';
import * as path from 'path';

export class GameLogger {
    private logPath: string;
    private maxBytes: number;

    constructor(dir: string = './logs', maxBytes: number = 1024 * 1024) {
        this.logPath = path.resolve(dir);
        this.maxBytes = maxBytes;
        if (!fs.existsSync(this.logPath)) {
            fs.mkdirSync(this.logPath, { recursive: true });
        }
    }

    public write(tag: string, message: string): void {
        const timestamp = new Date().toISOString();
        const entry = `[${timestamp}] [${tag.toUpperCase()}] ${message}\n`;
        const file = path.join(this.logPath, 'session.log');
        
        this.rotateIfNeeded(file);
        fs.appendFileSync(file, entry, 'utf8');
    }

    private rotateIfNeeded(file: string): void {
        if (!fs.existsSync(file)) return;
        const stats = fs.statSync(file);
        if (stats.size >= this.maxBytes) {
            const archive = file.replace('.log', `_${Date.now()}.bak`);
            fs.renameSync(file, archive);
            this.pruneOldBackups();
        }
    }

    private pruneOldBackups(): void {
        const files = fs.readdirSync(this.logPath);
        const backups = files.filter(f => f.includes('.bak')).sort();
        while (backups.length > 5) {
            const oldest = backups.shift();
            if (oldest) {
                fs.unlinkSync(path.join(this.logPath, oldest));
            }
        }
    }
}
