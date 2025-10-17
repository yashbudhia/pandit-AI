'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-24">
      <div className="absolute inset-0 -z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.6, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,153,51,0.3),_transparent_70%)]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.4, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(19,136,8,0.25),_transparent_70%)]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left lg:flex lg:items-center lg:justify-between"
        >
          <div className="max-w-2xl mx-auto lg:mx-0 space-y-6">
            <motion.span
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-sm"
            >
              ✨ {t.hero.subtitle}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight"
            >
              <span className="text-gradient block">{t.hero.title}</span>
              <span className="mt-2 block text-gray-200">
                {t.features.rag.description}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-lg text-gray-300 leading-relaxed"
            >
              {t.about.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap items-center gap-4 justify-center lg:justify-start"
            >
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-saffron via-orange-500 to-green font-semibold shadow-lg shadow-orange-500/30 transition-transform hover:scale-105"
              >
                {t.hero.cta}
              </a>

              <span className="text-sm text-gray-400 max-w-sm">
                {t.features.multilingual.description}
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="relative mt-16 lg:mt-0"
          >
            <div className="relative w-full max-w-sm mx-auto lg:max-w-md">
              <motion.div
                animate={{ rotate: [0, 2, -2, 0], y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                className="section-gradient rounded-[36px] p-6 backdrop-blur-xl shadow-[0_25px_70px_rgba(255,153,51,0.2)]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span>🕉️ Cosmic Sync</span>
                    <span>Live</span>
                  </div>
                  <div className="bg-black/60 rounded-3xl p-4 border border-white/5">
                    <p className="text-sm text-gray-300">
                      &ldquo;Om Namah Shivaya&rdquo; – {t.features.mantras.description}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-gray-400">
                      <div>
                        <p className="text-white font-semibold">Prana Resonance</p>
                        <p>92%</p>
                      </div>
                      <div>
                        <p className="text-white font-semibold">Chakra Alignment</p>
                        <p>Root • Sacral • Crown</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span>🔮 Persona</span>
                    <span>Guru Saraswati</span>
                  </div>
                </div>
              </motion.div>
              <motion.div
                className="absolute -inset-4 -z-10 bg-gradient-to-r from-saffron/40 via-purple-500/30 to-green/40 rounded-[40px] blur-3xl opacity-70"
                animate={{ opacity: [0.4, 0.7, 0.4] }}
                transition={{ repeat: Infinity, duration: 5 }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
