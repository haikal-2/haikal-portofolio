import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Check, Info, X } from 'lucide-react';

export type ToastTone = 'success' | 'info' | 'error';

export interface ToastMessage {
  id: number;
  title: string;
  description: string;
  tone?: ToastTone;
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onDismiss, 4200);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  const tone = toast?.tone ?? 'info';
  const accentBar =
    tone === 'error'
      ? 'border-l-[#E58A82]'
      : tone === 'success'
        ? 'border-l-[#D4AF6E]'
        : 'border-l-[#F5F0E6]/50';

  return (
    <div
      aria-live={tone === 'error' ? 'assertive' : 'polite'}
      aria-atomic="true"
      className="no-print pointer-events-none fixed right-4 bottom-4 z-[80] max-w-sm"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-auto flex items-start gap-3 border border-[rgba(245,240,230,0.16)] border-l-2 bg-[#181410]/96 p-4 text-[#F5F0E6] shadow-[0_18px_48px_rgba(0,0,0,0.6)] backdrop-blur-sm ${accentBar}`}
          >
            <span className="mt-0.5 shrink-0">
              {tone === 'error' ? (
                <AlertCircle className="h-4 w-4 text-[#E58A82]" aria-hidden="true" />
              ) : tone === 'success' ? (
                <Check className="h-4 w-4 text-[#D4AF6E]" aria-hidden="true" />
              ) : (
                <Info className="h-4 w-4 text-[#F5F0E6]" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-[11px] uppercase tracking-[0.14em] text-[#F5F0E6]">
                {toast.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#B6ADA0]">{toast.description}</p>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Tutup notifikasi"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center text-[#B6ADA0] transition-colors hover:text-[#F5F0E6]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
