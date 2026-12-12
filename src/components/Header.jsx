import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Instagram, Youtube, Facebook } from 'lucide-react';
import { lyceumApi } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

const LANGUAGES = [
  { code: 'uk', label: 'UA' },
  { code: 'en', label: 'EN' },
  { code: 'he', label: 'עב' },
];

export function Header({ config }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const location = useLocation();
  const { lang, setLang, isRtl, t } = useLanguage();

  const isHome = location.pathname === '/';

  const handleSearch = async (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.trim().length > 1) {
      const results = await lyceumApi.searchSite(q, lang);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const navItems = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.about'), path: '/about' },
    { label: t('nav.news'), path: '/news' },
    { label: t('nav.education'), path: '/education' },
    { label: t('nav.staff'), path: '/teaching-staff' },
    { label: t('nav.contacts'), path: '/contacts' },
    { label: t('nav.certification'), path: '/certification-2026' },
  ];

  return (
    <>
      <header
        className={`w-full z-40 transition-colors duration-300 ${
          isHome
            ? 'fixed top-0 left-0 right-0 bg-[#303640]/85 backdrop-blur-md border-b border-white/10'
            : 'sticky top-0 bg-[#402872] shadow-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[84px] md:h-[96px] flex items-center justify-between gap-3">
          {/* Ліва частина: Гамбургер + Назва ліцею */}
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t('openMenu')}
              className="p-2 text-white hover:text-[#FA6B03] focus:outline-none transition-colors shrink-0"
            >
              <Menu className="w-7 h-7 sm:w-8 sm:h-8" />
            </button>

            <Link
              to="/"
              className="text-white hover:text-white/90 transition-opacity leading-snug truncate"
            >
              <span className="block text-sm sm:text-xl font-medium tracking-tight truncate">
                {t('schoolLine1')}
              </span>
              <span className="block text-sm sm:text-xl font-medium tracking-tight truncate">
                {t('schoolLine2')}
              </span>
            </Link>
          </div>

          {/* Права частина: Перемикач мов + Соцмережі + Пошук */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Перемикач мов UA / EN / עב */}
            <div
              className="flex items-center rounded-lg bg-white/15 border border-white/25 p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              {LANGUAGES.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    className={`px-2 sm:px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                      active
                        ? 'bg-white text-[#402872] shadow-2xs'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden md:flex items-center gap-2">
              <a
                href={config.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-md border border-white/40 flex items-center justify-center text-white hover:bg-white hover:text-[#402872] transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={config.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-md border border-white/40 flex items-center justify-center text-white hover:bg-white hover:text-[#402872] transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={config.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-md border border-white/40 flex items-center justify-center text-white hover:bg-white hover:text-[#402872] transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t('search')}
              className="p-2 text-white hover:text-[#FA6B03] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Бокове меню навігації (адаптується під LTR/RTL) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            className={`relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto z-10 ${
              isRtl ? 'mr-0 ml-auto' : 'ml-0 mr-auto'
            }`}
          >
            <div>
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <Link to="/" onClick={() => setDrawerOpen(false)}>
                  <img
                    src={config.assets.logoUrl}
                    alt={t('schoolLine1')}
                    className="h-12 w-auto object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close"
                  className="p-2 text-slate-500 hover:text-[#FA6B03] transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Перемикач мов у боковому меню */}
              <div className="px-6 pt-4 flex items-center gap-2">
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      lang === item.code
                        ? 'bg-[#402872] text-white border-[#402872]'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-[#402872]/40'
                    }`}
                  >
                    {item.code === 'uk' ? 'Українська' : item.code === 'en' ? 'English' : 'עברית'}
                  </button>
                ))}
              </div>

              <nav className="p-5">
                <ul className="space-y-1">
                  {navItems.map((item) => {
                    const active = location.pathname === item.path;
                    return (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          onClick={() => setDrawerOpen(false)}
                          className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                            active
                              ? 'text-[#00828F] bg-teal-50/70'
                              : 'text-slate-800 hover:text-[#FA6B03] hover:bg-slate-50'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <a
                  href={config.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-slate-200/80 flex items-center justify-center text-slate-700 hover:bg-[#402872] hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={config.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full bg-slate-200/80 flex items-center justify-center text-slate-700 hover:bg-[#402872] hover:text-white transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href={config.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-slate-200/80 flex items-center justify-center text-slate-700 hover:bg-[#402872] hover:text-white transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                {config.contacts.address}
                <br />
                {config.contacts.phone} • {config.contacts.email}
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* Модальне вікно пошуку */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-start justify-center pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center px-5 py-4 border-b border-slate-100">
              <Search className="w-5 h-5 text-slate-400 mx-3 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={handleSearch}
                placeholder={t('searchPlaceholder')}
                className="w-full text-base sm:text-lg text-slate-800 placeholder-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {searchQuery.trim().length > 1 && (
              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                {searchResults.length > 0 ? (
                  searchResults.map((res, idx) => (
                    <Link
                      key={idx}
                      to={res.path}
                      onClick={() => setSearchOpen(false)}
                      className="block px-6 py-4 hover:bg-slate-50 transition-colors"
                    >
                      <div className="font-semibold text-[#402872]">{res.title}</div>
                      <div className="text-sm text-slate-600 mt-0.5">{res.snippet}</div>
                    </Link>
                  ))
                ) : (
                  <div className="px-6 py-8 text-center text-slate-500 text-sm">
                    {t('searchEmpty')}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
