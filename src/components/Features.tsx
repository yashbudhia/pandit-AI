'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

export default function Features() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  const features = [
    {
      icon: '🧠',
      title: t.features.rag.title,
      description: t.features.rag.description,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: '🕉️',
      title: t.features.mantras.title,
      description: t.features.mantras.description,
      gradient: 'from-saffron to-orange-500',
    },
    {
      icon: '🧘‍♂️',
      title: t.features.personas.title,
      description: t.features.personas.description,
      gradient: 'from-blue-500 to-teal-500',
    },
    {
      icon: '🌐',
      title: t.features.multilingual.title,
      description: t.features.multilingual.description,
      gradient: 'from-green to-emerald-500',
    },
  ];

  return (
    <section id="features" ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-30">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-saffron/30 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 50, ease: 'linear' }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-green/30 to-transparent rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gradient mb-4">
            {t.features.title}
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Dive deep into an AI-powered spiritual ecosystem
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 50, scale: 0.95 }
              }
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="group section-gradient rounded-2xl p-6 backdrop-blur-xl transition-all hover:shadow-[0_20px_60px_rgba(255,153,51,0.25)] cursor-pointer"
            >
              <motion.div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4 shadow-lg`}
                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-3xl">{feature.icon}</span>
              </motion.div>

              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-gradient transition-all">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              <motion.div
                className="mt-4 w-0 h-0.5 bg-gradient-to-r from-saffron to-green transition-all group-hover:w-full"
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
