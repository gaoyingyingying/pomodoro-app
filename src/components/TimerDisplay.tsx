interface TimerDisplayProps {
  time: string;
}

export function TimerDisplay({ time }: TimerDisplayProps) {
  return (
    <div className="my-8 text-center" aria-live="polite">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-tomato-600">专注时间</p>
      <div className="mt-4 font-mono text-7xl font-bold tabular-nums text-slate-950 sm:text-8xl">
        {time}
      </div>
    </div>
  );
}
