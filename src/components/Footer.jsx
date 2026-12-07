import React from 'react';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101114]">
      <div className="mx-auto max-w-editorial px-6 sm:px-8 lg:px-12 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-serif text-lg font-semibold text-[#E8E6E1]">
            US<span className="text-[#D6A66B]">.</span>
          </span>
          <span className="h-3 w-px bg-white/15" aria-hidden="true" />
          <span className="font-mono text-xs tracking-editorial text-[#A5A5A5]">
            {profile.contact.githubDisplay}
          </span>
        </div>

        <p className="text-sm text-[#A5A5A5] font-light">{profile.footerText}</p>
      </div>
    </footer>
  );
}
