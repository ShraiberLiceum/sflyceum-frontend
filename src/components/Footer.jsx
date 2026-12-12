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
    <footer className="site-footer">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-4 mb-5">
          {socials.instagram && (
            <a
              href={socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="site-footer-social-link"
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
              className="site-footer-social-link"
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
              className="site-footer-social-link"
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
