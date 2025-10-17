'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const personas = [
  {
    name: 'Guru Saraswati',
    role: 'Knowledge & Learning',
    image: '🧘‍♀️',
    description: 'Specializes in Vedic teachings, mantra pronunciation, and scriptural wisdom.',
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    name: 'Pandit Vishnu',
    role: 'Rituals & Ceremonies',
    image: '🕉️',
    description: 'Guides you through pujas, homas, and personalized ritual recommendations.',
    gradient: 'from-blue-600 to-cyan-600',
  },
  {
    name: 'Swami Ananda',
    role: 'Meditation & Chakras',
    image: '💫',
    description: 'Aligns chakras, suggests breathing techniques, and fosters inner peace.',
    gradient: 'from-green to-emerald-600',
  },
  {
    name: 'Devi Shakti',
    role: 'Tantra & Energy',
    image: '🔥',
    description: 'Deep dive into tantric philosophy, kundalini awakening, and cosmic energies.',
    gradient: 'from-red-600 to-orange-600',
  },
];

export default function PersonaShowcase() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 relative" ref={containerRef}>
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ x: [-100, 100, -100], y: [-50, 50, -50] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          className="absolute top-20 left-20 w-80 h-80 bg-gradient-to-br from-saffron/20 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [100, -100, 100], y: [50, -50, 50] }}
          transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-green/20 to-transparent rounded-full blur-3xl"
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
            Meet Your Spiritual Guides
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Choose a persona that resonates with your spiritual path. Each guide is tailored to provide personalized insights.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {personas.map((persona, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80, rotateY: -20 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, rotateY: 0 }
                  : { opacity: 0, y: 80, rotateY: -20 }
              }
              transition={{ duration: 0.7, delay: index * 0.15 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative"
            >
              <motion.div
                whileHover={{ scale: 1.05, rotateY: 5 }}
                style={{ perspective: 1000 }}
                className="section-gradient rounded-3xl p-6 backdrop-blur-xl cursor-pointer overflow-hidden transition-all hover:shadow-[0_25px_70px_rgba(255,153,51,0.3)]"
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${persona.gradient} opacity-0 transition-opacity`}
                  animate={{ opacity: hoveredIndex === index ? 0.08 : 0 }}
                />
                <motion.div
                  className="text-6xl mb-4"
                  animate={{
                    scale: hoveredIndex === index ? [1, 1.2, 1] : 1,
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {persona.image}
                </motion.div>
                <h3 className="text-xl font-semibold text-white mb-1">
                  {persona.name}
                </h3>
                <p className={`text-sm font-medium mb-3 bg-gradient-to-r ${persona.gradient} bg-clip-text text-transparent`}>
                  {persona.role}
                </p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {persona.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
