import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Showreel', href: '#showreel' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[5000] px-8 py-6"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      >
        <div
          className={`mx-auto flex max-w-[1600px] items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'glass rounded-full px-8 py-3'
              : 'px-0 py-0'
          }`}
        >
          {/* Logo */}
          <a
            href="#"
            className="group flex items-center gap-3"
            data-cursor-hover
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-500 group-hover:border-[#C8A65A]/30 group-hover:bg-[#C8A65A]/10">
              <span className="text-sm font-light tracking-wider text-white transition-colors duration-500 group-hover:text-[#C8A65A]">
                M
              </span>
              <div className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 rounded-full bg-[#C8A65A]/5 blur-md" />
              </div>
            </div>
            <span className="hidden text-sm font-light tracking-[0.2em] text-white/70 transition-colors duration-500 group-hover:text-white sm:block">
              MIRZA SALAM
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-10 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-cursor-hover
                className="group relative py-1 text-xs font-light tracking-[0.2em] text-white/50 transition-colors duration-300 hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-[1px] w-0 bg-[#C8A65A] transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            data-cursor-hover
            aria-label="Toggle menu"
          >
            <motion.span
              className="block h-[1px] w-6 bg-white"
              animate={mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="block h-[1px] w-6 bg-white"
              animate={mobileOpen ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="block h-[1px] w-4 bg-white"
              animate={mobileOpen ? { rotate: -45, y: -5, width: 24 } : { rotate: 0, y: 0, width: 16 }}
              transition={{ duration: 0.3 }}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[4000] flex flex-col items-center justify-center bg-[#080808]/95 backdrop-blur-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-3xl font-light tracking-wider text-white/60 transition-colors hover:text-white"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
