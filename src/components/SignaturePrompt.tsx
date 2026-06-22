import { FormEvent, useEffect, useRef, useState } from 'react';

interface SignaturePromptProps {
  initialSignature: string;
  isOpen: boolean;
  onCancel: () => void;
  onSave: (signature: string) => void;
}

export function SignaturePrompt({ initialSignature, isOpen, onCancel, onSave }: SignaturePromptProps) {
  const [signature, setSignature] = useState(initialSignature);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    previousActiveElementRef.current = document.activeElement as HTMLElement | null;
    setSignature(initialSignature);
    window.setTimeout(() => textareaRef.current?.focus(), 0);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onCancel();
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousActiveElementRef.current?.focus();
    };
  }, [initialSignature, isOpen, onCancel]);

  if (!isOpen) {
    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(signature);
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/20 px-4 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-[2rem] border border-white/80 bg-white p-6 shadow-2xl shadow-slate-900/10"
        role="dialog"
        aria-modal="true"
        aria-labelledby="signature-prompt-title"
      >
        <p className="text-xs font-bold uppercase tracking-[0.35em] text-tomato-600">专注座右铭</p>
        <h2 id="signature-prompt-title" className="mt-3 text-2xl font-black tracking-tight text-slate-950">
          编辑个性签名
        </h2>
        <label htmlFor="personal-signature" className="mt-6 block text-sm font-semibold text-slate-700">
          个性签名
        </label>
        <textarea
          ref={textareaRef}
          id="personal-signature"
          value={signature}
          onChange={(event) => setSignature(event.target.value)}
          rows={3}
          className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-tomato-500 focus:bg-white focus:ring-4 focus:ring-tomato-100"
        />
        <p className="mt-2 text-xs text-slate-500">留空会恢复默认签名。</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
          >
            取消
          </button>
          <button
            type="submit"
            className="rounded-full bg-tomato-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-tomato-200 transition hover:bg-tomato-700 focus:outline-none focus:ring-4 focus:ring-tomato-100"
          >
            保存签名
          </button>
        </div>
      </form>
    </div>
  );
}
