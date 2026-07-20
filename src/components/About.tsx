import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-32 lg:py-48"
    >
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-0 h-96 w-96 -translate-y-1/2 rounded-full bg-[#C8A65A]/3 blur-[150px]" />

      <div className="mx-auto max-w-[1600px] px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left - Visual Composition */}
          <ScrollReveal direction="right" className="relative">
            <motion.div
              className="relative overflow-hidden rounded-2xl"
              style={{ y: imageY, scale: imageScale }}
            >
              {/* Main image */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#121212]">
                <img
                  src="/images/cinematic-workspace.jpg"
                  alt="Cinematic editing workspace"
                  className="h-full w-full object-cover opacity-80"
                  loading="lazy"
                />

                {/* Glass overlay card */}
                <div className="absolute bottom-8 left-8 right-8 glass rounded-xl p-6">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-[#C8A65A]/20 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-[#C8A65A] animate-pulse" />
                    </div>
                    <div>
                      <p className="text-xs font-light tracking-wider text-white/50">
                        CURRENTLY
                      </p>
                      <p className="text-sm font-light text-white">
                        Available for Projects
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating decorative element */}
              <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-sm" />
              <div className="absolute -bottom-4 -left-4 h-20 w-20 rounded-full border border-[#C8A65A]/10 bg-[#C8A65A]/5 backdrop-blur-sm" />
            </motion.div>
          </ScrollReveal>

          {/* Right - Content */}
          <div className="space-y-10">
            <ScrollReveal>
              <div className="space-y-4">
                <p className="text-xs font-light tracking-[0.3em] text-[#C8A65A]">
                  ABOUT ME
                </p>
                <h2 className="text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl balance">
                  The Editor Behind{' '}
                  <span className="gradient-text">the Frame</span>
                </h2>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="gold-line" />
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-base leading-relaxed text-white/40 sm:text-lg balance">
                Creative and motivated Video Editor focused on cinematic storytelling,
                short-form content, and visual communication. Trained in professional
                video editing and post-production, with hands-on experience developing
                personal and academic projects from concept to final edit.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-base leading-relaxed text-white/30 balance">
                Strong interest in pacing, sound design, color, and creating videos
                that connect with audiences. Currently based in Kozhikode, Kerala,
                bringing a unique perspective influenced by the rich visual culture
                of South India.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="flex flex-wrap gap-3 pt-4">
                {['Cinematic Storytelling', 'Sound Design', 'Color Grading', 'Visual Communication'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/5 bg-white/[0.02] px-5 py-2.5 text-xs font-light tracking-wider text-white/50 transition-all duration-300 hover:border-[#C8A65A]/20 hover:bg-[#C8A65A]/5 hover:text-white/80"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
