import type { PomodoroHistoryEntry } from '../types/pomodoro';

export const POMODORO_HISTORY_STORAGE_KEY = 'pomodoro-history';
export const MAX_POMODORO_HISTORY_ENTRIES = 1000;

function isHistoryEntry(value: unknown): value is PomodoroHistoryEntry {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const entry = value as Record<string, unknown>;

  return (
    typeof entry.taskName === 'string' &&
    typeof entry.completedAt === 'string' &&
    typeof entry.durationSeconds === 'number'
  );
}

export function readPomodoroHistory(): PomodoroHistoryEntry[] {
  try {
    const storedValue = window.localStorage.getItem(POMODORO_HISTORY_STORAGE_KEY);

    if (!storedValue) {
      return [];
    }

    const parsedValue: unknown = JSON.parse(storedValue);

    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue.filter(isHistoryEntry);
  } catch {
    return [];
  }
}

export function appendPomodoroHistory(entry: PomodoroHistoryEntry): PomodoroHistoryEntry[] {
  const nextHistory = [entry, ...readPomodoroHistory()].slice(0, MAX_POMODORO_HISTORY_ENTRIES);

  try {
    window.localStorage.setItem(POMODORO_HISTORY_STORAGE_KEY, JSON.stringify(nextHistory));
  } catch {
    return readPomodoroHistory();
  }

  return nextHistory;
}

export function formatHistoryTimestamp(isoString: string): string {
  const date = new Date(isoString);

  if (Number.isNaN(date.getTime())) {
    return isoString;
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}`;
}
