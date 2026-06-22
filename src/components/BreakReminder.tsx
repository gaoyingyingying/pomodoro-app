interface BreakReminderProps {
  show: boolean;
}

export function BreakReminder({ show }: BreakReminderProps) {
  if (!show) {
    return null;
  }

  return (
    <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-center text-emerald-800" role="status">
      <p className="text-lg font-bold">番茄完成，休息一下吧！</p>
      <p className="mt-1 text-sm">站起来活动一下，喝点水，然后再开始下一轮专注。</p>
    </div>
  );
}
