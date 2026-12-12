import React from 'react';
import { Instagram, Youtube, Facebook } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Footer({ config }) {
  const { t } = useLanguage();

  // Безпечне отримання соцмереж із фоллбеком
  const socials = config?.socials || config?.socialLinks || {
    instagram: 'https://www.instagram.com/schreiber_family_school/',
    youtube: 'https://www.youtube.com/@SchreiberFamilySchool',
    facebook: 'https://www.facebook.com/profile.php?id=61579996169858',
  };

  return (
    <footer className="bg-[#23272e] text-slate-300 py-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-4 mb-5">
          {socials.instagram && (
            <a
              href={socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-slate-300 hover:text-white transition-colors p-2"
            >
              <Instagram className="w-6 h-6" />
            </a>
          )}
          {socials.youtube && (
            <a
              href={socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-slate-300 hover:text-white transition-colors p-2"
            >
              <Youtube className="w-6 h-6" />
            </a>
          )}
          {socials.facebook && (
            <a
              href={socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-slate-300 hover:text-white transition-colors p-2"
            >
              <Facebook className="w-6 h-6" />
            </a>
          )}
        </div>
        <p className="text-sm text-slate-400">
          {t('footer.copyright')}
        </p>
      </div>
    </footer>
  );
}
