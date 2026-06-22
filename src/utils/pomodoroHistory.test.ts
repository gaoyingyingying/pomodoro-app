import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  POMODORO_HISTORY_STORAGE_KEY,
  appendPomodoroHistory,
  formatHistoryTimestamp,
  readPomodoroHistory,
} from './pomodoroHistory';

describe('pomodoroHistory', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns an empty list when storage is empty', () => {
    expect(readPomodoroHistory()).toEqual([]);
  });

  it('returns an empty list when stored history is not valid JSON', () => {
    localStorage.setItem(POMODORO_HISTORY_STORAGE_KEY, '{not-json');

    expect(readPomodoroHistory()).toEqual([]);
  });

  it('prepends appended history entries so newest records appear first', () => {
    appendPomodoroHistory({
      taskName: '写周报',
      completedAt: '2026-06-17T06:00:00.000Z',
      durationSeconds: 1500,
    });

    const result = appendPomodoroHistory({
      taskName: '整理邮件',
      completedAt: '2026-06-17T07:00:00.000Z',
      durationSeconds: 1500,
    });

    expect(result).toEqual([
      {
        taskName: '整理邮件',
        completedAt: '2026-06-17T07:00:00.000Z',
        durationSeconds: 1500,
      },
      {
        taskName: '写周报',
        completedAt: '2026-06-17T06:00:00.000Z',
        durationSeconds: 1500,
      },
    ]);
    expect(readPomodoroHistory()).toEqual(result);
  });

  it('formats an ISO completion timestamp in local time for compact display', () => {
    const dateSpy = vi.spyOn(Date.prototype, 'getFullYear').mockReturnValue(2026);
    vi.spyOn(Date.prototype, 'getMonth').mockReturnValue(5);
    vi.spyOn(Date.prototype, 'getDate').mockReturnValue(17);
    vi.spyOn(Date.prototype, 'getHours').mockReturnValue(15);
    vi.spyOn(Date.prototype, 'getMinutes').mockReturnValue(5);

    expect(formatHistoryTimestamp('2026-06-17T07:05:30.000Z')).toBe('2026-06-17 15:05');

    dateSpy.mockRestore();
  });

  it('keeps only the latest 1000 history entries', () => {
    for (let index = 0; index < 1001; index += 1) {
      appendPomodoroHistory({
        taskName: `任务 ${index}`,
        completedAt: `2026-06-17T00:${String(index % 60).padStart(2, '0')}:00.000Z`,
        durationSeconds: 1500,
      });
    }

    const history = readPomodoroHistory();

    expect(history).toHaveLength(1000);
    expect(history[0].taskName).toBe('任务 1000');
    expect(history[history.length - 1]?.taskName).toBe('任务 1');
  });
});
