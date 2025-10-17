'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';

export default function CallToAction() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-gradient rounded-3xl p-10 text-center backdrop-blur-xl"
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gradient mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t.hero.cta}
          </motion.h2>
          <motion.p
            className="text-gray-300 mb-8 text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {t.about.description}
          </motion.p>
          <motion.a
            href="mailto:hello@pandi.ai"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-gradient-to-r from-saffron via-orange-500 to-green text-white font-semibold text-lg shadow-lg shadow-orange-500/40 hover:scale-105 transition-transform"
            whileHover={{ scale: 1.07 }}
          >
            hello@pandi.ai
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
