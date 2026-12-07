import React from 'react';
import {
  EditorialReveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-[#18191E] border-b border-white/10"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Editorial heading + metadata card */}
          <EditorialReveal className="lg:col-span-5">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title={profile.about.heading}
            />

            <dl className="mt-10 border-t border-white/10 divide-y divide-white/10">
              {profile.about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                >
                  <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-editorial text-[#A5A5A5]">
                    {fact.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm sm:text-base text-[#E8E6E1] font-normal">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </EditorialReveal>

          {/* Right column: Staggered narrative prose */}
          <StaggerContainer
            stagger={0.1}
            delayChildren={0.1}
            className="lg:col-span-7 lg:pt-14 space-y-6 text-base sm:text-lg text-[#E8E6E1]/90 font-light leading-[1.8]"
          >
            {profile.about.paragraphs.map((paragraph, idx) => (
              <StaggerItem key={idx}>
                <p
                  className={
                    idx === 0
                      ? 'text-lg sm:text-xl text-[#E8E6E1] font-normal leading-relaxed'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
