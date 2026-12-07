import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { EDITORIAL_EASE, SpotlightSurface } from './MotionPrimitives';

export default function ProjectCard({ project, onOpenDetail }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
      className="group flex flex-col bg-[#202126] border border-white/10 transition-colors duration-300 hover:border-[#D6A66B]/50"
    >
      <SpotlightSurface className="flex-1 flex flex-col">
        {/* Thumbnail */}
        <button
          type="button"
          onClick={() => onOpenDetail(project)}
          className="relative z-10 block w-full aspect-[16/10] overflow-hidden bg-[#18191E] border-b border-white/10 text-left focus-visible:outline-none"
          aria-label={`View details for ${project.title}`}
        >
          <img
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.045]"
          />
          <div className="absolute top-4 left-4 px-2.5 py-1 bg-[#101114]/90 border border-white/10 font-mono text-[11px] tracking-editorial text-[#D6A66B]">
            PROJECT {project.number}
          </div>
          <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-[#101114]/90 border border-[#D6A66B]/40 font-mono text-[10px] uppercase tracking-editorial text-[#E8E6E1] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            Open Case Study
          </div>
        </button>

        {/* Body */}
        <div className="relative z-10 p-7 sm:p-8 flex-1 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5]">
              {project.category}
            </p>

            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#E8E6E1] tracking-tight">
              <button
                type="button"
                onClick={() => onOpenDetail(project)}
                className="text-left hover:text-[#D6A66B] transition-colors"
              >
                {project.title}
              </button>
            </h3>

            <p className="mt-3 text-sm sm:text-base text-[#A5A5A5] font-light leading-relaxed">
              {project.shortDescription}
            </p>

            {/* Optional evaluation metrics summary (e.g. ReviewGuard) */}
            {project.metrics && (
              <div className="mt-5 grid grid-cols-2 gap-3 p-3.5 bg-[#18191E] border border-white/10">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-[10px] uppercase tracking-editorial text-[#A5A5A5]">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 font-mono text-sm text-[#D6A66B] font-medium">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Technology tags */}
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="px-2.5 py-1 bg-[#18191E] border border-white/10 font-mono text-[11px] text-[#E8E6E1]/90"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Footer actions */}
          <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onOpenDetail(project)}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#E8E6E1] hover:text-[#D6A66B] transition-colors"
            >
              <span>Inspect Project</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-[#D6A66B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <div className="flex items-center gap-4">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5] hover:text-[#E8E6E1] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Code</span>
                </a>
              ) : (
                <span className="font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5]/60">
                  Repo Pending
                </span>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-editorial text-[#D6A66B] hover:text-[#E8E6E1] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Live</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </SpotlightSurface>
    </motion.article>
  );
}
