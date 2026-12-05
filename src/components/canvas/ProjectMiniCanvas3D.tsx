'use client';

import { useEffect, useRef } from 'react';
import type { ProjectVisualType } from '@/data/portfolio';

interface ProjectMiniCanvas3DProps {
  type: ProjectVisualType;
}

export default function ProjectMiniCanvas3D({ type }: ProjectMiniCanvas3DProps) {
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
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const networkNodes = Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2;
      const layer = (i % 3) - 1;
      const rad = i % 3 === 0 ? 0.55 : 0.95;
      return {
        x: Math.cos(a) * rad,
        y: layer * 0.48,
        z: Math.sin(a) * rad,
      };
    });

    const prismVerts = [
      { x: 0, y: -1.15, z: 0 },
      { x: 0.72, y: -0.2, z: 0 },
      { x: 0.36, y: -0.2, z: 0.62 },
      { x: -0.36, y: -0.2, z: 0.62 },
      { x: -0.72, y: -0.2, z: 0 },
      { x: -0.36, y: -0.2, z: -0.62 },
      { x: 0.36, y: -0.2, z: -0.62 },
      { x: 0, y: 1.15, z: 0 },
    ];
    const prismEdges: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
      [7, 1], [7, 2], [7, 3], [7, 4], [7, 5], [7, 6],
      [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 1],
    ];

    let t = 0;

    const render = () => {
      try {
        t += 0.014;
        ctx.clearRect(0, 0, width, height);

        const cx = width * 0.5;
        const cy = height * 0.52;
        const scale = Math.min(width, height) * 0.42;

        const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.7);
        bg.addColorStop(0, 'rgba(212, 21, 20, 0.22)');
        bg.addColorStop(1, 'rgba(8, 8, 8, 0)');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);

        if (type === 'network') {
          const cosY = Math.cos(t * 0.65);
          const sinY = Math.sin(t * 0.65);
          const cosX = Math.cos(0.32);
          const sinX = Math.sin(0.32);

          const pts = networkNodes.map((n) => {
            const x1 = n.x * cosY - n.z * sinY;
            const z1 = n.x * sinY + n.z * cosY;
            const y2 = n.y * cosX - z1 * sinX;
            const z2 = n.y * sinX + z1 * cosX;
            const p = 3.2 / (3.2 - z2);
            return { x: cx + x1 * scale * 1.1 * p, y: cy + y2 * scale * 1.1 * p, z: z2, p };
          });

          for (let i = 0; i < pts.length; i++) {
            for (let j = i + 1; j < pts.length; j++) {
              const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
              if (d < scale * 1.15) {
                ctx.beginPath();
                ctx.moveTo(pts[i].x, pts[i].y);
                ctx.lineTo(pts[j].x, pts[j].y);
                ctx.strokeStyle =
                  (i + j) % 4 === 0
                    ? 'rgba(212, 21, 20, 0.45)'
                    : 'rgba(205, 203, 202, 0.22)';
                ctx.lineWidth = 0.9;
                ctx.stroke();
              }
            }
          }

          for (let i = 0; i < pts.length; i++) {
            const pt = pts[i];
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, (i % 3 === 0 ? 3.2 : 2) * pt.p, 0, Math.PI * 2);
            ctx.fillStyle = i % 3 === 0 ? '#D41514' : '#CDCBCA';
            ctx.fill();
          }
        } else if (type === 'wave') {
          const cols = 14;
          const rows = 8;
          for (let r = 0; r < rows; r++) {
            ctx.beginPath();
            for (let c = 0; c < cols; c++) {
              const nx = (c / (cols - 1)) * 2 - 1;
              const nz = (r / (rows - 1)) * 2 - 1;
              const dist = Math.hypot(nx, nz);
              const ny =
                Math.sin(dist * 4.5 - t * 2.4) * 0.28 + Math.cos(nx * 3 + t * 1.4) * 0.1;

              const persp = 2.8 / (2.8 - nz * 0.9);
              const sx = cx + nx * width * 0.36 * persp;
              const sy = cy + (ny * 0.95 + nz * 0.32) * height * 0.48 * persp;

              if (c === 0) ctx.moveTo(sx, sy);
              else ctx.lineTo(sx, sy);

              if (c % 2 === 0) {
                ctx.fillStyle = ny > 0.12 ? 'rgba(212, 21, 20, 0.9)' : 'rgba(205, 203, 202, 0.5)';
                ctx.fillRect(sx - 1.2, sy - 1.2, 2.4, 2.4);
              }
            }
            ctx.strokeStyle =
              r % 2 === 0 ? 'rgba(212, 21, 20, 0.52)' : 'rgba(205, 203, 202, 0.24)';
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        } else {
          const cosY = Math.cos(t * 0.75);
          const sinY = Math.sin(t * 0.75);
          const cosX = Math.cos(0.28 + Math.sin(t * 0.5) * 0.15);
          const sinX = Math.sin(0.28 + Math.sin(t * 0.5) * 0.15);

          const pts = prismVerts.map((v) => {
            const x1 = v.x * cosY - v.z * sinY;
            const z1 = v.x * sinY + v.z * cosY;
            const y2 = v.y * cosX - z1 * sinX;
            const z2 = v.y * sinX + z1 * cosX;
            const p = 3.6 / (3.6 - z2);
            return { x: cx + x1 * scale * 1.05 * p, y: cy + y2 * scale * 1.05 * p, z: z2, p };
          });

          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          ctx.lineTo(pts[1].x, pts[1].y);
          ctx.lineTo(pts[7].x, pts[7].y);
          ctx.lineTo(pts[4].x, pts[4].y);
          ctx.closePath();
          ctx.fillStyle = 'rgba(212, 21, 20, 0.14)';
          ctx.fill();

          for (let e = 0; e < prismEdges.length; e++) {
            const [i, j] = prismEdges[e];
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = e < 6 ? 'rgba(212, 21, 20, 0.78)' : 'rgba(205, 203, 202, 0.55)';
            ctx.lineWidth = 1.25;
            ctx.stroke();
          }

          for (const pt of pts) {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 2.5 * pt.p, 0, Math.PI * 2);
            ctx.fillStyle = '#CDCBCA';
            ctx.fill();
          }
        }
      } catch {
        // Safe frame guard
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [type]);

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#080808] border border-[#CDCBCA]/10 mb-5">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0d0d0d] to-transparent" />
    </div>
  );
}
