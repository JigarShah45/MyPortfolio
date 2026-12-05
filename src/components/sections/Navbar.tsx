'use client';

import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/portfolio';

interface NavbarProps {
  activeSection: string;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Navbar({
  activeSection,
  mobileMenuOpen,
  setMobileMenuOpen,
}: NavbarProps) {
  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-5 py-2.5 rounded-full bg-[#0d0d0d]/80 backdrop-blur-xl border border-[#CDCBCA]/12 shadow-[0_12px_40px_rgba(0,0,0,0.6)] pointer-events-auto">
        <a
          href="#home"
          className="group inline-flex items-baseline font-display text-xl sm:text-2xl font-extrabold tracking-tighter text-[#CDCBCA] pl-1"
        >
          JS
          <span className="inline-block w-2 h-2 rounded-full bg-[#D41514] ml-0.5 shadow-[0_0_12px_#D41514] group-hover:scale-125 transition-transform" />
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-widest transition-all ${
                  isActive
                    ? 'text-white bg-[#D41514] shadow-[0_0_18px_rgba(212,21,20,0.45)]'
                    : 'text-[#CDCBCA]/70 hover:text-white hover:bg-[#161616]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/Jigar_Shah_Resume.pdf"
            download="Jigar_Shah_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#121212] border border-[#CDCBCA]/20 text-[11px] font-mono uppercase tracking-widest text-[#CDCBCA] hover:border-[#D41514] hover:text-white transition-all"
          >
            <Download className="w-3.5 h-3.5 text-[#D41514]" />
            Resume
          </a>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#121212] border border-[#D41514]/50 text-[11px] font-mono uppercase tracking-widest text-[#CDCBCA] hover:bg-[#D41514] hover:text-white hover:shadow-[0_0_24px_rgba(212,21,20,0.5)] transition-all"
          >
            Hire Me
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-full bg-[#121212] border border-[#CDCBCA]/15 text-[#CDCBCA] hover:border-[#D41514]"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden mt-3 max-w-5xl mx-auto rounded-2xl bg-[#0d0d0d]/95 backdrop-blur-2xl border border-[#CDCBCA]/15 p-4 shadow-2xl pointer-events-auto animate-modalIn">
          <nav className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl font-mono text-xs uppercase tracking-widest transition-colors ${
                    isActive
                      ? 'bg-[#D41514] text-white'
                      : 'text-[#CDCBCA]/85 hover:bg-[#141414] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="/Jigar_Shah_Resume.pdf"
              download="Jigar_Shah_Resume.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#121212] border border-[#D41514]/45 font-mono text-xs uppercase tracking-widest text-[#CDCBCA] hover:bg-[#D41514] hover:text-white transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
