import { createWriteStream, WriteStream, renameSync, existsSync } from 'fs';
import { join } from 'path';

interface LogConfig {
  path: string;
  maxSize: number;
}

export class GamingLogger {
  private stream: WriteStream;
  private currentSize: number = 0;

  constructor(private config: LogConfig) {
    this.stream = createWriteStream(config.path, { flags: 'a' });
  }

  public log(message: string): void {
    const entry = `[${new Date().toISOString()}] [DEV-TOOLKIT-91] ${message}\n`;
    const size = Buffer.byteLength(entry, 'utf8');

    if (this.currentSize + size > this.config.maxSize) {
      this.rotate();
    }

    this.stream.write(entry);
    this.currentSize += size;
  }

  private rotate(): void {
    this.stream.end();
    const oldPath = this.config.path;
    const newPath = `${oldPath}.${Date.now()}.bak`;
    if (existsSync(oldPath)) renameSync(oldPath, newPath);
    this.stream = createWriteStream(oldPath, { flags: 'a' });
    this.currentSize = 0;
  }
}

export const logger = new GamingLogger({ 
  path: './game-engine.log', 
  maxSize: 1024 * 1024 * 5 
});