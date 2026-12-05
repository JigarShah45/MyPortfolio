'use client';

import React from 'react';
import { Briefcase } from 'lucide-react';
import Reveal3D from '@/components/ui/Reveal3D';
import Tilt3DCard from '@/components/ui/Tilt3DCard';
import { EXPERIENCES } from '@/data/portfolio';

interface ExperienceSectionProps {
  timelineRef: React.RefObject<HTMLDivElement | null>;
  timelineProgress: number;
}

export default function ExperienceSection({
  timelineRef,
  timelineProgress,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="relative z-20 scroll-mt-24 py-24 sm:py-32 border-t border-[#CDCBCA]/10 bg-[#0a0a0a]/90"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal3D>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#D41514] mb-3">
                <Briefcase className="w-4 h-4" />
                02 / Career Trajectory
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#CDCBCA] tracking-tight">
                Experience Timeline
              </h2>
            </div>
            {/* <p className="text-sm sm:text-base text-[#CDCBCA]/65 max-w-md leading-relaxed">
              Production engineering internships spanning full-stack PHP/JavaScript systems,
              Python development, and responsive e-commerce platforms.
            </p> */}
          </div>
        </Reveal3D>

        <div ref={timelineRef} className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-6 top-4 bottom-4 w-[2px] bg-[#CDCBCA]/12 rounded-full"
          />
          <div
            aria-hidden="true"
            style={{ height: `${timelineProgress}%` }}
            className="hidden md:block absolute left-6 top-4 w-[2px] max-h-[calc(100%-2rem)] bg-[#D41514] shadow-[0_0_16px_#D41514] rounded-full transition-[height] duration-150"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal3D key={exp.id} delay={idx * 90}>
                <div className="relative md:pl-16">
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute left-[15px] top-8 w-5 h-5 rounded-full bg-[#080808] border-2 border-[#D41514] items-center justify-center shadow-[0_0_18px_rgba(212,21,20,0.85)]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D41514] animate-ping" />
                  </div>

                  <Tilt3DCard className="p-6 sm:p-8" maxTilt={5}>
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#CDCBCA]/10">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-2">
                          <span className="font-mono text-xs text-[#D41514] tracking-widest uppercase">
                            {exp.period}
                          </span>
                          {exp.status === 'ACTIVE' && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D41514]/15 border border-[#D41514]/45 font-mono text-[10px] tracking-widest text-[#D41514]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#D41514] animate-pulse" />
                              PRESENT
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#CDCBCA]">
                          {exp.role}{' '}
                          <span className="text-[#CDCBCA]/40 font-normal">|</span>{' '}
                          <span className="text-white">{exp.company}</span>
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#121212] border border-[#CDCBCA]/12 text-[#CDCBCA]/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {exp.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-sm sm:text-base text-[#CDCBCA]/78 leading-relaxed"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D41514] shrink-0 shadow-[0_0_8px_#D41514]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </Tilt3DCard>
                </div>
              </Reveal3D>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
