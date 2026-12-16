import * as fs from 'fs';
import * as path from 'path';

export class TelemetryLogger {
  private currentFile: string;
  private maxBytes: number;

  constructor(private logDir: string = './logs', maxMb: number = 5) {
    this.maxBytes = maxMb * 1024 * 1024;
    if (!fs.existsSync(this.logDir)) fs.mkdirSync(this.logDir, { recursive: true });
    this.currentFile = path.join(this.logDir, `session_${Date.now()}.log`);
  }

  public log(event: string, data: Record<string, unknown>): void {
    const payload = JSON.stringify({ t: performance.now(), event, data }) + '\n';
    this.rotateIfNeeded(Buffer.byteLength(payload));
    fs.appendFileSync(this.currentFile, payload, 'utf8');
  }

  private rotateIfNeeded(incomingBytes: number): void {
    try {
      const stats = fs.statSync(this.currentFile);
      if (stats.size + incomingBytes > this.maxBytes) {
        const archivedName = this.currentFile.replace('.log', `_${Math.floor(performance.now())}.archive`);
        fs.renameSync(this.currentFile, archivedName);
        this.currentFile = path.join(this.logDir, `session_${Date.now()}.log`);
      }
    } catch {
      // Fresh start if stat fails
    }
  }
}