import React from 'react';

const TOP_TRACK_ITEMS = [
  'Backend Engineering',
  'Full-Stack Web Development',
  'Artificial Intelligence',
  'Machine Learning',
  'Deep Learning',
  'Natural Language Processing',
  'Data Analytics',
  '3D Multimedia',
];

const BOTTOM_TRACK_ITEMS = [
  'Python',
  'Django REST Framework',
  'Laravel',
  'React',
  'Vite',
  'PostgreSQL',
  'Supabase',
  'Scikit-learn',
  'TensorFlow',
  'PyTorch',
  'Blender',
  'Three.js',
];

function MarqueeTrack({ items, variant = 'serif' }) {
  // Duplicate items twice for seamless -50% loop
  const repeated = [...items, ...items];

  return (
    <div className="flex items-center shrink-0">
      {repeated.map((item, idx) => (
        <span key={`${item}-${idx}`} className="inline-flex items-center">
          <span
            className={
              variant === 'serif'
                ? 'font-serif text-xl sm:text-2xl md:text-[1.65rem] tracking-tight text-[#E8E6E1]/90 px-5 sm:px-7 whitespace-nowrap'
                : 'font-mono text-xs sm:text-[13px] uppercase tracking-[0.2em] text-[#A5A5A5] px-5 sm:px-7 whitespace-nowrap'
            }
          >
            {item}
          </span>
          <span
            aria-hidden="true"
            className={
              variant === 'serif'
                ? 'w-1.5 h-1.5 rotate-45 bg-[#D6A66B]/80 shrink-0'
                : 'text-[#D6A66B]/60 font-mono text-xs shrink-0'
            }
          >
            {variant === 'serif' ? '' : '//'}
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * Dual-direction editorial running text band highlighting core disciplines and modern stack.
 */
export default function MarqueeBand() {
  return (
    <div
      aria-label="Core disciplines and technology ticker"
      className="marquee-wrapper relative bg-[#141519] border-b border-white/10 py-6 sm:py-7 overflow-hidden select-none"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#141519] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#141519] to-transparent"
      />

      <div className="space-y-3">
        <div className="overflow-hidden">
          <div className="animate-marquee-left">
            <MarqueeTrack items={TOP_TRACK_ITEMS} variant="serif" />
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="animate-marquee-right">
            <MarqueeTrack items={BOTTOM_TRACK_ITEMS} variant="mono" />
          </div>
        </div>
      </div>
    </div>
  );
}
