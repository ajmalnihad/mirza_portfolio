import { FiArrowUp, FiLinkedin } from 'react-icons/fi';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/[0.03] bg-[#080808]">
      <div className="mx-auto max-w-[1600px] px-8 py-16">
        {/* Top row */}
        <div className="flex flex-col items-center justify-between gap-8 border-b border-white/[0.03] pb-12 lg:flex-row">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <span className="text-sm font-light tracking-wider text-[#C8A65A]">M</span>
            </div>
            <div>
              <p className="text-sm font-light tracking-wider text-white/70">
                MIRZA SALAM
              </p>
              <p className="text-xs font-light tracking-wider text-white/25">
                Video Editor & Cinematic Storyteller
              </p>
            </div>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            data-cursor-hover
            className="group flex items-center gap-3 rounded-full border border-white/5 bg-white/[0.02] px-5 py-3 text-xs font-light tracking-wider text-white/40 transition-all duration-500 hover:border-[#C8A65A]/20 hover:text-white"
          >
            BACK TO TOP
            <FiArrowUp className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-1" />
          </button>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col items-center justify-between gap-6 pt-8 lg:flex-row">
          <p className="text-xs font-light tracking-wider text-white/20">
            &copy; {new Date().getFullYear()} Mirza Salam. Crafted with intention.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="mailto:mirzasalam120@gmail.com"
              data-cursor-hover
              className="text-xs font-light tracking-wider text-white/25 transition-colors duration-300 hover:text-white/60"
            >
              mirzasalam120@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/mirza-salam-1964aa250"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="flex items-center gap-2 text-xs font-light tracking-wider text-white/25 transition-colors duration-300 hover:text-white/60"
            >
              <FiLinkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>

          <p className="text-xs font-light tracking-wider text-white/15">
            Kozhikode, Kerala
          </p>
        </div>

        {/* Decorative bottom line */}
        <div className="mt-12 gold-line" />
      </div>
    </footer>
  );
}
