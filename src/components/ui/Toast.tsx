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
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="pointer-events-auto flex items-start gap-3 rounded-lg border border-[rgba(244,241,236,0.14)] bg-[#1E1B18] p-4 text-[#F4F1EC] shadow-xl"
          >
            <span className="mt-0.5 shrink-0">
              {tone === 'error' ? (
                <AlertCircle className="h-4 w-4 text-[#E58A82]" aria-hidden="true" />
              ) : tone === 'success' ? (
                <Check className="h-4 w-4 text-[#C9A96E]" aria-hidden="true" />
              ) : (
                <Info className="h-4 w-4 text-[#F4F1EC]" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#F4F1EC]">{toast.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#B0AAA0]">{toast.description}</p>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Tutup notifikasi"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-[#9E978D] transition-colors hover:text-[#F4F1EC]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
