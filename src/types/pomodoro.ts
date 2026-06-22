export type PomodoroMode = 'work';

export interface PomodoroHistoryEntry {
  taskName: string;
  completedAt: string;
  durationSeconds: number;
}

export interface PomodoroCompletion extends PomodoroHistoryEntry {}

export interface UsePomodoroTimerOptions {
  onComplete?: (completion: PomodoroCompletion) => void;
}

export interface PomodoroTimerState {
  remainingSeconds: number;
  formattedTime: string;
  isRunning: boolean;
  completedPomodoros: number;
  showBreakReminder: boolean;
  currentTaskName: string;
  mode: PomodoroMode;
}

export interface PomodoroTimerControls {
  start: (taskName?: string) => void;
  pause: () => void;
  reset: () => void;
}

export type PomodoroTimer = PomodoroTimerState & PomodoroTimerControls;
