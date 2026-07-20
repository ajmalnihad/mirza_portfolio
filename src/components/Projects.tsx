import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiPlay, FiArrowUpRight } from 'react-icons/fi';

const projects = [
  {
    id: 'newspaper-doc',
    title: 'Newspaper Business Documentary',
    category: 'Documentary / Promo',
    description:
      'A visual concept exploring the behind-the-scenes world of newspapers. Cinematic shots, B-roll, pacing, sound design, and storytelling combined to create a compelling promotional video.',
    image: '/images/project-documentary.jpg',
    tags: ['Cinematography', 'Sound Design', 'B-Roll', 'Storytelling'],
    featured: true,
  },
  {
    id: 'project-2',
    title: 'Brand Story — Coming Soon',
    category: 'Commercial / Brand Film',
    description:
      'An upcoming brand narrative project exploring visual identity through motion. Focused on clean transitions, color theory, and emotional pacing.',
    image: '/images/editing-timeline.jpg',
    tags: ['Color Grading', 'Motion Graphics', 'Brand Story'],
    featured: false,
  },
  {
    id: 'project-3',
    title: 'Social Media Campaign — Coming Soon',
    category: 'Short-Form Content',
    description:
      'A series of short-form videos designed for social media platforms. Optimized for engagement with quick cuts, dynamic text, and trending audio integration.',
    image: '/images/color-grading.jpg',
    tags: ['Short-Form', 'Social Media', 'CapCut'],
    featured: false,
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgMove = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <section id="projects" ref={sectionRef} className="relative overflow-hidden py-32 lg:py-48">
      {/* Moving background */}
      <motion.div
        className="absolute inset-0 opacity-[0.015]"
        style={{ y: bgMove }}
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(200,166,90,0.5) 60px, rgba(200,166,90,0.5) 61px)',
          }}
        />
      </motion.div>

      <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-[#C8A65A]/2 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-8">
        {/* Header */}
        <div className="mb-20">
          <p className="mb-4 text-xs font-light tracking-[0.3em] text-[#C8A65A]">
            SELECTED WORK
          </p>
          <h2 className="text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl balance">
            Featured{' '}
            <span className="gradient-text">Projects</span>
          </h2>
        </div>

        {/* Projects List */}
        <div className="space-y-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className="group relative cursor-pointer"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="relative overflow-hidden rounded-3xl bg-[#121212] transition-colors duration-700 group-hover:bg-[#161616]">
                <div className="grid items-center lg:grid-cols-[1fr_1.2fr]">
                  {/* Image side */}
                  <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[360px]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#080808]/90 lg:via-[#080808]/40 lg:to-transparent" />

                    {/* Play button overlay */}
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <div className="play-btn">
                        <FiPlay className="ml-1 h-6 w-6 text-black" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Content side */}
                  <div className="relative z-10 flex flex-col justify-center p-8 lg:p-14">
                    {/* Category */}
                    <motion.span
                      className="mb-4 inline-block text-xs font-light tracking-[0.3em] text-[#C8A65A]"
                      animate={{
                        x: hoveredProject === project.id ? 4 : 0,
                      }}
                      transition={{ duration: 0.4 }}
                    >
                      {project.category}
                    </motion.span>

                    {/* Title */}
                    <h3 className="mb-4 text-2xl font-light tracking-tight text-white sm:text-3xl balance">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="mb-6 text-sm leading-relaxed text-white/35 sm:text-base balance">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="mb-8 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/5 bg-white/[0.02] px-3 py-1.5 text-[10px] font-light tracking-wider text-white/40"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <motion.div
                      className="inline-flex items-center gap-2 text-sm font-light tracking-wider text-white/50 transition-colors duration-300 group-hover:text-[#C8A65A]"
                      animate={{
                        x: hoveredProject === project.id ? 6 : 0,
                      }}
                      transition={{ duration: 0.4 }}
                    >
                      VIEW CASE STUDY
                      <FiArrowUpRight className="h-4 w-4" />
                    </motion.div>
                  </div>
                </div>

                {/* Hover highlight border */}
                <motion.div
                  className="absolute inset-0 rounded-3xl border border-transparent"
                  animate={{
                    borderColor:
                      hoveredProject === project.id
                        ? 'rgba(200,166,90,0.15)'
                        : 'rgba(255,255,255,0.03)',
                  }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Future Projects Teaser */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="text-sm font-light tracking-wider text-white/25">
            More projects coming soon —{' '}
            <span className="text-[#C8A65A]/60">Currently available for collaboration</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
