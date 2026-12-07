import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EDITORIAL_EASE } from './MotionPrimitives';

export default function TechnologyGrid({ categories }) {
  return (
    <div className="space-y-12">
      <AnimatePresence mode="popLayout">
        {categories.map((category) => (
          <motion.div
            key={category.id}
            layout
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="border-t border-white/10 pt-8"
          >
            <div className="flex items-baseline justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-editorial text-[#D6A66B]">
                  {category.code}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#E8E6E1]">
                  {category.title}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#A5A5A5]">
                {String(category.items.length).padStart(2, '0')}
              </span>
            </div>

            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
              {category.items.map((tech, idx) => (
                <motion.li
                  key={tech.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -3 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.03, 0.18),
                    ease: EDITORIAL_EASE,
                  }}
                  className="group flex flex-col items-start justify-between p-4 bg-[#18191E] border border-white/10 transition-colors duration-200 hover:bg-[#202126] hover:border-[#D6A66B]/50"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-[#101114] border border-white/10 mb-4 transition-all duration-300 group-hover:border-[#D6A66B]/50 group-hover:scale-105">
                    <svg
                      role="img"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="w-5 h-5 fill-[#E8E6E1]/85 transition-colors duration-200 group-hover:fill-[#D6A66B]"
                    >
                      <path d={tech.path} />
                    </svg>
                  </div>

                  <span className="text-sm text-[#E8E6E1] font-normal tracking-tight leading-snug">
                    {tech.name}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
