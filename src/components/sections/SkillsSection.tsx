'use client';

import { Cpu } from 'lucide-react';
import SkillGlobe3D from '@/components/canvas/SkillGlobe3D';
import Reveal3D from '@/components/ui/Reveal3D';
import Tilt3DCard from '@/components/ui/Tilt3DCard';
import { SKILL_CATEGORIES } from '@/data/portfolio';

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-20 scroll-mt-24 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal3D>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#D41514] mb-3">
                <Cpu className="w-4 h-4" />
                01 / Technical Matrix
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#CDCBCA] tracking-tight">
                Skill Ecosystem
              </h2>
            </div>
            {/* <p className="text-sm sm:text-base text-[#CDCBCA]/65 max-w-md leading-relaxed">
              Explore the full-stack engineering arsenal in 3D space—drag the interactive globe or
              hover each depth-layered Bento module.
            </p> */}
          </div>
        </Reveal3D>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Interactive 3D Rotating Skill Globe */}
          <Reveal3D className="lg:col-span-5 flex flex-col">
            <SkillGlobe3D />
          </Reveal3D>

          {/* Right Column: Clean Balanced 2-Column Bento Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SKILL_CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              const isFullWidth = cat.id === 'soft';
              return (
                <Reveal3D
                  key={cat.id}
                  delay={idx * 65}
                  className={isFullWidth ? 'sm:col-span-2' : 'sm:col-span-1'}
                >
                  <Tilt3DCard className="p-6 h-full" maxTilt={5}>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#D41514] mb-1">
                          {cat.subtitle}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#CDCBCA] leading-snug">
                          {cat.title}
                        </h3>
                      </div>
                      <div className="p-2.5 rounded-xl bg-[#121212] border border-[#CDCBCA]/15 text-[#D41514] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-lg bg-[#121212] border border-[#CDCBCA]/15 text-xs font-medium text-[#CDCBCA]/90 hover:border-[#D41514]/70 hover:bg-[#D41514]/12 hover:text-white transition-all"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </Tilt3DCard>
                </Reveal3D>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
