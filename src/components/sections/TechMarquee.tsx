import { TECH_MARQUEE } from '@/data/portfolio';

export default function TechMarquee() {
  return (
    <div className="relative z-20 border-y border-[#CDCBCA]/10 bg-[#0b0b0b] py-4 overflow-hidden">
      <div className="animate-marquee flex items-center gap-8">
        {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-mono text-xs sm:text-sm tracking-[0.22em] text-[#CDCBCA]/70 hover:text-white transition-colors">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D41514] shadow-[0_0_8px_#D41514]" />
          </div>
        ))}
      </div>
    </div>
  );
}
