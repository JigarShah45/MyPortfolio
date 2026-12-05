'use client';

import { useEffect, useRef } from 'react';

export default function AmbientStarfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let scrollY = 0;

    const stars = Array.from({ length: 85 }, (_, i) => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random() * 1.8 + 0.2,
      size: Math.random() * 1.4 + 0.4,
      crimson: i % 6 === 0,
      twinkle: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });

    let t = 0;
    const draw = () => {
      t += 0.008;
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const px =
          (((s.x * 0.5 + 0.5) * width + Math.sin(t * 0.25 + s.twinkle) * 8) % width + width) %
          width;
        const rawY = (s.y * 0.5 + 0.5) * height - (scrollY * 0.06) / s.z;
        const py = ((rawY % height) + height) % height;
        const alpha = (0.16 + 0.24 * Math.sin(t * 1.8 + s.twinkle)) / s.z;

        ctx.beginPath();
        ctx.arc(px, py, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.crimson
          ? `rgba(212, 21, 20, ${Math.min(0.65, alpha * 1.4)})`
          : `rgba(205, 203, 202, ${Math.min(0.45, alpha)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-75"
    />
  );
}
