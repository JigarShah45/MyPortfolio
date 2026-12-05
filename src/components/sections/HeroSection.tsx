'use client';

import { ArrowRight, ArrowUpRight, Box, Download } from 'lucide-react';
import HeroMorphCanvas from '@/components/canvas/HeroMorphCanvas';
import { HERO_ROLES } from '@/data/portfolio';

interface HeroSectionProps {
  roleIndex: number;
}

export default function HeroSection({ roleIndex }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative z-20 min-h-screen flex flex-col justify-center pt-36 sm:pt-40 pb-20 bg-arch-grid overflow-hidden"
    >
      <HeroMorphCanvas />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808]/80 via-[#080808]/35 to-transparent lg:from-[#080808]/55 lg:via-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080808] to-transparent"
      />

      <div className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-8 pointer-events-none">
        <div className="max-w-3xl pointer-events-auto">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0d0d0d]/85 border border-[#CDCBCA]/15 backdrop-blur-md mb-7">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D41514] opacity-80" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D41514]" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#CDCBCA]/90">
              Bhayandar, Mumbai • Open to Opportunities
            </span>
          </div>

          <h1 className="font-display font-extrabold tracking-tight leading-[0.92]">
            <span className="block text-[2.6rem] min-[400px]:text-5xl sm:text-7xl lg:text-[5.75rem] text-platinum-shimmer">
              JIGAR SHAH
            </span>
          </h1>

          <div className="mt-4 h-10 sm:h-12 flex items-center overflow-hidden">
            <span className="font-mono text-xs sm:text-sm text-[#D41514] mr-3">&gt;_</span>
            <span
              key={roleIndex}
              className="font-display text-xl sm:text-3xl lg:text-4xl font-bold text-[#D41514] tracking-tight animate-roleSlide"
            >
              {HERO_ROLES[roleIndex]}
            </span>
          </div>

          <p className="mt-5 text-sm sm:text-lg text-[#CDCBCA]/75 max-w-xl leading-relaxed">
            Full Stack Developer building dynamic web applications and resilient backend systems
            with{' '}
            <span className="text-[#CDCBCA] font-medium">
              React.js, Next.js, Node.js, PHP, MySQL &amp; JavaScript
            </span>
            .
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 px-5 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#D41514] text-white font-mono text-xs sm:text-sm uppercase tracking-widest font-semibold hover:bg-[#b81110] hover:-translate-y-0.5 shadow-[0_0_32px_rgba(212,21,20,0.45)] hover:shadow-[0_0_48px_rgba(212,21,20,0.7)] transition-all"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="/Jigar_Shah_Resume.pdf"
              download="Jigar_Shah_Resume.pdf"
              className="group inline-flex items-center gap-3 px-5 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#0d0d0d]/85 backdrop-blur-md border border-[#D41514]/50 text-[#CDCBCA] font-mono text-xs sm:text-sm uppercase tracking-widest font-semibold hover:bg-[#D41514]/15 hover:border-[#D41514] hover:text-white hover:-translate-y-0.5 transition-all"
            >
              <Download className="w-4 h-4 text-[#D41514] group-hover:translate-y-0.5 transition-transform" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-5 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#0d0d0d]/85 backdrop-blur-md border border-[#CDCBCA]/30 text-[#CDCBCA] font-mono text-xs sm:text-sm uppercase tracking-widest font-semibold hover:border-[#D41514] hover:text-white hover:-translate-y-0.5 transition-all"
            >
              Initiate Contact
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* <div className="mt-14 lg:mt-20 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#CDCBCA]/50 pointer-events-none">
          <Box className="w-3.5 h-3.5 text-[#D41514]" />
          <span className="hidden sm:inline">Drag the core to orbit</span>
          <span className="sm:hidden">Swipe the core to orbit</span>
        </div> */}
      </div>
    </section>
  );
}
