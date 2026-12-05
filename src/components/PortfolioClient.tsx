'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import AmbientStarfield from '@/components/canvas/AmbientStarfield';
import ArchitectureModal from '@/components/ui/ArchitectureModal';
import MagneticCursor from '@/components/ui/MagneticCursor';
import Navbar from '@/components/sections/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import TechMarquee from '@/components/sections/TechMarquee';
import SkillsSection from '@/components/sections/SkillsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import EducationSection from '@/components/sections/EducationSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/sections/Footer';
import {
  HERO_ROLES,
  NAV_LINKS,
  type ProjectItem,
} from '@/data/portfolio';

export default function PortfolioClient() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [roleIndex, setRoleIndex] = useState(0);

  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [timelineProgress, setTimelineProgress] = useState(0);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const [toastMsg, setToastMsg] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, (top / maxScroll) * 100) : 0);

      const viewportMid = top + window.innerHeight * 0.35;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const sec = document.getElementById(NAV_LINKS[i].id);
        if (sec && sec.offsetTop <= viewportMid) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }

      if (timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const pct = ((vh * 0.65 - rect.top) / rect.height) * 100;
        setTimelineProgress(Math.max(0, Math.min(100, pct)));
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopy = useCallback(async (value: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // Silent fallback
      }
      document.body.removeChild(ta);
    }
    setCopiedKey(key);
    setToastMsg(`${label} copied to clipboard`);
    setTimeout(() => setCopiedKey(null), 2000);
    setTimeout(() => setToastMsg(''), 2600);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#CDCBCA] font-sans selection:bg-[#D41514] selection:text-white overflow-x-hidden">
      <MagneticCursor />
      <AmbientStarfield />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 film-grain opacity-30"
      />

      <div className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent pointer-events-none">
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-[#D41514] shadow-[0_0_16px_#D41514,0_0_6px_#ff5555] transition-[width] duration-75"
        />
      </div>

      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#0d0d0d]/95 border border-[#D41514]/55 text-xs font-mono uppercase tracking-wider text-[#CDCBCA] shadow-[0_0_30px_rgba(212,21,20,0.35)] animate-modalIn">
          <CheckCircle2 className="w-4 h-4 text-[#D41514]" />
          {toastMsg}
        </div>
      )}

      <Navbar
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <HeroSection roleIndex={roleIndex} />

      <TechMarquee />
      <SkillsSection />
      <ExperienceSection timelineRef={timelineRef} timelineProgress={timelineProgress} />
      <ProjectsSection onSelectProject={setSelectedProject} />
      <EducationSection />
      <ContactSection copiedKey={copiedKey} onCopy={handleCopy} />
      <Footer />

      <ArchitectureModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
