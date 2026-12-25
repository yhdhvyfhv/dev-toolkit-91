export type GameCommand = { action: string; payload?: Record<string, unknown> };

const VALID_ACTIONS = new Set(['MOVE', 'ATTACK', 'DEFEND', 'CAST']);

export function validateInput(rawInput: unknown): GameCommand {
    if (typeof rawInput !== 'object' || rawInput === null) {
        throw new TypeError('Packet corruption: input must be an object structure');
    }
    
    const candidate = rawInput as Record<string, unknown>;
    
    if (typeof candidate.action !== 'string' || !VALID_ACTIONS.has(candidate.action)) {
        return { action: 'IDLE', payload: { reason: 'malformed_opcode' } };
    }

    const sanitizedPayload: Record<string, unknown> = {};
    if (candidate.payload && typeof candidate.payload === 'object') {
        for (const [key, val] of Object.entries(candidate.payload)) {
            if (['string', 'number', 'boolean'].includes(typeof val)) {
                sanitizedPayload[key] = val;
            }
        }
    }

    return { action: candidate.action, payload: sanitizedPayload };
}

export function processGameLoop(inputStream: unknown[]): GameCommand[] {
    return inputStream.map(packet => {
        try {
            return validateInput(packet);
        } catch {
            return { action: 'DROP', payload: { fatal: true } };
        }
    });
}