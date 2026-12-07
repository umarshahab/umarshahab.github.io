import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, Download, Github, User } from 'lucide-react';
import { EDITORIAL_EASE, MagneticWrap, MaskedText } from '../components/MotionPrimitives';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';

function EditorialPortraitFrame({ reducedMotion }) {
  const frameRef = useRef(null);
  const [imageError, setImageError] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (event) => {
    if (reducedMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const showPhoto = Boolean(profile.photoUrl) && !imageError;

  return (
    <motion.div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease: EDITORIAL_EASE }}
      style={reducedMotion ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      className="group relative mx-auto w-full max-w-[390px] aspect-[4/5]"
    >
      {/* Offset architectural gold border */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 border border-white/10 transition-colors duration-500 group-hover:border-[#D6A66B]/40 pointer-events-none"
      />

      {/* Animated corner accents */}
      <span
        aria-hidden="true"
        className="absolute -top-3 -left-3 w-4 h-4 border-t border-l border-[#D6A66B] transition-all duration-300 group-hover:w-6 group-hover:h-6 pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-3 -right-3 w-4 h-4 border-b border-r border-[#D6A66B] transition-all duration-300 group-hover:w-6 group-hover:h-6 pointer-events-none"
      />

      {/* Portrait inner container */}
      <div className="relative w-full h-full overflow-hidden bg-[#18191E] border border-white/15">
        {showPhoto ? (
          <img
            src={profile.photoUrl}
            alt={profile.photoAlt}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center grayscale-[18%] contrast-[1.04] transition-all duration-700 ease-editorial group-hover:grayscale-0 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative w-full h-full flex flex-col items-center justify-between p-8 bg-gradient-to-b from-[#1B1C22] via-[#15161B] to-[#101114]">
            <div className="w-full flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-editorial text-[#D6A66B]">
                Portrait
              </span>
              <span className="font-mono text-[10px] uppercase tracking-editorial text-[#A5A5A5]">
                4 : 5
              </span>
            </div>

            <div className="flex flex-col items-center text-center my-auto">
              <div className="w-20 h-20 rounded-full border border-[#D6A66B]/35 bg-[#101114] flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-105">
                <User className="w-8 h-8 text-[#D6A66B]/80 stroke-[1.3]" aria-hidden="true" />
              </div>
              <p className="font-serif text-2xl text-[#E8E6E1] tracking-tight">
                {profile.name}
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5]">
                Photo Slot Reserved
              </p>
              <p className="mt-3 text-xs text-[#A5A5A5]/80 max-w-[230px] leading-relaxed">
                Add your portrait at{' '}
                <code className="font-mono text-[#E8E6E1]/90">public/images/umar-photo.jpg</code>
              </p>
            </div>

            <div className="w-full pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-editorial text-[#A5A5A5]">
                Politeknik Caltex Riau
              </span>
              <span className="font-mono text-[10px] text-[#D6A66B]">ID</span>
            </div>
          </div>
        )}

        {/* Subtle editorial gradient vignette at bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#101114]/80 to-transparent"
        />

        {/* Caption bar */}
        <div className="absolute inset-x-0 bottom-0 px-5 py-4 flex items-center justify-between pointer-events-none">
          <span className="font-mono text-[10px] uppercase tracking-editorial text-[#E8E6E1]/85">
            {profile.name}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-editorial text-[#D6A66B]">
            Indonesia
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 md:pt-28 md:pb-24 border-b border-white/10 bg-[#101114] overflow-hidden"
    >
      {/* Subtle architectural grid lines in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E8E6E1 1px, transparent 1px), linear-gradient(to bottom, #E8E6E1 1px, transparent 1px)',
          backgroundSize: '96px 96px',
        }}
      />

      <div className="relative mx-auto w-full max-w-editorial px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <motion.span
                initial={reducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.1, ease: EDITORIAL_EASE }}
                className="h-px w-8 bg-[#D6A66B] origin-left"
                aria-hidden="true"
              />
              <span className="font-mono text-xs sm:text-sm uppercase tracking-widest2 text-[#E8E6E1]">
                {profile.name.toUpperCase()}.
              </span>
              <span className="inline-flex items-center gap-2 px-2.5 py-1 border border-white/10 bg-[#18191E] font-mono text-[10px] uppercase tracking-editorial text-[#A5A5A5]">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D6A66B] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#D6A66B]" />
                </span>
                <span>Open to Collaborate</span>
              </span>
            </motion.div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-[4.15rem] font-medium tracking-tight text-[#E8E6E1] leading-[1.08] max-w-2xl">
              <MaskedText delay={0.08}>Building Digital Solutions</MaskedText>
              <MaskedText delay={0.18}>
                Through <span className="italic text-[#D6A66B]">Code, Data</span> &amp;
              </MaskedText>
              <MaskedText delay={0.28}>Intelligence.</MaskedText>
            </h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: EDITORIAL_EASE }}
              className="mt-6 text-base sm:text-lg md:text-xl text-[#A5A5A5] font-light leading-relaxed max-w-xl"
            >
              {profile.supportingDescription}
            </motion.p>

            {/* Primary CTA row with magnetic micro-interaction */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.46, ease: EDITORIAL_EASE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticWrap>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#E8E6E1] text-[#101114] text-xs font-mono uppercase tracking-[0.16em] font-medium hover:bg-[#D6A66B] transition-colors duration-200"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </MagneticWrap>

              <MagneticWrap strength={0.16}>
                <a
                  href={profile.contact.cvUrl}
                  download={profile.contact.cvFilename}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/15 bg-[#18191E] text-[#E8E6E1] text-xs font-mono uppercase tracking-[0.16em] hover:border-[#D6A66B] hover:text-[#D6A66B] transition-colors duration-200"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </MagneticWrap>

              <a
                href={profile.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 text-xs font-mono uppercase tracking-[0.16em] text-[#A5A5A5] hover:text-[#E8E6E1] transition-colors duration-200"
              >
                <Github className="w-4 h-4 text-[#D6A66B]" aria-hidden="true" />
                <span>{profile.contact.githubUsername}</span>
              </a>
            </motion.div>

            {/* Current professional focus metadata strip */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.56, ease: EDITORIAL_EASE }}
              className="mt-12 pt-6 border-t border-white/10 w-full max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5]">
                  Current Focus
                </p>
                <p className="mt-1.5 text-sm text-[#E8E6E1] font-normal">
                  {profile.currentFocus}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5]">
                  Academic Base
                </p>
                <p className="mt-1.5 text-sm text-[#E8E6E1] font-normal">
                  Politeknik Caltex Riau — Indonesia
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right column: Editorial Portrait Frame for Umar Shahab's photo */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <EditorialPortraitFrame reducedMotion={reducedMotion} />
          </div>
        </div>
      </div>
    </section>
  );
}
