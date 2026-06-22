interface PomodoroCounterProps {
  count: number;
}

export function PomodoroCounter({ count }: PomodoroCounterProps) {
  return (
    <div className="mt-6 rounded-2xl bg-slate-50 px-5 py-4 text-center">
      <p className="text-sm font-medium text-slate-500">今日进度</p>
      <p className="mt-1 text-lg font-bold text-slate-800">已完成 {count} 个番茄</p>
    </div>
  );
}
