'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Terminal } from 'lucide-react';
import ProjectMiniCanvas3D from '@/components/canvas/ProjectMiniCanvas3D';
import Reveal3D from '@/components/ui/Reveal3D';
import Tilt3DCard from '@/components/ui/Tilt3DCard';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '@/data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCardMedia({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);

  if (imgError || !project.image) {
    return <ProjectMiniCanvas3D type={project.visualType} />;
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#080808] border border-[#CDCBCA]/12 group/img">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        decoding="async"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/img:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/80 via-transparent to-transparent" />
      <span className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#0d0d0d]/85 backdrop-blur-md text-[#D41514] border border-[#D41514]/40">
        {project.category}
      </span>
      {project.badge && (
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#0d0d0d]/85 backdrop-blur-md text-[#CDCBCA] border border-[#CDCBCA]/20">
          {project.live && <span className="w-1.5 h-1.5 rounded-full bg-[#D41514] animate-pulse" />}
          {project.badge}
        </span>
      )}
    </div>
  );
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  // Only show filters that actually have projects
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(PROJECTS.map((p) => p.category)))] as ('All' | ProjectCategory)[],
    []
  );

  const filteredProjects =
    activeCategory === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative z-20 scroll-mt-24 py-20 sm:py-32 border-t border-[#CDCBCA]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal3D>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#D41514] mb-3">
                <Terminal className="w-4 h-4" />
                03 / Selected Work
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#CDCBCA] tracking-tight">
                Featured Projects
              </h2>
            </div>
            {/* <p className="text-sm sm:text-base text-[#CDCBCA]/65 max-w-md leading-relaxed">
              ERP, HR, real-time and e-commerce builds. Open any card for the architecture behind it.
            </p> */}
          </div>
        </Reveal3D>

        <Reveal3D delay={50}>
          <div className="flex gap-2 mb-8 sm:mb-10 overflow-x-auto pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={active}
                  className={`shrink-0 px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-widest transition-all border ${
                    active
                      ? 'bg-[#D41514] border-[#D41514] text-white shadow-[0_0_20px_rgba(212,21,20,0.45)]'
                      : 'bg-[#0d0d0d] border-[#CDCBCA]/15 text-[#CDCBCA]/70 hover:text-white hover:border-[#D41514]/50'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Reveal3D>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProjects.map((project, idx) => (
            <Reveal3D key={project.id} delay={(idx % 3) * 80} className="h-full">
              <Tilt3DCard
                className="p-4 sm:p-5 h-full cursor-pointer group"
                maxTilt={5}
                onClick={() => onSelectProject(project)}
              >
                <ProjectCardMedia project={project} />

                <div className="flex items-baseline justify-between gap-3 mt-5">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#CDCBCA] group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-[#CDCBCA]/50 shrink-0">{project.year}</span>
                </div>

                <p className="mt-2 text-sm text-[#CDCBCA]/70 leading-relaxed line-clamp-2 min-h-[2.8rem]">
                  {project.blurb}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.cardTech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] text-[#CDCBCA]/70 bg-[#080808] px-2 py-0.5 rounded border border-[#CDCBCA]/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#121212] border border-[#CDCBCA]/15 font-mono text-xs uppercase tracking-widest text-[#CDCBCA] hover:bg-[#D41514] hover:border-[#D41514] hover:text-white hover:shadow-[0_0_24px_rgba(212,21,20,0.45)] transition-all"
                  >
                    Details
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${project.title} GitHub repository`}
                      className="p-2.5 rounded-xl bg-[#121212] border border-[#CDCBCA]/15 text-[#CDCBCA] hover:border-[#D41514] hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${project.title} live demo`}
                      className="p-2.5 rounded-xl bg-[#D41514]/15 border border-[#D41514]/45 text-[#D41514] hover:bg-[#D41514] hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>
      </div>
    </section>
  );
}
