export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-[#CDCBCA]/10 bg-[#050505] py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display text-xl font-extrabold text-[#CDCBCA]">
            JS<span className="text-[#D41514]">.</span>
          </span>
          <span className="font-mono text-xs text-[#CDCBCA]/50">
            © {new Date().getFullYear()} Jigar Shah — Next.js Interactive 3D Portfolio
          </span>
        </div>

        <a
          href="#home"
          className="font-mono text-xs uppercase tracking-widest text-[#CDCBCA]/60 hover:text-[#D41514] transition-colors"
        >
          Back to Top ↑
        </a>
      </div>
    </footer>
  );
}
