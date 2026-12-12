import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Instagram, Youtube, Facebook, Search, Globe } from 'lucide-react';
import { lyceumApi } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export function Header({ config }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const location = useLocation();
  const navigate = useNavigate();
  const { lang, setLang, t } = useLanguage();

  const isHome = location.pathname === '/';
  const isAdminOrOnboarding = location.pathname.startsWith('/admin') || location.pathname.startsWith('/teacher-onboarding');

  // Ефективна мова для шапки на адмінці/онбордингу завжди українська
  const effectiveLang = isAdminOrOnboarding ? 'uk' : lang;

  // Безпечне отримання соцмереж із фоллбеком
  const socials = config?.socials || config?.socialLinks || {
    instagram: 'https://www.instagram.com/schreiber_family_school/',
    youtube: 'https://www.youtube.com/@SchreiberFamilySchool',
    facebook: 'https://www.facebook.com/profile.php?id=61579996169858',
  };

  // Безпечне отримання контактів
  const contacts = config?.contacts || {
    address: 'вул. Павла Скоропадського, 4, м. Біла Церква, 09107',
    phone: '+38 093 748 88 49',
    email: 'sf.lyceum@gmail.com',
  };

  // Навігаційні пункти з підтримкою багатомовності
  const navItems = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/news', label: t('nav.news') },
    { path: '/education', label: t('nav.education') },
    { path: '/teaching-staff', label: t('nav.staff') },
    { path: '/certification-2026', label: t('nav.certification') },
    { path: '/contacts', label: t('nav.contacts') },
  ];

  const languages = [
    { code: 'uk', label: 'UA' },
    { code: 'en', label: 'EN' },
    { code: 'he', label: 'עב' },
  ];

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  useEffect(() => {
    let active = true;
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    lyceumApi.searchSite(searchQuery, lang).then((res) => {
      if (active) setSearchResults(res || []);
    });
    return () => {
      active = false;
    };
  }, [searchQuery, lang]);

  return (
    <>
      <header
        className={`site-header ${
          isHome ? 'site-header-fixed' : 'site-header-sticky'
        }`}
      >
        <div className="site-header-inner">
          {/* Ліва частина: Бургер + Назва ліцею */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="site-header-burger-btn"
              aria-label="Menu"
            >
              <Menu className="w-7 h-7 sm:w-8 sm:h-8" />
            </button>

            <Link
              to="/"
              className="site-header-title"
            >
              <span className="site-header-title-line">
                {t('siteNameLine1')}
              </span>
              <span className="site-header-title-line">
                {t('siteNameLine2')}
              </span>
            </Link>
          </div>

          {/* Права частина: Мови + Соцмережі + Пошук */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Перемикач мов UA | EN | עב (приховано в адмінці та онбордингу) */}
            {!isAdminOrOnboarding && (
              <div className="site-header-lang-wrapper">
                {languages.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    className={`site-header-lang-btn ${
                      lang === item.code
                        ? 'site-header-lang-btn-active'
                        : 'site-header-lang-btn-inactive'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            {/* Іконки соцмереж */}
            <div className="hidden md:flex items-center gap-2">
              {socials.instagram && (
                <a
                  href={socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="site-header-social-btn"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {socials.youtube && (
                <a
                  href={socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="site-header-social-btn"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
              {socials.facebook && (
                <a
                  href={socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="site-header-social-btn"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* Кнопка пошуку */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="site-header-search-btn"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Бокове меню (Drawer) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto z-10">
            <div>
              <div className="p-6 border-b border-slate-100 flex items-center justify-between gap-3">
                <Link to="/" onClick={() => setDrawerOpen(false)} className="flex items-center gap-3">
                  <img
                    src={config?.logoUrl || 'https://www.sflyceum.com/wp-content/uploads/2025/06/logo_sflyceum.png'}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    alt="Logo"
                    className="h-12 w-auto object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 text-slate-500 hover:text-[#FA6B03] transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="p-5">
                <ul className="space-y-1 font-medium text-base">
                  {navItems.map((item) => (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          `block px-3.5 py-2.5 rounded-xl transition-colors ${
                            isActive
                              ? 'bg-teal-50 text-[#00828F] font-semibold'
                              : 'text-slate-800 hover:bg-slate-50 hover:text-[#FA6B03]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>

                {/* Перемикач мов у боковому меню (приховано в адмінці та онбордингу) */}
                {!isAdminOrOnboarding && (
                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between px-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Globe className="w-4 h-4 text-[#402872]" />
                      <span>Language / Мова</span>
                    </span>
                    <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                      {languages.map((item) => (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => setLang(item.code)}
                          className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                            lang === item.code
                              ? 'bg-[#402872] text-white shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </nav>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-4">
              <div className="flex items-center gap-3">
                {socials.instagram && (
                  <a
                    href={socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-[#402872]"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                {socials.youtube && (
                  <a
                    href={socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-[#402872]"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                )}
                {socials.facebook && (
                  <a
                    href={socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:text-[#402872]"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                )}
              </div>

              <div className="text-xs text-slate-500 space-y-1">
                <p>{contacts.address}</p>
                <p dir="ltr" className="font-medium text-slate-700">
                  {contacts.phone}
                </p>
                <p>{contacts.email}</p>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Модальне вікно глобального пошуку */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/70 backdrop-blur-xs pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center px-5 py-4 border-b border-slate-100 gap-3">
              <Search className="w-5 h-5 text-[#402872] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search.placeholder')}
                className="w-full text-base text-slate-800 placeholder-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {searchQuery.trim() !== '' && (
              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                {searchResults.length === 0 ? (
                  <div className="p-6 text-center text-sm text-slate-500">
                    {t('search.empty')}
                  </div>
                ) : (
                  searchResults.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                        navigate(item.path);
                      }}
                      className="w-full text-start px-5 py-3.5 hover:bg-slate-50 transition-colors block"
                    >
                      <div className="font-semibold text-sm text-slate-900">{item.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{item.snippet}</div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
