'use client';

import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronRight,
  Cpu,
  ExternalLink,
  Github,
  Shield,
  X,
} from 'lucide-react';
import type { ProjectItem } from '@/data/portfolio';

interface ArchitectureModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ArchitectureModal({ project, onClose }: ArchitectureModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#080808]/88 backdrop-blur-xl animate-modalIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="arch-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#0d0d0d] border border-[#D41514]/50 shadow-[0_0_90px_rgba(212,21,20,0.28)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#D41514] to-transparent" />

        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#D41514]/15 text-[#D41514] border border-[#D41514]/35">
                {project.category}
              </span>
              <span className="font-mono text-xs text-[#CDCBCA]/60">{project.year}</span>
              {project.badge && (
                <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-[#CDCBCA]/10 text-[#CDCBCA]">
                  {project.badge}
                </span>
              )}
            </div>
            <h3
              id="arch-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#CDCBCA]"
            >
              {project.title}
            </h3>
            <p className="text-sm text-[#CDCBCA]/70 mt-1">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2.5 rounded-xl bg-[#121212] border border-[#CDCBCA]/15 text-[#CDCBCA] hover:border-[#D41514] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!imgError && project.image && (
          <div className="relative h-56 w-full overflow-hidden rounded-xl bg-[#080808] border border-[#CDCBCA]/12 mb-6">
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top"
            />
          </div>
        )}

        <div className="p-5 rounded-xl bg-[#121212] border border-[#CDCBCA]/10 mb-5">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#D41514] mb-2">
            <Cpu className="w-4 h-4" />
            Architectural Overview
          </div>
          <p className="text-sm sm:text-base text-[#CDCBCA]/85 leading-relaxed">
            {project.architecture.overview}
          </p>
        </div>

        <div className="space-y-3 mb-5">
          {project.architecture.modules.map((mod, idx) => (
            <div
              key={mod.title}
              className="p-4 rounded-xl bg-[#080808] border border-[#CDCBCA]/10 hover:border-[#D41514]/35 transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-1">
                <span className="font-mono text-xs text-[#D41514]">0{idx + 1}</span>
                <h4 className="font-display text-base font-bold text-[#CDCBCA]">{mod.title}</h4>
              </div>
              <p className="text-sm text-[#CDCBCA]/70 leading-relaxed pl-6">{mod.desc}</p>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-[#D41514]/8 border border-[#D41514]/25 mb-6">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#D41514] mb-2.5">
            <Shield className="w-4 h-4" />
            Key Highlights
          </div>
          <ul className="space-y-2">
            {project.architecture.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-sm text-[#CDCBCA]/85">
                <ChevronRight className="w-4 h-4 text-[#D41514] shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-5 border-t border-[#CDCBCA]/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#121212] border border-[#CDCBCA]/15 text-[#CDCBCA]"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#121212] border border-[#CDCBCA]/20 text-[#CDCBCA] font-mono text-xs uppercase tracking-widest hover:border-[#D41514] hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            )}
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D41514] text-white font-mono text-xs uppercase tracking-widest font-semibold hover:bg-[#b81110] transition-colors"
              >
                Live Demo
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D41514] text-white font-mono text-xs uppercase tracking-widest font-semibold hover:bg-[#b81110] transition-colors"
              >
                Discuss Architecture
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
