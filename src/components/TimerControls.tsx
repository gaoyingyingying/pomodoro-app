interface TimerControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export function TimerControls({ isRunning, onStart, onPause, onReset }: TimerControlsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <button
        type="button"
        onClick={onStart}
        disabled={isRunning}
        className="rounded-full bg-tomato-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-tomato-200 transition hover:bg-tomato-700 focus:outline-none focus:ring-4 focus:ring-tomato-100 disabled:cursor-not-allowed disabled:opacity-50"
      >
        开始
      </button>
      <button
        type="button"
        onClick={onPause}
        disabled={!isRunning}
        className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
      >
        暂停
      </button>
      <button
        type="button"
        onClick={onReset}
        className="rounded-full border border-tomato-100 bg-tomato-50 px-5 py-3 text-sm font-bold text-tomato-700 transition hover:bg-tomato-100 focus:outline-none focus:ring-4 focus:ring-tomato-100"
      >
        重置
      </button>
    </div>
  );
}
