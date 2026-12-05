'use client';

import { useEffect, useRef } from 'react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

/** Tech stack labels that orbit the geodesic core (depth-sorted, 3D). */
const ORBIT_LABELS = ['React', 'Next.js', 'Node.js', 'Express', 'PHP', 'MySQL', 'Socket.io', 'JavaScript'];

export default function HeroMorphCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let running = true;

    const VERTEX_COUNT = 72;
    const golden = Math.PI * (3 - Math.sqrt(5));

    const verts: Vec3[] = Array.from({ length: VERTEX_COUNT }, (_, i) => {
      const y = 1 - (i / (VERTEX_COUNT - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return {
        x: Math.cos(theta) * radius * 0.96,
        y: y * 0.96,
        z: Math.sin(theta) * radius * 0.96,
      };
    });

    const edges: [number, number][] = [];
    for (let i = 0; i < VERTEX_COUNT; i++) {
      for (let j = i + 1; j < VERTEX_COUNT; j++) {
        const d = Math.hypot(verts[i].x - verts[j].x, verts[i].y - verts[j].y, verts[i].z - verts[j].z);
        if (d < 0.56) edges.push([i, j]);
      }
    }

    const pulses = Array.from({ length: 18 }, (_, i) => ({
      edgeIndex: (i * 3) % edges.length,
      t: Math.random(),
      speed: 0.008 + Math.random() * 0.012,
    }));

    const constellation = Array.from({ length: 68 }, (_, i) => {
      const theta = Math.random() * Math.PI * 2;
      const u = Math.random() * 2 - 1;
      const rad = 1.38 + Math.random() * 1.15;
      const sq = Math.sqrt(1 - u * u);
      return {
        x: rad * sq * Math.cos(theta),
        y: rad * sq * Math.sin(theta),
        z: rad * u,
        size: Math.random() * 1.6 + 0.7,
        crimson: i % 4 === 0,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const ringCount = 72;
    const ringPts: Vec3[] = Array.from({ length: ringCount }, (_, i) => {
      const a = (i / ringCount) * Math.PI * 2;
      return { x: Math.cos(a) * 1.34, y: 0, z: Math.sin(a) * 1.34 };
    });

    const pointer = {
      dragging: false,
      lastX: 0,
      lastY: 0,
      velX: 0,
      velY: 0,
      rotX: 0.25,
      rotY: 0.4,
      mouseX: 0,
      mouseY: 0,
      targetMouseX: 0,
      targetMouseY: 0,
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

    const onPointerDown = (e: PointerEvent) => {
      pointer.dragging = true;
      pointer.lastX = e.clientX;
      pointer.lastY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      pointer.targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
      if (pointer.dragging) {
        pointer.velY = (e.clientX - pointer.lastX) * 0.008;
        pointer.velX = (e.clientY - pointer.lastY) * 0.008;
        pointer.rotY += pointer.velY;
        pointer.rotX += pointer.velX;
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
      }
    };
    const onPointerUp = () => {
      pointer.dragging = false;
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    // Pause rendering when the hero is scrolled out of view.
    const io = new IntersectionObserver(
      ([entry]) => {
        const next = entry.isIntersecting;
        if (next && !running) {
          running = true;
          rafId = requestAnimationFrame(render);
        } else if (!next) {
          running = false;
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    const rotate3D = (pt: Vec3, rx: number, ry: number, rz: number): Vec3 => {
      const cy = Math.cos(ry);
      const sy = Math.sin(ry);
      const x1 = pt.x * cy - pt.z * sy;
      const z1 = pt.x * sy + pt.z * cy;
      const cx = Math.cos(rx);
      const sx = Math.sin(rx);
      const y2 = pt.y * cx - z1 * sx;
      const z2 = pt.y * sx + z1 * cx;
      const cz = Math.cos(rz);
      const sz = Math.sin(rz);
      return { x: x1 * cz - y2 * sz, y: x1 * sz + y2 * cz, z: z2 };
    };

    let time = 0;

    function render() {
      if (!running) return;
      try {
        if (!reduceMotion) time += 0.0065;

        pointer.mouseX += (pointer.targetMouseX - pointer.mouseX) * 0.05;
        pointer.mouseY += (pointer.targetMouseY - pointer.mouseY) * 0.05;

        if (!pointer.dragging) {
          pointer.velX *= 0.94;
          pointer.velY *= 0.94;
          if (!reduceMotion) {
            pointer.rotX += pointer.velX + 0.0022;
            pointer.rotY += pointer.velY + 0.0052;
          }
        }

        ctx!.clearRect(0, 0, width, height);

        const isDesktop = width >= 1024;
        const cx = isDesktop ? width * 0.72 : width * 0.5;
        const cy = isDesktop ? height * 0.52 : height * 0.5;
        const scale = Math.min(width, height) * (isDesktop ? 0.34 : 0.36);
        const fov = 4.1;

        const project = (pt: Vec3, scaleMult = 1) => {
          const persp = fov / Math.max(pt.z + fov, 0.45);
          return {
            x: cx + pt.x * scale * scaleMult * persp,
            y: cy + pt.y * scale * scaleMult * persp,
            z: pt.z,
            persp,
          };
        };

        const nebula = ctx!.createRadialGradient(cx, cy, scale * 0.06, cx, cy, scale * 1.55);
        nebula.addColorStop(0, 'rgba(212, 21, 20, 0.24)');
        nebula.addColorStop(0.42, 'rgba(212, 21, 20, 0.06)');
        nebula.addColorStop(1, 'rgba(8, 8, 8, 0)');
        ctx!.fillStyle = nebula;
        ctx!.fillRect(0, 0, width, height);

        const rx = pointer.rotX + pointer.mouseY * 0.42;
        const ry = pointer.rotY + pointer.mouseX * 0.52;
        const rz = time * 0.2;

        // Background constellation
        for (const p of constellation) {
          const r = rotate3D(p, rx * 0.35, ry * 0.35, -rz * 0.25);
          const pr = project(r);
          const twinkle = 0.65 + 0.35 * Math.sin(time * 3.5 + p.phase);
          const alpha = Math.max(0.1, Math.min(0.85, (pr.persp - 0.52) * 1.25)) * twinkle;
          ctx!.beginPath();
          ctx!.arc(pr.x, pr.y, Math.max(0.6, p.size * pr.persp), 0, Math.PI * 2);
          ctx!.fillStyle = p.crimson
            ? `rgba(212, 21, 20, ${alpha})`
            : `rgba(205, 203, 202, ${alpha * 0.7})`;
          ctx!.fill();
        }

        // Orbital rings
        const drawRing = (tiltX: number, tiltZ: number, speed: number, color: string, scaleM: number) => {
          ctx!.beginPath();
          ringPts.forEach((p, i) => {
            const r = rotate3D(p, tiltX + rx * 0.25, -ry * speed, tiltZ + time * 0.35);
            const pr = project(r, scaleM);
            if (i === 0) ctx!.moveTo(pr.x, pr.y);
            else ctx!.lineTo(pr.x, pr.y);
          });
          ctx!.closePath();
          ctx!.strokeStyle = color;
          ctx!.lineWidth = 1;
          ctx!.stroke();
        };
        drawRing(0.85, 0.35, 0.65, 'rgba(205, 203, 202, 0.24)', 1.02);
        drawRing(-0.75, -0.5, -0.5, 'rgba(212, 21, 20, 0.26)', 1.14);

        // Geodesic mesh
        const projected = verts.map((v) => project(rotate3D(v, rx, ry, rz), 1));

        edges.forEach(([i, j], eIdx) => {
          const a = projected[i];
          const b = projected[j];
          const depthAlpha = Math.max(0.08, Math.min(0.68, ((a.z + b.z) * 0.5 + 1.2) / 2.2));
          const crimson = eIdx % 5 === 0;
          ctx!.beginPath();
          ctx!.moveTo(a.x, a.y);
          ctx!.lineTo(b.x, b.y);
          ctx!.strokeStyle = crimson
            ? `rgba(212, 21, 20, ${depthAlpha * 0.95})`
            : `rgba(205, 203, 202, ${depthAlpha * 0.65})`;
          ctx!.lineWidth = (crimson ? 1.25 : 0.9) * ((a.persp + b.persp) * 0.5);
          ctx!.stroke();
        });

        // Data packets travelling along edges
        for (const pulse of pulses) {
          if (!reduceMotion) pulse.t += pulse.speed;
          if (pulse.t >= 1) {
            pulse.t = 0;
            pulse.edgeIndex = Math.floor(Math.random() * edges.length);
          }
          const edge = edges[pulse.edgeIndex % edges.length];
          if (!edge) continue;
          const a = projected[edge[0]];
          const b = projected[edge[1]];
          const px = a.x + (b.x - a.x) * pulse.t;
          const py = a.y + (b.y - a.y) * pulse.t;
          const pSize = 3.2 * ((a.persp + b.persp) * 0.5);
          const glow = ctx!.createRadialGradient(px, py, 0, px, py, pSize * 4);
          glow.addColorStop(0, 'rgba(255, 235, 235, 0.95)');
          glow.addColorStop(0.35, 'rgba(212, 21, 20, 0.85)');
          glow.addColorStop(1, 'rgba(212, 21, 20, 0)');
          ctx!.fillStyle = glow;
          ctx!.beginPath();
          ctx!.arc(px, py, pSize * 4, 0, Math.PI * 2);
          ctx!.fill();
        }

        // Vertices
        [...projected]
          .map((p, idx) => ({ ...p, idx }))
          .sort((a, b) => a.z - b.z)
          .forEach((v) => {
            const alpha = Math.max(0.2, Math.min(1, (v.z + 1.25) / 2.2));
            const rad = 2.4 * v.persp;
            const accent = v.idx % 3 === 0;
            if (accent) {
              const halo = ctx!.createRadialGradient(v.x, v.y, 0, v.x, v.y, rad * 4);
              halo.addColorStop(0, `rgba(212, 21, 20, ${alpha * 0.8})`);
              halo.addColorStop(1, 'rgba(212, 21, 20, 0)');
              ctx!.fillStyle = halo;
              ctx!.beginPath();
              ctx!.arc(v.x, v.y, rad * 4, 0, Math.PI * 2);
              ctx!.fill();
            }
            ctx!.fillStyle = accent
              ? `rgba(255, 240, 240, ${alpha})`
              : `rgba(205, 203, 202, ${alpha * 0.85})`;
            ctx!.beginPath();
            ctx!.arc(v.x, v.y, Math.max(1, rad * 0.65), 0, Math.PI * 2);
            ctx!.fill();
          });

        // Orbiting tech labels: a tilted orbit around the core, depth-faded
        const fontPx = isDesktop ? 12 : 10;
        ctx!.font = `600 ${fontPx}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx!.textAlign = 'center';
        ctx!.textBaseline = 'middle';
        ORBIT_LABELS.map((label, i) => {
          const a = (i / ORBIT_LABELS.length) * Math.PI * 2 + time * 0.9;
          const base: Vec3 = { x: Math.cos(a) * 1.62, y: Math.sin(a * 2) * 0.16, z: Math.sin(a) * 1.62 };
          const r = rotate3D(base, 0.42 + rx * 0.2, ry * 0.25, -0.18);
          return { label, ...project(r) };
        })
          .sort((a, b) => a.z - b.z)
          .forEach((l) => {
            const front = Math.max(0, Math.min(1, (l.z + 1.7) / 3.4));
            const alpha = 0.18 + front * 0.82;
            const tw = ctx!.measureText(l.label).width + 16;
            const th = fontPx + 10;
            ctx!.fillStyle = `rgba(13, 13, 13, ${0.55 + front * 0.35})`;
            ctx!.strokeStyle = `rgba(212, 21, 20, ${alpha * 0.7})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.roundRect(l.x - tw / 2, l.y - th / 2, tw, th, th / 2);
            ctx!.fill();
            ctx!.stroke();
            ctx!.fillStyle = `rgba(205, 203, 202, ${alpha})`;
            ctx!.fillText(l.label, l.x, l.y + 0.5);
          });
      } catch {
        // Resilient frame guard
      }
      rafId = requestAnimationFrame(render);
    }

    rafId = requestAnimationFrame(render);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-interactive="true"
      role="img"
      aria-label="Interactive 3D geodesic core with orbiting tech stack labels"
      className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
    />
  );
}
