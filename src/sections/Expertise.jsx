import React from 'react';
import {
  EditorialReveal,
  SpotlightSurface,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import SectionHeading from '../components/SectionHeading';
import { expertiseAreas } from '../data/expertise';

export default function Expertise() {
  return (
    <section
      id="expertise"
      className="py-24 md:py-32 bg-[#101114] border-b border-white/10"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-8 lg:px-12">
        <EditorialReveal>
          <SectionHeading
            index="02"
            eyebrow="Technical Expertise"
            title="Areas of Exploration."
            subtitle="Core engineering disciplines and applied domains I actively build and study across software, intelligence, and 3D media."
          />
        </EditorialReveal>

        <StaggerContainer
          stagger={0.09}
          className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10"
        >
          {expertiseAreas.map((area) => (
            <StaggerItem key={area.code} className="flex">
              <SpotlightSurface className="w-full bg-[#18191E] p-8 sm:p-10 flex flex-col justify-between transition-colors duration-300 hover:bg-[#1D1E24]">
                <div className="relative z-10">
                  <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-6">
                    <span className="font-mono text-xs tracking-editorial text-[#D6A66B] uppercase">
                      Discipline {area.letter}
                    </span>
                    <span className="font-mono text-xs text-[#A5A5A5]">{area.code}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#E8E6E1] tracking-tight">
                    {area.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#A5A5A5] font-light leading-relaxed">
                    {area.summary}
                  </p>
                </div>

                <ul className="relative z-10 mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-2">
                  {area.items.map((skill) => (
                    <li
                      key={skill}
                      className="px-3 py-1.5 bg-[#101114] border border-white/10 font-mono text-xs text-[#E8E6E1] transition-colors duration-200 hover:border-[#D6A66B]/45 hover:text-[#D6A66B]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </SpotlightSurface>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
