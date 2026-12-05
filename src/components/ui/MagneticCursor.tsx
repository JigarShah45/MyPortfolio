'use client';

import { useEffect, useRef, useState } from 'react';

export default function MagneticCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;
    setEnabled(true);

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let isHovering = false;
    let isPressed = false;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const target = e.target as Element | null;
      isHovering = Boolean(
        target &&
          target.closest('a, button, input, textarea, [data-interactive="true"]')
      );
    };

    const handleDown = () => {
      isPressed = true;
    };

    const handleUp = () => {
      isPressed = false;
    };

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;

      if (dotRef.current) {
        const dotScale = isPressed ? 0.6 : isHovering ? 1.4 : 1;
        dotRef.current.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0) scale(${dotScale})`;
      }
      if (ringRef.current) {
        const ringScale = isPressed ? 0.85 : isHovering ? 1.75 : 1;
        ringRef.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0) scale(${ringScale})`;
        ringRef.current.style.borderColor = isHovering
          ? 'rgba(212, 21, 20, 0.95)'
          : 'rgba(212, 21, 20, 0.55)';
        ringRef.current.style.backgroundColor = isHovering
          ? 'rgba(212, 21, 20, 0.08)'
          : 'transparent';
      }

      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] w-9 h-9 rounded-full border border-[#D41514]/60 pointer-events-none transition-[border-color,background-color] duration-200"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] w-1.5 h-1.5 rounded-full bg-[#CDCBCA] shadow-[0_0_8px_#CDCBCA] pointer-events-none"
        style={{ willChange: 'transform' }}
      />
    </>
  );
}
