import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiPlay, FiVolume2 } from 'react-icons/fi';

export default function Showreel() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.3], [0.6, 0.3]);

  return (
    <section
      id="showreel"
      ref={sectionRef}
      className="relative overflow-hidden py-32 lg:py-48"
    >
      <div className="mx-auto max-w-[1600px] px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs font-light tracking-[0.3em] text-[#C8A65A]">
            SHOWREEL
          </p>
          <h2 className="text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl balance">
            The Art of{' '}
            <span className="gradient-text">Motion</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm font-light leading-relaxed text-white/30 balance">
            A curated selection of my best work — showcasing cinematic storytelling,
            precise editing, and creative vision.
          </p>
        </div>

        {/* Showreel Player */}
        <motion.div
          className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl"
          style={{ scale }}
        >
          {/* Thumbnail / Placeholder */}
          <div className="relative aspect-video">
            {/* Gradient background with film strip pattern */}
            <div className="absolute inset-0 bg-[#121212]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#121212] to-[#0a0a0a]" />

              {/* Abstract timeline pattern */}
              <div className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(200,166,90,0.5) 24px, rgba(200,166,90,0.5) 25px)',
                }}
              />

              {/* Center decorative elements */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Waveform abstract */}
                <div className="flex items-end gap-[2px] opacity-20">
                  {[...Array(60)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-[3px] bg-[#C8A65A]"
                      animate={{
                        height: [
                          `${Math.random() * 40 + 10}%`,
                          `${Math.random() * 70 + 20}%`,
                          `${Math.random() * 40 + 10}%`,
                        ],
                      }}
                      transition={{
                        duration: 1.5 + Math.random() * 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: Math.random() * 1,
                      }}
                      style={{ borderRadius: '2px' }}
                    />
                  ))}
                </div>
              </div>

              {/* Light leak */}
              <div className="absolute -top-20 left-1/3 h-64 w-64 rounded-full bg-[#C8A65A]/8 blur-[100px]" />
              <div className="absolute -bottom-10 right-1/4 h-48 w-48 rounded-full bg-[#D4893A]/6 blur-[80px]" />
            </div>

            {/* Muted overlay for cinematic feel */}
            <motion.div
              className="absolute inset-0 bg-black"
              style={{ opacity: overlayOpacity }}
            />

            {/* Center play button */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.div
                className="play-btn mb-6"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                data-cursor-hover
              >
                <FiPlay className="ml-1.5 h-7 w-7 text-black" />
              </motion.div>
              <p className="text-sm font-light tracking-[0.3em] text-white/40">
                WATCH SHOWREEL
              </p>
              <p className="mt-2 text-xs font-light tracking-wider text-white/20">
                02:45 &middot; 4K
              </p>
            </div>

            {/* Bottom bar */}
            <div className="absolute bottom-0 left-0 right-0 glass border-t border-white/5 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-light tracking-wider text-white/50">
                    MIRZA SALAM
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#C8A65A]/50" />
                  <span className="text-xs font-light tracking-wider text-white/30">
                    SHOWREEL 2025
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <FiVolume2 className="h-4 w-4 text-white/30" />
                  <div className="h-[2px] w-16 rounded-full bg-white/10">
                    <div className="h-full w-3/4 rounded-full bg-white/30" />
                  </div>
                  <span className="text-xs font-light tracking-wider text-white/30">
                    4K
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Glowing border effect */}
          <div className="absolute inset-0 rounded-3xl border border-white/[0.04] pointer-events-none" />
          <div className="absolute -inset-[1px] rounded-3xl opacity-30 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(200,166,90,0.15) 0%, transparent 40%, transparent 60%, rgba(200,166,90,0.15) 100%)',
            }}
          />
        </motion.div>

        {/* Bottom note */}
        <motion.p
          className="mt-10 text-center text-xs font-light tracking-wider text-white/20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Full showreel coming soon — placeholder will be replaced with final edit
        </motion.p>
      </div>
    </section>
  );
}
