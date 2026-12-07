import React, { Component, Suspense, lazy } from 'react';
import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import {
  EditorialReveal,
  MagneticWrap,
  SpotlightSurface,
} from '../components/MotionPrimitives';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useWebGLSupport } from '../hooks/useWebGLSupport';

const OrbScene = lazy(() => import('../three/OrbScene'));

class OrbBgErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticOrbBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="w-full h-full flex items-center justify-center opacity-35"
    >
      <div className="w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full static-orb-sphere border border-white/10" />
    </div>
  );
}

export default function Contact() {
  const { contact } = profile;
  const webglSupported = useWebGLSupport();
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative py-28 md:py-36 bg-[#101114] overflow-hidden"
    >
      {/* Interactive 3D Orb integrated solely as atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-55"
      >
        <div className="w-full max-w-[780px] h-full min-h-[460px]">
          {webglSupported ? (
            <OrbBgErrorBoundary fallback={<StaticOrbBackdrop />}>
              <Suspense fallback={<StaticOrbBackdrop />}>
                <OrbScene reducedMotion={reducedMotion} />
              </Suspense>
            </OrbBgErrorBoundary>
          ) : (
            <StaticOrbBackdrop />
          )}
        </div>
      </div>

      {/* Radial vignette & editorial scrim to keep foreground content sharp and legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,17,20,0.42)_0%,rgba(16,17,20,0.86)_58%,#101114_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-editorial px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <EditorialReveal className="lg:col-span-6">
            <SectionHeading
              index="06"
              eyebrow="Get In Touch"
              title={contact.heading}
              subtitle={contact.description}
            />

            <div className="mt-10">
              <MagneticWrap>
                <a
                  href={contact.cvUrl}
                  download={contact.cvFilename}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#E8E6E1] text-[#101114] text-xs font-mono uppercase tracking-[0.16em] font-medium hover:bg-[#D6A66B] transition-colors duration-200"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </MagneticWrap>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.12} className="lg:col-span-6">
            <SpotlightSurface className="border border-white/15 bg-[#18191E]/90 backdrop-blur-md divide-y divide-white/10">
              {/* GitHub */}
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 group flex items-center justify-between p-6 sm:p-7 hover:bg-[#202126]/85 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 flex items-center justify-center border border-white/10 bg-[#101114] text-[#D6A66B] transition-colors group-hover:border-[#D6A66B]/50">
                    <Github className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5]">
                      GitHub
                    </p>
                    <p className="mt-1 text-base text-[#E8E6E1] group-hover:text-[#D6A66B] transition-colors">
                      {contact.githubDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#A5A5A5] group-hover:text-[#D6A66B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  aria-hidden="true"
                />
              </a>

              {/* Email (configurable) */}
              {contact.email ? (
                <a
                  href={`mailto:${contact.email}`}
                  className="relative z-10 group flex items-center justify-between p-6 sm:p-7 hover:bg-[#202126]/85 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 flex items-center justify-center border border-white/10 bg-[#101114] text-[#D6A66B] transition-colors group-hover:border-[#D6A66B]/50">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5]">
                        Email
                      </p>
                      <p className="mt-1 text-base text-[#E8E6E1] group-hover:text-[#D6A66B] transition-colors">
                        {contact.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#A5A5A5] group-hover:text-[#D6A66B] transition-colors"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className="relative z-10 flex items-center justify-between p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 flex items-center justify-center border border-white/10 bg-[#101114] text-[#A5A5A5]">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5]">
                        Email
                      </p>
                      <p className="mt-1 text-sm text-[#A5A5A5]">
                        Configurable in <code className="font-mono text-xs text-[#E8E6E1]">src/data/profile.js</code>
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5]/70">
                    Placeholder
                  </span>
                </div>
              )}

              {/* LinkedIn (configurable) */}
              {contact.linkedinUrl ? (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 group flex items-center justify-between p-6 sm:p-7 hover:bg-[#202126]/85 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 flex items-center justify-center border border-white/10 bg-[#101114] text-[#D6A66B] transition-colors group-hover:border-[#D6A66B]/50">
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5]">
                        LinkedIn
                      </p>
                      <p className="mt-1 text-base text-[#E8E6E1] group-hover:text-[#D6A66B] transition-colors">
                        Connect on LinkedIn
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#A5A5A5] group-hover:text-[#D6A66B] transition-colors"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className="relative z-10 flex items-center justify-between p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 flex items-center justify-center border border-white/10 bg-[#101114] text-[#A5A5A5]">
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5]">
                        LinkedIn
                      </p>
                      <p className="mt-1 text-sm text-[#A5A5A5]">
                        Configurable in <code className="font-mono text-xs text-[#E8E6E1]">src/data/profile.js</code>
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-editorial text-[#A5A5A5]/70">
                    Placeholder
                  </span>
                </div>
              )}
            </SpotlightSurface>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
