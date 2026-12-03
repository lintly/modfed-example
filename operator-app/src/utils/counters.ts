export const OP_COUNTER_KEY = 'op-counter';
export const DIAG_COUNTER_KEY = 'diag-counter';
export const COUNTER_EVENT_NAME = 'modfed:counter-update';

export interface CounterUpdateDetail {
  key: typeof OP_COUNTER_KEY | typeof DIAG_COUNTER_KEY;
  value: number;
}

export function readCounter(key: typeof OP_COUNTER_KEY | typeof DIAG_COUNTER_KEY): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return 0;
  }
}

export function writeCounter(
  key: typeof OP_COUNTER_KEY | typeof DIAG_COUNTER_KEY,
  value: number,
): number {
  if (typeof window === 'undefined') return value;
  try {
    window.sessionStorage.setItem(key, String(value));
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(
    new CustomEvent<CounterUpdateDetail>(COUNTER_EVENT_NAME, {
      detail: { key, value },
    }),
  );
  return value;
}

export function incrementCounter(key: typeof OP_COUNTER_KEY | typeof DIAG_COUNTER_KEY): number {
  const next = readCounter(key) + 1;
  return writeCounter(key, next);
}
