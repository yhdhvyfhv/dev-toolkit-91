type ValidatedCommand<T> = { ok: true; data: T } | { ok: false; error: string };

export function assertGamingPayload<T extends Record<string, unknown>>(raw: unknown, schema: Record<keyof T, 'string' | 'number' | 'boolean'>): ValidatedCommand<T> {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Payload must be a non-null object' };
  }
  const candidate = raw as Record<string, unknown>;
  const result: Record<string, unknown> = {};
  for (const [key, expectedType] of Object.entries(schema)) {
    const val = candidate[key];
    if (typeof val !== expectedType) {
      return { ok: false, error: `Field '${key}' expected type '${expectedType}', got '${typeof val}'` };
    }
    result[key] = val;
  }
  return { ok: true, data: result as T };
}

export function sanitizePlayerInput(input: string, maxLen: number = 64): string {
  return input
    .replace(/[\x00-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLen);
}