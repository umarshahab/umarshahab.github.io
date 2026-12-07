import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  EDITORIAL_EASE,
  EditorialReveal,
} from '../components/MotionPrimitives';
import SectionHeading from '../components/SectionHeading';
import { journeyItems } from '../data/experience';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Journey() {
  const timelineRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="journey"
      className="py-24 md:py-32 bg-[#18191E] border-b border-white/10"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              index="05"
              eyebrow="Education & Growth"
              title="The Journey."
              subtitle="Academic grounding and technical milestones across software engineering, data systems, AI, and 3D multimedia."
            />
          </EditorialReveal>

          <div ref={timelineRef} className="lg:col-span-8 relative">
            {/* Static subtle track line */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-1.5 bottom-1.5 w-px bg-white/15"
            />

            {/* Scroll-drawn gold line */}
            {!reducedMotion && (
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY }}
                className="absolute left-0 top-1.5 bottom-1.5 w-px bg-[#D6A66B] origin-top"
              />
            )}

            <ol className="relative pl-8 sm:pl-10 space-y-12">
              {journeyItems.map((item, idx) => (
                <motion.li
                  key={item.index}
                  initial={reducedMotion ? false : { opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.04,
                    ease: EDITORIAL_EASE,
                  }}
                  className="relative group"
                >
                  {/* Animated milestone marker */}
                  <span
                    className="absolute -left-[37px] sm:-left-[45px] top-1.5 w-2.5 h-2.5 bg-[#101114] border border-[#D6A66B] transition-transform duration-300 group-hover:scale-125 group-hover:bg-[#D6A66B]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-mono text-xs tracking-editorial text-[#D6A66B]">
                      {item.index}
                    </span>
                    <span className="h-px w-4 bg-white/20" aria-hidden="true" />
                    <span className="font-mono text-xs uppercase tracking-editorial text-[#A5A5A5]">
                      {item.phase}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#E8E6E1] group-hover:text-[#D6A66B] transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#A5A5A5] font-light leading-relaxed max-w-2xl">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2.5 py-1 border border-white/10 bg-[#101114] text-[#A5A5A5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
