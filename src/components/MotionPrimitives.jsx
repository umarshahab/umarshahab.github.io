import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Smooth editorial entrance for sections and blocks.
 */
export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 22,
  amount = 0.14,
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked upward typography reveal for hero & editorial headlines.
 */
export function MaskedText({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '105%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Staggered container & item primitives for grids and lists.
 */
export function StaggerContainer({
  children,
  className = '',
  stagger = 0.07,
  delayChildren = 0.05,
  amount = 0.1,
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle magnetic cursor pull wrapper for primary action links & buttons.
 */
export function MagneticWrap({ children, className = '', strength = 0.22 }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (event) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Interactive spotlight surface that emits a restrained warm-gold radial glow at the pointer.
 */
export function SpotlightSurface({ children, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [coords, setCoords] = useState({ x: '50%', y: '50%', active: false });

  const handlePointerMove = (event) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setCoords({
      x: `${event.clientX - rect.left}px`,
      y: `${event.clientY - rect.top}px`,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      style={{
        '--mouse-x': coords.x,
        '--mouse-y': coords.y,
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {!reduced && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 editorial-frame-glow transition-opacity duration-300 ${
            coords.active ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
      {children}
    </div>
  );
}
