import React from 'react';
import { SocialIcon } from './SocialIcons';

export function Footer({ config }) {
  return (
    <footer className="bg-[#23272e] text-slate-300 py-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-4 mb-5">
          {config.socials.map((soc) => (
            <a
              key={soc.id}
              href={soc.url}
              target={soc.url !== '#' ? '_blank' : undefined}
              rel="nofollow noopener noreferrer"
              aria-label={soc.name}
              className="text-slate-300 hover:text-white transition-colors p-2"
            >
              <SocialIcon type={soc.id} className="w-6 h-6" />
            </a>
          ))}
        </div>

        <p className="text-sm text-slate-400">
          {config.copyright}
        </p>
      </div>
    </footer>
  );
}
