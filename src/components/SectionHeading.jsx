import React from 'react';

export default function SectionHeading({ index, eyebrow, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignment} max-w-3xl`}>
      <div className="flex items-center gap-3 mb-4">
        {index && (
          <span className="font-mono text-xs tracking-editorial text-[#D6A66B]">
            {index}
          </span>
        )}
        {index && eyebrow && <span className="h-px w-6 bg-white/20" aria-hidden="true" />}
        {eyebrow && (
          <span className="font-mono text-xs uppercase tracking-editorial text-[#A5A5A5]">
            {eyebrow}
          </span>
        )}
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#E8E6E1] leading-[1.15]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#A5A5A5] leading-relaxed font-light max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
