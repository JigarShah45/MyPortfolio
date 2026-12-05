'use client';

import { GitPullRequest, GraduationCap } from 'lucide-react';
import Reveal3D from '@/components/ui/Reveal3D';
import Tilt3DCard from '@/components/ui/Tilt3DCard';
import { EDUCATION_MONOLITHS, METRICS } from '@/data/portfolio';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="relative z-20 scroll-mt-24 py-24 sm:py-32 border-t border-[#CDCBCA]/10 bg-[#0a0a0a]/90"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal3D>
          <div className="mb-12">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#D41514] mb-3">
              <GraduationCap className="w-4 h-4" />
              04 / Credentials &amp; Community
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#CDCBCA] tracking-tight">
              Education &amp; Open Source
            </h2>
          </div>
        </Reveal3D>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {METRICS.map((m, idx) => (
            <Reveal3D key={m.label} delay={idx * 60}>
              <Tilt3DCard className="p-5 h-full group" maxTilt={6}>
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#CDCBCA] group-hover:text-white flex items-baseline gap-1.5">
                  {m.value}
                  <span className="w-2 h-2 rounded-full bg-[#D41514]" />
                </div>
                <div className="text-sm font-semibold text-[#CDCBCA]/90 mt-1">{m.label}</div>
                <div className="font-mono text-[11px] text-[#CDCBCA]/50 mt-0.5">{m.detail}</div>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {EDUCATION_MONOLITHS.map((item, idx) => (
            <Reveal3D key={item.title} delay={idx * 90}>
              <Tilt3DCard
                className={`p-6 sm:p-7 h-full flex flex-col justify-between ${
                  item.type === 'oss' ? 'border-[#D41514]/35' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#D41514]">
                      {item.type === 'oss' ? (
                        <GitPullRequest className="w-4 h-4" />
                      ) : (
                        <GraduationCap className="w-4 h-4" />
                      )}
                      {item.tag}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#D41514]/70" />
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#CDCBCA] leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-[#CDCBCA]/65 mt-2">{item.org}</p>
                  <p className="text-sm text-[#CDCBCA]/75 mt-4 leading-relaxed">{item.desc}</p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#CDCBCA]/10 flex items-baseline justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#CDCBCA]/55">
                    {item.metricLabel}
                  </span>
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    {item.metricValue}
                  </span>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>
      </div>
    </section>
  );
}
