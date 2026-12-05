'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Reveal3DProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export default function Reveal3D({ children, delay = 0, className = '' }: Reveal3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transform: visible
          ? 'perspective(1200px) rotateX(0deg) translateY(0px)'
          : 'perspective(1200px) rotateX(8deg) translateY(32px)',
        opacity: visible ? 1 : 0,
        transition:
          'transform 750ms cubic-bezier(0.22, 1, 0.36, 1), opacity 750ms ease-out',
      }}
      className={className}
    >
      {children}
    </div>
  );
}
