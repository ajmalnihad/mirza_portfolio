import { useRef } from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'Understanding your story, audience, and vision. Every great edit begins with deep listening and creative exploration.',
    detail: 'Brief → Research → Mood Board',
  },
  {
    number: '02',
    title: 'Pre-Production',
    description:
      'Organizing footage, selecting the best takes, and crafting the narrative structure that will guide the entire edit.',
    detail: 'Footage Review → Story Outline → Shot Selection',
  },
  {
    number: '03',
    title: 'Edit & Assembly',
    description:
      'Where the magic happens. Rough cuts, fine cuts, pacing refinement, and building the emotional arc of the story.',
    detail: 'Rough Cut → Fine Cut → Pacing → Narrative Flow',
  },
  {
    number: '04',
    title: 'Sound Design',
    description:
      'Layering audio, sound effects, ambient textures, and music to create depth and emotional impact.',
    detail: 'Audio Mix → SFX → Ambience → Music Sync',
  },
  {
    number: '05',
    title: 'Color & Polish',
    description:
      'Color correction and grading to set the mood. Final polish on transitions, effects, and overall visual coherence.',
    detail: 'Color Grade → Effects → Transitions → Final Review',
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden py-32 lg:py-48"
    >
      {/* Background ambiance */}
      <div className="absolute left-0 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-white/[0.03] to-transparent" />

      <div className="mx-auto max-w-[1600px] px-8">
        {/* Header */}
        <div className="mb-20">
          <p className="mb-4 text-xs font-light tracking-[0.3em] text-[#C8A65A]">
            CREATIVE PROCESS
          </p>
          <h2 className="text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl balance">
            From Vision to{' '}
            <span className="gradient-text">Screen</span>
          </h2>
          <p className="mt-4 max-w-lg text-sm font-light leading-relaxed text-white/30 balance">
            A proven approach that transforms raw footage into compelling
            cinematic narratives — step by step.
          </p>
        </div>

        {/* Timeline Process */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-[1px] bg-white/[0.04] lg:left-1/2 lg:-translate-x-px" />

          <div className="space-y-12 lg:space-y-20">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  className={`relative flex flex-col gap-4 lg:flex-row lg:gap-0 ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ delay: i * 0.1, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-0 lg:left-1/2 lg:-translate-x-1/2 z-10">
                    <div className="timeline-dot" />
                  </div>

                  {/* Content */}
                  <div
                    className={`ml-12 lg:ml-0 lg:w-1/2 ${
                      isLeft ? 'lg:pr-20 lg:text-right' : 'lg:pl-20 lg:text-left'
                    }`}
                  >
                    <span className="text-6xl font-light tracking-tighter text-white/[0.03] sm:text-7xl">
                      {step.number}
                    </span>
                    <h3 className="-mt-4 mb-3 text-2xl font-light tracking-tight text-white sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mb-3 text-sm leading-relaxed text-white/35 sm:text-base balance">
                      {step.description}
                    </p>
                    <p className="text-xs font-light tracking-wider text-white/15">
                      {step.detail}
                    </p>
                  </div>

                  {/* Empty space for the other half */}
                  <div className="hidden lg:block lg:w-1/2" />
                </motion.div>
              );
            })}
          </div>

          {/* Bottom timeline end */}
          <div className="absolute left-[19px] bottom-0 lg:left-1/2 lg:-translate-x-1/2">
            <div className="h-3 w-3 rounded-full border border-[#C8A65A]/30 bg-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
