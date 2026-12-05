import { createWriteStream, existsSync, renameSync, unlinkSync } from 'fs';
import { resolve } from 'path';

interface LoggerConfig {
  path: string;
  maxSize: number;
}

export class GamingLogger {
  private stream: any;
  constructor(private config: LoggerConfig) {
    this.rotate();
    this.stream = createWriteStream(this.config.path, { flags: 'a' });
  }

  private rotate(): void {
    if (existsSync(this.config.path)) {
      const stats = require('fs').statSync(this.config.path);
      if (stats.size > this.config.maxSize) {
        const backup = `${this.config.path}.old`;
        if (existsSync(backup)) unlinkSync(backup);
        renameSync(this.config.path, backup);
      }
    }
  }

  public log(msg: string): void {
    const entry = `[${new Date().toISOString()}] [DEV-TOOLKIT-91] ${msg}\n`;
    this.stream.write(entry);
  }
}

export const logger = new GamingLogger({
  path: resolve(__dirname, 'game.log'),
  maxSize: 1024 * 1024 * 5
});