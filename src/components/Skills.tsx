import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { StaggerContainer, StaggerItem } from './ScrollReveal';
import { FiEdit3, FiVideo, FiCamera, FiMusic, FiLayout, FiZap, FiFilm, FiImage } from 'react-icons/fi';

const skills = [
  { icon: FiEdit3, label: 'Video Editing', level: 92 },
  { icon: FiFilm, label: 'Cinematic Storytelling', level: 88 },
  { icon: FiImage, label: 'Color Correction & Grading', level: 85 },
  { icon: FiMusic, label: 'Sound Design', level: 82 },
  { icon: FiZap, label: 'Short-Form Content', level: 90 },
  { icon: FiCamera, label: 'Social Media Video', level: 87 },
  { icon: FiLayout, label: 'Transitions & Pacing', level: 89 },
  { icon: FiVideo, label: 'Visual Storytelling', level: 86 },
];

const software = [
  { name: 'DaVinci Resolve', level: 'Basic', years: '6 months', percentage: 35 },
  { name: 'Adobe Premiere Pro', level: 'Intermediate', years: '1+ year', percentage: 65 },
  { name: 'Adobe After Effects', level: 'Basic', years: '6 months', percentage: 30 },
  { name: 'CapCut', level: 'Proficient', years: '2+ years', percentage: 88 },
];

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-32 lg:py-48">
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 h-[600px] w-[600px] -translate-y-1/2 translate-x-1/3 rounded-full bg-[#D4893A]/3 blur-[180px]" />

      <div className="mx-auto max-w-[1600px] px-8">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <p className="mb-4 text-xs font-light tracking-[0.3em] text-[#C8A65A]">
            EXPERTISE
          </p>
          <h2 className="text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl balance">
            Core{' '}
            <span className="gradient-text">Skills</span>
          </h2>
        </div>

        {/* Skills Grid */}
        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <StaggerItem key={skill.label}>
              <div className="group glass-light rounded-2xl p-8 transition-all duration-500 hover:border-[#C8A65A]/15 hover:bg-white/[0.04]">
                <skill.icon className="mb-6 h-8 w-8 text-[#C8A65A]/60 transition-colors duration-500 group-hover:text-[#C8A65A]" />
                <h3 className="mb-4 text-sm font-light tracking-wider text-white/80 balance">
                  {skill.label}
                </h3>
                <div className="relative h-[1px] overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#C8A65A] to-[#D4893A]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
                  />
                </div>
                <p className="mt-3 text-xs font-light tracking-wider text-white/25">
                  {skill.level}%
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Software Section */}
        <motion.div
          className="mt-32"
          style={{ y: parallaxY }}
        >
          <div className="mb-16 text-center">
            <p className="mb-4 text-xs font-light tracking-[0.3em] text-[#C8A65A]">
              TOOLKIT
            </p>
            <h2 className="text-4xl font-light tracking-tight text-white sm:text-5xl balance">
              Software{' '}
              <span className="gradient-text">Proficiency</span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-4">
            {software.map((sw, i) => (
              <motion.div
                key={sw.name}
                className="group relative overflow-hidden rounded-2xl bg-[#121212] p-8 transition-all duration-500 hover:bg-[#161616]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
              >
                {/* Background glow */}
                <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#C8A65A]/5 blur-2xl transition-all duration-500 group-hover:bg-[#C8A65A]/10" />

                {/* Circular progress */}
                <div className="relative mb-6 flex items-center justify-center">
                  <svg className="h-28 w-28 -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="rgba(255,255,255,0.04)"
                      strokeWidth="3"
                    />
                    <motion.circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="url(#goldGradient)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={`${(sw.percentage / 100) * 327} 327`}
                      initial={{ strokeDashoffset: 327 }}
                      whileInView={{ strokeDashoffset: 327 - (sw.percentage / 100) * 327 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1], delay: 0.5 + i * 0.1 }}
                    />
                    <defs>
                      <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#C8A65A" />
                        <stop offset="100%" stopColor="#D4893A" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="absolute text-2xl font-light tracking-tighter text-white">
                    {sw.percentage}%
                  </span>
                </div>

                <h3 className="text-sm font-light tracking-wider text-white/80">
                  {sw.name}
                </h3>
                <div className="mt-3 space-y-1">
                  <p className="text-xs font-light tracking-wider text-[#C8A65A]">
                    {sw.level}
                  </p>
                  <p className="text-xs font-light tracking-wider text-white/25">
                    {sw.years}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
