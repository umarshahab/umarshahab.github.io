import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { EditorialReveal } from '../components/MotionPrimitives';
import SectionHeading from '../components/SectionHeading';
import TechnologyGrid from '../components/TechnologyGrid';
import { technologyCategories } from '../data/technologies';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Stack' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'databases', label: 'Databases' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'tools-multimedia', label: 'Tools & 3D' },
];

export default function TechStack() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories = useMemo(() => {
    if (activeFilter === 'all') return technologyCategories;
    return technologyCategories.filter((cat) => cat.id === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="tech-stack"
      className="py-24 md:py-32 bg-[#101114] border-b border-white/10"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <EditorialReveal>
            <SectionHeading
              index="04"
              eyebrow="Tools & Technologies"
              title="Technology Stack."
              subtitle="Languages, frameworks, databases, machine learning libraries, and creative tools used across academic work and personal builds."
            />
          </EditorialReveal>

          {/* Interactive animated filter tabs */}
          <div
            role="tablist"
            aria-label="Filter technology categories"
            className="flex flex-wrap gap-1.5 p-1.5 bg-[#18191E] border border-white/10 self-start lg:self-end"
          >
            {FILTER_OPTIONS.map((option) => {
              const selected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`relative px-3 py-1.5 font-mono text-[11px] uppercase tracking-editorial transition-colors ${
                    selected ? 'text-[#101114]' : 'text-[#A5A5A5] hover:text-[#E8E6E1]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="tech-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[#D6A66B]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12">
          <TechnologyGrid categories={visibleCategories} />
        </div>
      </div>
    </section>
  );
}
