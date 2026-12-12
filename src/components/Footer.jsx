import React from 'react';
import { Instagram, Youtube, Facebook } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Footer({ config }) {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#23272e] text-slate-300 py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-4 mb-5">
          <a
            href={config.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-slate-300 hover:text-white transition-colors p-2"
          >
            <Instagram className="w-6 h-6" />
          </a>
          <a
            href={config.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="text-slate-300 hover:text-white transition-colors p-2"
          >
            <Youtube className="w-6 h-6" />
          </a>
          <a
            href={config.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-slate-300 hover:text-white transition-colors p-2"
          >
            <Facebook className="w-6 h-6" />
          </a>
        </div>

        <p className="text-sm text-slate-400">{t('footerRights')}</p>
      </div>
    </footer>
  );
}
