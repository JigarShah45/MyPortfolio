'use client';

import { useEffect, useRef, useState } from 'react';
import { ALL_GLOBE_SKILLS } from '@/data/portfolio';

export default function SkillGlobe3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;

    const nodes = ALL_GLOBE_SKILLS.map((label, i) => {
      const y = 1 - (i / (ALL_GLOBE_SKILLS.length - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const golden = Math.PI * (3 - Math.sqrt(5));
      const theta = golden * i;
      return {
        label,
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
      };
    });

    const state: {
      rotX: number;
      rotY: number;
      velX: number;
      velY: number;
      dragging: boolean;
      lastX: number;
      lastY: number;
      pointerX: number;
      pointerY: number;
      activeHover: string | null;
    } = {
      rotX: 0.15,
      rotY: 0,
      velX: 0.0022,
      velY: 0.0055,
      dragging: false,
      lastX: 0,
      lastY: 0,
      pointerX: -999,
      pointerY: -999,
      activeHover: null,
    };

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

    const getLocalCoords = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onDown = (e: PointerEvent) => {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
    };

    const onMove = (e: PointerEvent) => {
      const { x, y } = getLocalCoords(e);
      state.pointerX = x;
      state.pointerY = y;

      if (state.dragging) {
        const dx = e.clientX - state.lastX;
        const dy = e.clientY - state.lastY;
        state.velY = dx * 0.0065;
        state.velX = dy * 0.0065;
        state.rotY += state.velY;
        state.rotX += state.velX;
        state.lastX = e.clientX;
        state.lastY = e.clientY;
      }
    };

    const onUp = () => {
      state.dragging = false;
    };

    const onLeave = () => {
      state.dragging = false;
      state.pointerX = -999;
      state.pointerY = -999;
      if (state.activeHover !== null) {
        state.activeHover = null;
        setHoveredSkill(null);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointerleave', onLeave);

    const render = () => {
      try {
        ctx.clearRect(0, 0, width, height);

        if (!state.dragging) {
          state.rotY += state.velY;
          state.rotX += state.velX;
          state.velY += (0.0052 - state.velY) * 0.02;
          state.velX += (0.0018 - state.velX) * 0.02;
        }

        const cx = width * 0.5;
        const cy = height * 0.54;
        const rad = Math.min(width, height - 64) * 0.34;
        const fov = 3.4;

        const core = ctx.createRadialGradient(cx, cy, rad * 0.05, cx, cy, rad * 1.2);
        core.addColorStop(0, 'rgba(212, 21, 20, 0.18)');
        core.addColorStop(0.55, 'rgba(205, 203, 202, 0.03)');
        core.addColorStop(1, 'rgba(8, 8, 8, 0)');
        ctx.fillStyle = core;
        ctx.fillRect(0, 0, width, height);

        ctx.beginPath();
        ctx.arc(cx, cy, rad * 1.08, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(205, 203, 202, 0.1)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const cosY = Math.cos(state.rotY);
        const sinY = Math.sin(state.rotY);
        const cosX = Math.cos(state.rotX);
        const sinX = Math.sin(state.rotX);

        const projected = nodes.map((n) => {
          const x1 = n.x * cosY - n.z * sinY;
          const z1 = n.x * sinY + n.z * cosY;
          const y2 = n.y * cosX - z1 * sinX;
          const z2 = n.y * sinX + z1 * cosX;
          const persp = fov / (fov - z2);
          return {
            label: n.label,
            sx: cx + x1 * rad * persp,
            sy: cy + y2 * rad * persp,
            z: z2,
            persp,
          };
        });

        ctx.lineWidth = 0.7;
        for (let i = 0; i < projected.length; i++) {
          for (let j = i + 1; j < projected.length; j++) {
            const a = projected[i];
            const b = projected[j];
            const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
            if (d < rad * 0.56) {
              const avgZ = (a.z + b.z) * 0.5;
              const alpha = Math.max(0.02, ((avgZ + 1) * 0.5) * (1 - d / (rad * 0.56)) * 0.22);
              ctx.strokeStyle = `rgba(205, 203, 202, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
            }
          }
        }

        projected.sort((a, b) => a.z - b.z);

        let closest: string | null = null;
        let closestDist = 34;
        for (const p of projected) {
          if (p.z < -0.25) continue;
          const d = Math.hypot(p.sx - state.pointerX, p.sy - state.pointerY);
          if (d < closestDist) {
            closestDist = d;
            closest = p.label;
          }
        }
        if (closest !== state.activeHover) {
          state.activeHover = closest;
          setHoveredSkill(closest);
        }

        for (const p of projected) {
          const isHovered = p.label === state.activeHover;
          const depthRatio = (p.z + 1) * 0.5;
          const alpha = isHovered ? 1 : Math.max(0.24, Math.min(0.95, depthRatio * 0.95));
          const fontSize = Math.round((isHovered ? 13.5 : 11) * p.persp);

          ctx.beginPath();
          ctx.arc(p.sx, p.sy - fontSize * 0.95, isHovered ? 3.5 : 2 * p.persp, 0, Math.PI * 2);
          ctx.fillStyle = isHovered ? '#D41514' : `rgba(212, 21, 20, ${alpha * 0.75})`;
          ctx.fill();

          if (isHovered) {
            ctx.shadowColor = 'rgba(212, 21, 20, 0.9)';
            ctx.shadowBlur = 14;
          } else {
            ctx.shadowBlur = 0;
          }

          ctx.font = `${isHovered ? 700 : 500} ${fontSize}px "JetBrains Mono", monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = isHovered ? '#D41514' : `rgba(205, 203, 202, ${alpha})`;
          ctx.fillText(p.label, p.sx, p.sy);
          ctx.shadowBlur = 0;
        }
      } catch {
        // Safe guard
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[430px] lg:h-full lg:min-h-[500px] rounded-2xl bg-[#0d0d0d] border border-[#CDCBCA]/12 hover:border-[#D41514]/40 transition-colors overflow-hidden">
      <canvas
        ref={canvasRef}
        data-interactive="true"
        className="w-full h-full block cursor-grab active:cursor-grabbing touch-none"
      />
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] px-3 py-1.5 rounded-full bg-[#080808]/90 border border-[#CDCBCA]/15 text-[#CDCBCA]/80 backdrop-blur-md">
          3D Skill Sphere • Drag to Rotate
        </span>
        {hoveredSkill && (
          <span className="font-mono text-[11px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#D41514]/20 border border-[#D41514]/50 text-[#D41514] shadow-[0_0_16px_rgba(212,21,20,0.4)]">
            {hoveredSkill}
          </span>
        )}
      </div>
      {/* <div className="pointer-events-none absolute bottom-4 inset-x-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#CDCBCA]/40">
        <span>24 Core Technologies</span>
        <span>Interactive 3D Cloud</span>
      </div> */}
    </div>
  );
}
