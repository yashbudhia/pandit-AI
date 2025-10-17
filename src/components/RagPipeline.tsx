'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const pipelineSteps = [
  {
    title: 'Sacred Knowledge Ingestion',
    description:
      'Digitize Vedas, Upanishads, and trusted scriptures while preserving pronunciation and context.',
    icon: '📜',
  },
  {
    title: 'Vector Embeddings',
    description:
      'High fidelity vector embeddings crafted for mantra semantics, phonetics, and ritual significance.',
    icon: '🧿',
  },
  {
    title: 'Retrieval-Augmented Generation',
    description:
      'Context-aware responses blending retrieved verses with real-time reasoning in your language.',
    icon: '⚡',
  },
  {
    title: 'Persona Aligned Guidance',
    description:
      'Guru personas fine-tune the tone, depth, and rituals for every seeker’s unique path.',
    icon: '🕊️',
  },
];

export default function RagPipeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });

  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.8], [0.2, 0.6]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [0.8, 1.1]);

  return (
    <section className="relative py-24">
      <motion.div
        style={{ opacity: backgroundOpacity, scale: backgroundScale }}
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle,_rgba(255,153,51,0.25)_0%,_transparent_65%)]"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={containerRef}>
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-gradient"
          >
            RAG Mantra Engine
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-400 max-w-3xl mx-auto"
          >
            Building a living, breathing knowledge base of mantras and spiritual interactions.
          </motion.p>
        </div>

        <div className="relative">
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          <div className="space-y-16">
            {pipelineSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-12 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <motion.div
                  className="w-full md:w-1/2 section-gradient rounded-3xl p-8 backdrop-blur-xl"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-3xl">{step.icon}</span>
                    <p className="text-sm uppercase tracking-widest text-gray-400">
                      Step {index + 1}
                    </p>
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
                <motion.div
                  className="hidden md:block md:w-1/2"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="h-full w-full flex items-center justify-center">
                    <div className="relative w-56 h-56 rounded-full border border-white/10 flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
                        className="absolute inset-3 rounded-full border-dashed border-2 border-white/20"
                      />
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ repeat: Infinity, duration: 14, ease: 'linear' }}
                        className="absolute inset-8 rounded-full border border-white/10"
                      />
                      <motion.span
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className="text-gradient text-xl font-semibold text-center max-w-[10rem]"
                      >
                        {t.hero.subtitle}
                      </motion.span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
