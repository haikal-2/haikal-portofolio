import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface RollingOdometerProps {
  value: string;
  className?: string;
}

/**
 * Scroll-triggered vertical digit odometer with subtle overlapping blur ghosting
 * inspired by editorial showcase KPI counters.
 */
export function RollingOdometer({ value, className = '' }: RollingOdometerProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [triggered, setTriggered] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setTriggered(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <span ref={ref} className={`tabular-nums inline-flex items-baseline overflow-hidden ${className}`}>
      {value.split('').map((char, idx) => {
        const isDigit = /\d/.test(char);
        if (!isDigit || reducedMotion) {
          return (
            <span key={`${char}-${idx}`} className="inline-block">
              {char}
            </span>
          );
        }
        const digit = Number(char);
        // Build vertical strip 0..digit so digits roll cleanly upward with deceleration
        const strip = Array.from({ length: digit + 1 }, (_, n) => n);
        const delayMs = idx * 65;

        return (
          <span
            key={`${char}-${idx}`}
            aria-hidden="true"
            className="relative inline-block h-[1em] overflow-hidden align-baseline"
          >
            <span
              className="flex flex-col will-change-transform"
              style={{
                transform: triggered ? `translateY(-${digit}em)` : 'translateY(0em)',
                filter: triggered ? 'blur(0px)' : 'blur(1.2px)',
                transition: `transform 920ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, filter 620ms ease-out ${delayMs + 280}ms`,
              }}
            >
              {strip.map((n) => (
                <span key={n} className="block h-[1em] leading-[1em]">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      <span className="sr-only">{value}</span>
    </span>
  );
}
