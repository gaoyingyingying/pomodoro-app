import type { PomodoroHistoryEntry } from '../types/pomodoro';
import { formatHistoryTimestamp } from '../utils/pomodoroHistory';

interface HistoryPanelProps {
  isOpen: boolean;
  history: PomodoroHistoryEntry[];
}

export function HistoryPanel({ isOpen, history }: HistoryPanelProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <aside
      className="fixed right-4 top-16 z-30 w-[min(22rem,calc(100vw-2rem))] rounded-3xl border border-white/80 bg-white/95 p-5 shadow-2xl shadow-slate-900/10 backdrop-blur"
      role="region"
      aria-label="番茄历史记录"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-lg font-black text-slate-950">历史记录</h2>
        <span className="text-xs font-semibold text-slate-400">{history.length} 次</span>
      </div>

      {history.length === 0 ? (
        <p className="mt-4 rounded-2xl bg-slate-50 px-4 py-5 text-sm leading-6 text-slate-500">
          完成一次番茄后，这里会出现任务名称和完成时间。
        </p>
      ) : (
        <ul className="mt-4 max-h-80 space-y-3 overflow-y-auto pr-1">
          {history.map((entry) => (
            <li
              key={`${entry.completedAt}-${entry.taskName}`}
              className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
            >
              <p className="font-bold text-slate-900">{entry.taskName}</p>
              <div className="mt-2 flex items-center justify-between gap-3 text-xs font-semibold text-slate-500">
                <span>{formatHistoryTimestamp(entry.completedAt)}</span>
                <span>{Math.round(entry.durationSeconds / 60)} 分钟</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
