import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  baseAlpha: number;
  phase: number;
  warm: boolean;
}

interface AmbientParticlesProps {
  className?: string;
}

export function AmbientParticles({ className = '' }: AmbientParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const createParticles = (w: number, h: number): Particle[] => {
      const count = w < 768 ? 26 : 56;
      return Array.from({ length: count }, () => {
        const baseAlpha = 0.08 + Math.random() * 0.28;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.65 + Math.random() * 1.45,
          vx: (Math.random() - 0.5) * 0.14,
          vy: -0.06 - Math.random() * 0.2,
          alpha: baseAlpha,
          baseAlpha,
          phase: Math.random() * Math.PI * 2,
          warm: Math.random() < 0.58,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    resize();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize, { passive: true });

    let last = performance.now();
    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (!isVisible) return;
      const dt = Math.min((now - last) / 16.67, 2.5);
      last = now;

      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;

      for (const p of particles) {
        p.x += (p.vx + Math.sin(t * 0.45 + p.phase) * 0.08) * dt;
        p.y += p.vy * dt;

        if (p.y < -12) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 10;
        if (p.x > width + 12) p.x = -10;

        const twinkle = 0.72 + Math.sin(t * 0.9 + p.phase) * 0.28;
        p.alpha = p.baseAlpha * twinkle;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.warm
          ? `rgba(212, 175, 110, ${p.alpha.toFixed(3)})`
          : `rgba(245, 240, 230, ${p.alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
