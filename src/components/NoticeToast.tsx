import { useEffect, useState } from 'react';
import { ArrowRight, Bell, X } from 'lucide-react';

interface NoticeToastProps {
  id: string;
  title: string;
  text: string;
  actionLabel?: string;
  onAction?: () => void;
}

const storageKey = (id: string) => `aviso-fechado:${id}`;

export default function NoticeToast({ id, title, text, actionLabel = 'Ver detalhes', onAction }: NoticeToastProps) {
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem(storageKey(id)) === '1');
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShown(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => {
    sessionStorage.setItem(storageKey(id), '1');
    setDismissed(true);
  };

  if (dismissed || !shown) return null;

  return (
    <aside
      role="status"
      aria-label="Aviso"
      className="notice-in absolute inset-x-4 top-20 z-40 rounded-lg border border-white/10 border-l-4 border-l-gold-500 bg-navy-900/85 p-3 text-white shadow-lift backdrop-blur-md sm:inset-x-auto sm:right-6 sm:top-28 sm:w-96 sm:p-4"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Fechar aviso"
        className="absolute right-1.5 top-1.5 flex h-9 w-9 items-center justify-center rounded-md text-navy-200 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-300 max-sm:hidden">
        <Bell className="h-3 w-3" aria-hidden="true" /> Aviso
      </p>
      <p className="pr-8 font-serif text-[0.95rem] font-semibold leading-snug text-white max-sm:line-clamp-2 sm:mt-1.5 sm:text-base">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-navy-100 max-sm:hidden">{text}</p>
      {onAction && (
        <button
          type="button"
          onClick={() => {
            onAction();
            dismiss();
          }}
          className="link-arrow mt-1.5 !text-gold-300 hover:!text-white sm:mt-3"
        >
          {actionLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </aside>
  );
}
