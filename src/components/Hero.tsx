import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiChevronDown, FiPlay } from 'react-icons/fi';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background cinematic layer */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale: bgScale }}
      >
        {/* Dark gradient base */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#080808] to-[#0d0d0d]" />

        {/* Abstract film strip pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(200,166,90,0.3) 40px, rgba(200,166,90,0.3) 42px)',
          }}
        />

        {/* Light leaks */}
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-[#C8A65A]/5 blur-[120px]" />
        <div className="absolute -bottom-40 right-1/4 h-80 w-80 rounded-full bg-[#D4893A]/4 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C8A65A]/3 blur-[150px]" />

        {/* Timeline abstract graphic */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
          <div className="flex gap-1">
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="h-80 w-2 rounded-full bg-white"
                style={{
                  opacity: Math.random() * 0.5 + 0.1,
                  height: `${Math.random() * 60 + 15}%`,
                  alignSelf: Math.random() > 0.5 ? 'flex-start' : 'flex-end',
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Main content */}
      <motion.div
        className="relative z-10 mx-auto max-w-[1600px] px-8 text-center"
        style={{ y: titleY, opacity, scale }}
      >
        {/* Top label */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="inline-flex items-center gap-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#C8A65A]/50" />
            <span className="text-xs font-light tracking-[0.4em] text-[#C8A65A]">
              VIDEO EDITOR & STORYTELLER
            </span>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#C8A65A]/50" />
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          className="mx-auto max-w-5xl text-6xl font-light leading-[1.05] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-[7rem] balance"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          Crafting{' '}
          <span className="gradient-text italic">Cinematic</span>
          <br />
          Stories That{' '}
          <span className="gradient-text">Resonate</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mx-auto mt-8 max-w-xl text-base font-light leading-relaxed text-white/40 sm:text-lg balance"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          Where editing precision meets emotional storytelling.
          Every cut, every frame, every sound — crafted with intention.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <a
            href="#showreel"
            data-cursor-hover
            className="group flex items-center gap-3 rounded-full bg-[#C8A65A] px-8 py-4 text-sm font-medium tracking-wider text-black transition-all duration-500 hover:bg-[#D4893A] hover:shadow-[0_0_40px_rgba(200,166,90,0.3)]"
          >
            <FiPlay className="h-4 w-4" />
            WATCH SHOWREEL
          </a>
          <a
            href="#projects"
            data-cursor-hover
            className="group flex items-center gap-2 rounded-full border border-white/10 px-8 py-4 text-sm font-light tracking-wider text-white/60 transition-all duration-500 hover:border-[#C8A65A]/30 hover:text-white hover:bg-white/5"
          >
            VIEW PROJECTS
          </a>
        </motion.div>

        {/* Floating editing meta */}
        <motion.div
          className="mt-16 flex items-center justify-center gap-8 text-xs font-light tracking-wider text-white/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.0, duration: 1 }}
        >
          <span>4K</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span>24fps</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span>10-BIT</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span>CINEMATIC</span>
        </motion.div>
      </motion.div>

      {/* Bottom scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 12, 0] }}
        transition={{
          opacity: { delay: 3.3, duration: 0.6 },
          y: { delay: 3.3, duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <FiChevronDown className="h-5 w-5 text-white/30" />
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-40 bg-gradient-to-t from-[#080808] to-transparent" />
    </section>
  );
}
