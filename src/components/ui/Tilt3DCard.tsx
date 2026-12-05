'use client';

import React, { useRef, useState } from 'react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  onClick?: () => void;
}

export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 6,
  onClick,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
  });
  const [spot, setSpot] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    const rotY = ((x - rect.width / 2) / (rect.width / 2)) * maxTilt;
    const rotX = -((y - rect.height / 2) / (rect.height / 2)) * maxTilt;

    setStyle({
      transform: `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.012,1.012,1.012)`,
    });
    setSpot({ x: px, y: py, opacity: 1 });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
    });
    setSpot((s) => ({ ...s, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{
        ...style,
        transition:
          'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, box-shadow 300ms ease',
      }}
      className={`relative overflow-hidden rounded-2xl bg-[#0d0d0d]/90 backdrop-blur-xl border border-[#CDCBCA]/12 hover:border-[#D41514]/55 hover:shadow-[0_24px_60px_-18px_rgba(212,21,20,0.24)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spot.opacity,
          background: `radial-gradient(460px circle at ${spot.x}% ${spot.y}%, rgba(212, 21, 20, 0.16), transparent 60%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spot.opacity * 0.55,
          background: `radial-gradient(220px circle at ${spot.x}% ${spot.y}%, rgba(205, 203, 202, 0.1), transparent 55%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </div>
  );
}
