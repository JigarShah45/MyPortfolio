'use client';

import { useEffect, useRef } from 'react';

export default function HorizonGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let offset = 0;
    const draw = () => {
      try {
        offset = (offset + 0.008) % 1;
        ctx.clearRect(0, 0, width, height);

        const horizonY = height * 0.28;
        const vanishX = width * 0.5;

        const glow = ctx.createRadialGradient(
          vanishX,
          horizonY,
          10,
          vanishX,
          horizonY,
          width * 0.52
        );
        glow.addColorStop(0, 'rgba(212, 21, 20, 0.22)');
        glow.addColorStop(0.5, 'rgba(212, 21, 20, 0.05)');
        glow.addColorStop(1, 'rgba(8, 8, 8, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);

        const numLines = 22;
        for (let i = -numLines; i <= numLines; i++) {
          const bottomX = vanishX + i * (width / 11);
          ctx.beginPath();
          ctx.moveTo(vanishX, horizonY);
          ctx.lineTo(bottomX, height);
          ctx.strokeStyle =
            i % 4 === 0 ? 'rgba(212, 21, 20, 0.24)' : 'rgba(205, 203, 202, 0.08)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        const rows = 14;
        for (let r = 0; r < rows; r++) {
          const frac = (r + offset) / rows;
          const depth = frac * frac;
          const y = horizonY + depth * (height - horizonY);
          const alpha = Math.min(0.38, frac * 0.38);

          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.strokeStyle =
            r % 3 === 0
              ? `rgba(212, 21, 20, ${alpha})`
              : `rgba(205, 203, 202, ${alpha * 0.55})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.moveTo(0, horizonY);
        ctx.lineTo(width, horizonY);
        ctx.strokeStyle = 'rgba(212, 21, 20, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      } catch {
        // Safe guard
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
    />
  );
}
