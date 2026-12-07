import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { navigationItems, profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTION_IDS = navigationItems.map((item) => item.id);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#101114]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-[#101114]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-editorial px-6 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between"
      >
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#E8E6E1] hover:text-[#D6A66B] transition-colors"
          aria-label="Umar Shahab — Back to top"
        >
          {profile.logoText.replace('.', '')}
          <span className="text-[#D6A66B]">.</span>
        </a>

        {/* Desktop navigation with spring sliding active indicator */}
        <ul className="hidden lg:flex items-center gap-7 xl:gap-9">
          {navigationItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 text-xs font-mono uppercase tracking-[0.16em] transition-colors duration-200 ${
                    isActive ? 'text-[#E8E6E1]' : 'text-[#A5A5A5] hover:text-[#E8E6E1]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#D6A66B]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-white/10 text-[#E8E6E1] hover:border-[#D6A66B]/60 hover:text-[#D6A66B] transition-colors"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Animated mobile menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="lg:hidden overflow-hidden bg-[#101114] border-b border-white/10 px-6"
          >
            <ul className="flex flex-col divide-y divide-white/10 py-4">
              {navigationItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={handleLinkClick}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex items-center justify-between py-3.5 text-sm font-mono uppercase tracking-editorial transition-colors ${
                        isActive ? 'text-[#D6A66B]' : 'text-[#E8E6E1] hover:text-[#D6A66B]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D6A66B]" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
