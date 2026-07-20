import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiMail, FiPhone, FiMapPin, FiLinkedin } from 'react-icons/fi';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder - replace with actual form handling
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative overflow-hidden py-32 lg:py-48">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#C8A65A]/4 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left - Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            >
              <p className="mb-4 text-xs font-light tracking-[0.3em] text-[#C8A65A]">
                GET IN TOUCH
              </p>
              <h2 className="text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl balance">
                Let's Create{' '}
                <span className="gradient-text">Together</span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-white/35 sm:text-base balance">
                Have a project in mind? Looking for an editor who understands your
                vision? I'd love to hear from you. Let's make something extraordinary.
              </p>
            </motion.div>

            {/* Contact Details */}
            <motion.div
              className="mt-12 space-y-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            >
              {[
                { icon: FiMail, label: 'Email', value: 'mirzasalam120@gmail.com', href: 'mailto:mirzasalam120@gmail.com' },
                { icon: FiPhone, label: 'Phone', value: '+91 9072002558', href: 'tel:+919072002558' },
                { icon: FiMapPin, label: 'Location', value: 'Kozhikode, Kerala, India', href: null },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 group">
                  <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full border border-white/5 bg-white/[0.02] transition-all duration-500 group-hover:border-[#C8A65A]/20 group-hover:bg-[#C8A65A]/5">
                    <item.icon className="h-4 w-4 text-white/30 transition-colors duration-500 group-hover:text-[#C8A65A]" />
                  </div>
                  <div>
                    <p className="text-xs font-light tracking-wider text-white/25">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm font-light tracking-wider text-white/60 transition-colors duration-300 hover:text-[#C8A65A]"
                        data-cursor-hover
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-light tracking-wider text-white/60">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Social */}
            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            >
              <p className="mb-4 text-xs font-light tracking-wider text-white/25">
                SOCIAL
              </p>
              <a
                href="https://www.linkedin.com/in/mirza-salam-1964aa250"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="inline-flex items-center gap-3 rounded-full border border-white/5 bg-white/[0.02] px-5 py-3 text-sm font-light tracking-wider text-white/50 transition-all duration-500 hover:border-[#C8A65A]/20 hover:bg-[#C8A65A]/5 hover:text-white"
              >
                <FiLinkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </motion.div>
          </div>

          {/* Right - Form */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="glass-light rounded-3xl p-8 lg:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-xs font-light tracking-wider text-white/30">
                    YOUR NAME
                  </label>
                  <div
                    className={`relative rounded-xl border transition-all duration-500 ${
                      focused === 'name'
                        ? 'border-[#C8A65A]/30 bg-white/[0.04]'
                        : 'border-white/5 bg-white/[0.01]'
                    }`}
                  >
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      placeholder="Your full name"
                      className="w-full bg-transparent px-5 py-4 text-sm font-light tracking-wider text-white placeholder:text-white/15 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-xs font-light tracking-wider text-white/30">
                    EMAIL ADDRESS
                  </label>
                  <div
                    className={`relative rounded-xl border transition-all duration-500 ${
                      focused === 'email'
                        ? 'border-[#C8A65A]/30 bg-white/[0.04]'
                        : 'border-white/5 bg-white/[0.01]'
                    }`}
                  >
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      placeholder="your@email.com"
                      className="w-full bg-transparent px-5 py-4 text-sm font-light tracking-wider text-white placeholder:text-white/15 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-xs font-light tracking-wider text-white/30">
                    PROJECT DETAILS
                  </label>
                  <div
                    className={`relative rounded-xl border transition-all duration-500 ${
                      focused === 'message'
                        ? 'border-[#C8A65A]/30 bg-white/[0.04]'
                        : 'border-white/5 bg-white/[0.01]'
                    }`}
                  >
                    <textarea
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      placeholder="Tell me about your project..."
                      rows={5}
                      className="w-full resize-none bg-transparent px-5 py-4 text-sm font-light tracking-wider text-white placeholder:text-white/15 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  data-cursor-hover
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#C8A65A] px-8 py-4 text-sm font-medium tracking-wider text-black transition-all duration-500 hover:bg-[#D4893A] hover:shadow-[0_0_40px_rgba(200,166,90,0.25)]"
                >
                  <FiSend className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  SEND MESSAGE
                </button>
              </form>
            </div>

            {/* Decorative corner element */}
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full border border-white/[0.03] bg-transparent pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
