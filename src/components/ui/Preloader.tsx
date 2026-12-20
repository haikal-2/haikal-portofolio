import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandMark } from './BrandMark';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SESSION_KEY = 'haikal_intro_seen_v2';

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible || reducedMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors in restricted contexts.
      }
      setVisible(false);
    }, 640);
    return () => window.clearTimeout(timer);
  }, [visible, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#0B0907] text-[#F5F0E6]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            <BrandMark size={56} className="text-[#F5F0E6]" />
          </motion.div>
          <div className="mt-6 h-px w-28 overflow-hidden bg-[#F5F0E6]/15">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-left bg-[#D4AF6E]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
