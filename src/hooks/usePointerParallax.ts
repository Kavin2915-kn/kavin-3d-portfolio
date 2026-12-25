import { useEffect, useState } from 'react';

export interface PointerOffset {
  x: number; // -1 to 1
  y: number; // -1 to 1
}

export function usePointerParallax(disabled = false): PointerOffset {
  const [offset, setOffset] = useState<PointerOffset>({ x: 0, y: 0 });

  useEffect(() => {
    if (disabled) {
      setOffset({ x: 0, y: 0 });
      return;
    }

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const onMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          setOffset({ x: targetX, y: targetY });
          rafId = 0;
        });
      }
    };

    const onLeave = () => setOffset({ x: 0, y: 0 });

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [disabled]);

  return offset;
}
