import { useEffect, useRef } from 'react';
import { useIsMobile, useReducedMotionSafe } from '../hooks/useMediaPreferences';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  accent: boolean;
}

/**
 * Lightweight subtle ambient Canvas 2D neural network background.
 * Keeps WebGL context count minimal while adding continuous living depth.
 */
export function AmbientNetworkBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotionSafe();
  const isMobile = useIsMobile();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: width * 0.5, y: height * 0.35, active: false };
    const count = isMobile ? 22 : 42;

    const nodes: NodePoint[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: i % 5 === 0 ? 2.4 : 1.4,
      accent: i % 5 === 0,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const maxDist = isMobile ? 115 : 155;

    const renderFrame = (staticOnly = false) => {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        if (!staticOnly) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.085;
            ctx.strokeStyle =
              a.accent || b.accent
                ? `rgba(198, 40, 40, ${alpha * 1.4})`
                : `rgba(23, 23, 23, ${alpha * 0.7})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointer.active && !staticOnly) {
          const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pd < 185) {
            const pAlpha = (1 - pd / 185) * 0.14;
            ctx.strokeStyle = `rgba(229, 57, 53, ${pAlpha})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = a.accent
          ? 'rgba(198, 40, 40, 0.28)'
          : 'rgba(23, 23, 23, 0.14)';
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!staticOnly) {
        rafId = window.requestAnimationFrame(() => renderFrame(false));
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    if (!reduced && !isMobile) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', onPointerLeave);
    }

    renderFrame(reduced);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reduced, isMobile]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-90"
    />
  );
}
