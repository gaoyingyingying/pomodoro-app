interface SignatureDisplayProps {
  signature: string;
  onEdit: () => void;
}

export function SignatureDisplay({ signature, onEdit }: SignatureDisplayProps) {
  return (
    <div className="group relative mx-auto mt-5 max-w-md rounded-3xl border border-tomato-100/70 bg-gradient-to-br from-white via-tomato-50/60 to-white px-5 py-4 text-center shadow-inner shadow-tomato-50 focus-within:ring-4 focus-within:ring-tomato-100">
      <p className="text-[0.68rem] font-bold uppercase tracking-[0.32em] text-tomato-500">个性签名</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-slate-700 sm:text-base">{signature}</p>
      <button
        type="button"
        onClick={onEdit}
        aria-label="编辑个性签名"
        className="absolute right-3 top-3 rounded-full border border-tomato-100 bg-white/90 px-3 py-1 text-xs font-bold text-tomato-600 opacity-70 shadow-sm shadow-tomato-100 transition hover:-translate-y-0.5 hover:bg-tomato-50 focus:opacity-100 focus:outline-none focus:ring-4 focus:ring-tomato-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
      >
        编辑
      </button>
    </div>
  );
}
