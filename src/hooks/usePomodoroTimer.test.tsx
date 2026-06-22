import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { WORK_DURATION_SECONDS, usePomodoroTimer } from './usePomodoroTimer';

describe('usePomodoroTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('starts at 25 minutes with no completed pomodoros or reminder', () => {
    const { result } = renderHook(() => usePomodoroTimer());

    expect(result.current.remainingSeconds).toBe(WORK_DURATION_SECONDS);
    expect(result.current.formattedTime).toBe('25:00');
    expect(result.current.isRunning).toBe(false);
    expect(result.current.completedPomodoros).toBe(0);
    expect(result.current.showBreakReminder).toBe(false);
  });

  it('counts down while running and pauses at the current remaining time', () => {
    const { result } = renderHook(() => usePomodoroTimer());

    act(() => {
      result.current.start();
    });

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(result.current.remainingSeconds).toBe(WORK_DURATION_SECONDS - 3);
    expect(result.current.isRunning).toBe(true);

    act(() => {
      result.current.pause();
    });

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(result.current.remainingSeconds).toBe(WORK_DURATION_SECONDS - 3);
    expect(result.current.isRunning).toBe(false);
  });

  it('resets to 25 minutes and hides the break reminder without changing the pomodoro count', () => {
    const { result } = renderHook(() => usePomodoroTimer());

    act(() => {
      result.current.start();
    });

    act(() => {
      vi.advanceTimersByTime(WORK_DURATION_SECONDS * 1000);
    });

    expect(result.current.completedPomodoros).toBe(1);
    expect(result.current.showBreakReminder).toBe(true);

    act(() => {
      result.current.reset();
    });

    expect(result.current.remainingSeconds).toBe(WORK_DURATION_SECONDS);
    expect(result.current.formattedTime).toBe('25:00');
    expect(result.current.isRunning).toBe(false);
    expect(result.current.completedPomodoros).toBe(1);
    expect(result.current.showBreakReminder).toBe(false);
  });

  it('increments the pomodoro count once and shows a break reminder when the timer completes', () => {
    const { result } = renderHook(() => usePomodoroTimer());

    act(() => {
      result.current.start();
    });

    act(() => {
      vi.advanceTimersByTime(WORK_DURATION_SECONDS * 1000);
    });

    expect(result.current.remainingSeconds).toBe(0);
    expect(result.current.isRunning).toBe(false);
    expect(result.current.completedPomodoros).toBe(1);
    expect(result.current.showBreakReminder).toBe(true);

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(result.current.completedPomodoros).toBe(1);
  });

  it('starts a new 25 minute round after a completed pomodoro', () => {
    const { result } = renderHook(() => usePomodoroTimer());

    act(() => {
      result.current.start();
    });

    act(() => {
      vi.advanceTimersByTime(WORK_DURATION_SECONDS * 1000);
    });

    act(() => {
      result.current.start();
    });

    expect(result.current.remainingSeconds).toBe(WORK_DURATION_SECONDS);
    expect(result.current.isRunning).toBe(true);
    expect(result.current.completedPomodoros).toBe(1);
    expect(result.current.showBreakReminder).toBe(false);
  });

  it('stores the current task name when starting with a task label', () => {
    const { result } = renderHook(() => usePomodoroTimer());

    act(() => {
      result.current.start('写项目计划');
    });

    expect(result.current.currentTaskName).toBe('写项目计划');
    expect(result.current.isRunning).toBe(true);
  });

  it('uses a default task name when starting with whitespace', () => {
    const { result } = renderHook(() => usePomodoroTimer());

    act(() => {
      result.current.start('   ');
    });

    expect(result.current.currentTaskName).toBe('未命名任务');
  });

  it('calls onComplete once with task name, timestamp, and duration when the timer completes', () => {
    const onComplete = vi.fn();
    const { result } = renderHook(() => usePomodoroTimer({ onComplete }));

    vi.setSystemTime(new Date('2026-06-17T08:00:00.000Z'));

    act(() => {
      result.current.start('阅读论文');
    });

    act(() => {
      vi.advanceTimersByTime(WORK_DURATION_SECONDS * 1000);
    });

    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledWith({
      taskName: '阅读论文',
      completedAt: '2026-06-17T08:25:00.000Z',
      durationSeconds: WORK_DURATION_SECONDS,
    });

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});
