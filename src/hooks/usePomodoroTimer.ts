import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PomodoroTimer, UsePomodoroTimerOptions } from '../types/pomodoro';
import { formatSeconds } from '../utils/time';

export const WORK_DURATION_SECONDS = 25 * 60;
export const DEFAULT_TASK_NAME = '未命名任务';

function normalizeTaskName(taskName?: string): string {
  const trimmedTaskName = taskName?.trim();

  return trimmedTaskName ? trimmedTaskName : DEFAULT_TASK_NAME;
}

export function usePomodoroTimer(options: UsePomodoroTimerOptions = {}): PomodoroTimer {
  const { onComplete } = options;
  const [remainingSeconds, setRemainingSeconds] = useState(WORK_DURATION_SECONDS);
  const [isRunning, setIsRunning] = useState(false);
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const [showBreakReminder, setShowBreakReminder] = useState(false);
  const [currentTaskName, setCurrentTaskName] = useState(DEFAULT_TASK_NAME);
  const currentTaskNameRef = useRef(DEFAULT_TASK_NAME);

  useEffect(() => {
    currentTaskNameRef.current = currentTaskName;
  }, [currentTaskName]);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setRemainingSeconds((currentSeconds) => {
        if (currentSeconds <= 1) {
          window.clearInterval(intervalId);
          setIsRunning(false);
          setCompletedPomodoros((count) => count + 1);
          setShowBreakReminder(true);
          onComplete?.({
            taskName: currentTaskNameRef.current,
            completedAt: new Date().toISOString(),
            durationSeconds: WORK_DURATION_SECONDS,
          });
          return 0;
        }

        return currentSeconds - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isRunning, onComplete]);

  const start = useCallback((taskName?: string) => {
    setShowBreakReminder(false);
    setCurrentTaskName((previousTaskName) => {
      const nextTaskName = taskName === undefined ? previousTaskName : normalizeTaskName(taskName);
      currentTaskNameRef.current = nextTaskName;
      return nextTaskName;
    });
    setRemainingSeconds((currentSeconds) =>
      currentSeconds === 0 ? WORK_DURATION_SECONDS : currentSeconds,
    );
    setIsRunning(true);
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setRemainingSeconds(WORK_DURATION_SECONDS);
    setShowBreakReminder(false);
    setCurrentTaskName(DEFAULT_TASK_NAME);
    currentTaskNameRef.current = DEFAULT_TASK_NAME;
  }, []);

  const formattedTime = useMemo(() => formatSeconds(remainingSeconds), [remainingSeconds]);

  return {
    remainingSeconds,
    formattedTime,
    isRunning,
    completedPomodoros,
    showBreakReminder,
    currentTaskName,
    mode: 'work',
    start,
    pause,
    reset,
  };
}
