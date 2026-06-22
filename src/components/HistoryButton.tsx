interface HistoryButtonProps {
  count: number;
  isOpen: boolean;
  onClick: () => void;
}

export function HistoryButton({ count, isOpen, onClick }: HistoryButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      className="fixed right-4 top-4 z-30 rounded-full border border-white/80 bg-white/90 px-4 py-2 text-sm font-bold text-slate-700 shadow-lg shadow-tomato-100 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-4 focus:ring-tomato-100"
    >
      历史 {count}
    </button>
  );
}
