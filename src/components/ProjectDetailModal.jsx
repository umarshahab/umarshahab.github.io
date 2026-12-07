import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives';

export default function ProjectDetailModal({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#18191E] border border-white/15 text-[#E8E6E1]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-8 py-4 bg-[#18191E]/95 backdrop-blur-sm border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-editorial text-[#D6A66B]">
                  PROJECT {project.number}
                </span>
                <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-editorial text-[#A5A5A5] truncate max-w-[220px] sm:max-w-none">
                  {project.category}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center w-9 h-9 border border-white/15 text-[#E8E6E1] hover:border-[#D6A66B] hover:text-[#D6A66B] transition-colors"
                aria-label="Close project details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Visual header */}
            <div className="border-b border-white/10 bg-[#101114]">
              <img
                src={project.thumbnail}
                alt={project.thumbnailAlt}
                className="w-full max-h-[340px] object-cover"
              />
            </div>

            {/* Content body */}
            <div className="p-6 sm:p-10 space-y-8">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-serif text-3xl sm:text-4xl font-medium text-[#E8E6E1] tracking-tight"
                >
                  {project.title}
                </h3>
                <p className="mt-4 text-base sm:text-lg text-[#A5A5A5] font-light leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>

              {/* Model Evaluation Metrics if present */}
              {project.metrics && (
                <div className="border border-white/10 bg-[#101114] p-5">
                  <p className="font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5] mb-4">
                    Model Evaluation
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="border-l border-[#D6A66B] pl-4">
                        <p className="font-mono text-xs text-[#A5A5A5]">{metric.label}</p>
                        <p className="mt-1 font-serif text-2xl text-[#E8E6E1]">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Architectural & Engineering Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2 border-t border-white/10">
                <div className="md:col-span-7">
                  <p className="font-mono text-xs uppercase tracking-editorial text-[#D6A66B] mb-4">
                    Engineering &amp; Focus Highlights
                  </p>
                  <ul className="space-y-3">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#E8E6E1]/90 font-light leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 bg-[#D6A66B] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5">
                  <p className="font-mono text-xs uppercase tracking-editorial text-[#D6A66B] mb-4">
                    Key Features
                  </p>
                  <ul className="space-y-2 border border-white/10 bg-[#101114] p-4">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="font-mono text-xs text-[#E8E6E1]/85 py-1 border-b border-white/5 last:border-b-0"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies */}
              <div className="pt-2 border-t border-white/10">
                <p className="font-mono text-xs uppercase tracking-editorial text-[#A5A5A5] mb-3">
                  Technologies Used
                </p>
                <ul className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="px-3 py-1.5 bg-[#101114] border border-white/10 font-mono text-xs text-[#E8E6E1]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Configurable external links */}
              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#E8E6E1] text-[#101114] font-mono text-xs uppercase tracking-[0.16em] hover:bg-[#D6A66B] transition-colors"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>GitHub Repository</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/10 bg-[#101114] font-mono text-xs text-[#A5A5A5]">
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Repository URL configurable in src/data/projects.js</span>
                    </span>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 border border-[#D6A66B] text-[#D6A66B] font-mono text-xs uppercase tracking-[0.16em] hover:bg-[#D6A66B] hover:text-[#101114] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/10 bg-[#101114] font-mono text-xs text-[#A5A5A5]">
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Live demo URL not yet attached</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
