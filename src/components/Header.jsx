import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Search, ChevronDown, ExternalLink } from 'lucide-react';
import { SocialIcon } from './SocialIcons';
import { SearchModal } from './SearchModal';

export function Header({ config }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSubmenus, setOpenSubmenus] = useState({});
  const [searchOpen, setSearchOpen] = useState(false);

  const toggleSubmenu = (id) => {
    setOpenSubmenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <header
        className={`w-full z-40 transition-colors duration-300 ${
          isHome
            ? 'fixed top-0 left-0 bg-[#402872]/85 backdrop-blur-md border-b border-white/10'
            : 'sticky top-0 bg-[#402872] shadow-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[96px] md:h-[110px] flex items-center justify-between gap-4">
          {/* Ліва частина: Бургер-меню + Назва ліцею (як у оригіналі Header for Home / Header for pages) */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              onClick={() => setMenuOpen(true)}
              className="p-2 text-white hover:text-[#FA6B03] focus:outline-none transition-colors"
              aria-label="Відкрити меню"
            >
              <Menu className="w-8 h-8 stroke-[2.5]" />
            </button>

            <Link
              to="/"
              className="text-white hover:text-white/90 transition-opacity leading-snug"
            >
              <span className="block text-base sm:text-xl font-medium tracking-tight">
                Білоцерківський корпоративний ліцей
              </span>
              <span className="block text-base sm:text-xl font-medium tracking-tight">
                родини Шрайбер
              </span>
            </Link>
          </div>

          {/* Права частина: Соцмережі + Пошук */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:flex items-center gap-2">
              {config.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target={soc.url !== '#' ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={soc.name}
                  className="w-9 h-9 rounded-md border border-white/40 flex items-center justify-center text-white hover:bg-white hover:text-[#402872] transition-all"
                >
                  <SocialIcon type={soc.id} className="w-4 h-4" />
                </a>
              ))}
            </div>

            <button
              onClick={() => setSearchOpen(true)}
              className="p-2.5 text-white hover:text-[#FA6B03] transition-colors"
              aria-label="Пошук"
              title="Пошук"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Виїзне меню навігації (відповідає налаштуванням mobile_layout: dropdown/drawer з акцентами #FA6B03 та #00828F) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMenuOpen(false)}
          />

          <aside className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto z-10">
            <div>
              {/* Шапка дровера з логотипом */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3">
                  <img
                    src={config.assets.logoColor}
                    alt={config.shortName}
                    className="h-12 w-auto object-contain"
                  />
                </Link>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 text-slate-500 hover:text-[#FA6B03] rounded-lg transition-colors"
                  aria-label="Закрити меню"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Пункти головного меню з WordPress */}
              <nav className="p-5">
                <ul className="space-y-1">
                  <li>
                    <NavLink
                      to="/"
                      end
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `block px-3 py-2.5 rounded-lg font-medium text-base transition-colors ${
                          isActive
                            ? 'text-[#00828F] bg-teal-50/60'
                            : 'text-slate-800 hover:text-[#FA6B03]'
                        }`
                      }
                    >
                      Головна
                    </NavLink>
                  </li>

                  {config.navigation.map((item) => {
                    const hasChildren = item.children && item.children.length > 0;
                    const isExpanded = !!openSubmenus[item.id];

                    return (
                      <li key={item.id}>
                        <div className="flex items-center justify-between">
                          <NavLink
                            to={item.path}
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                              `flex-1 block px-3 py-2.5 rounded-lg font-medium text-base transition-colors ${
                                isActive
                                  ? 'text-[#00828F] bg-teal-50/60'
                                  : 'text-slate-800 hover:text-[#FA6B03]'
                              }`
                            }
                          >
                            {item.label}
                          </NavLink>

                          {hasChildren && (
                            <button
                              onClick={() => toggleSubmenu(item.id)}
                              className="p-2.5 text-slate-500 hover:text-[#FA6B03]"
                              aria-label="Розгорнути підменю"
                            >
                              <ChevronDown
                                className={`w-4 h-4 transition-transform duration-200 ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                              />
                            </button>
                          )}
                        </div>

                        {hasChildren && isExpanded && (
                          <ul className="pl-6 pr-2 py-1 space-y-1 border-l-2 border-slate-100 ml-3 mt-1">
                            {item.children.map((sub) => (
                              <li key={sub.id}>
                                {sub.external ? (
                                  <a
                                    href={sub.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setMenuOpen(false)}
                                    className="flex items-center justify-between px-3 py-2 text-sm text-slate-600 hover:text-[#FA6B03] rounded-md transition-colors"
                                  >
                                    <span>{sub.label}</span>
                                    <ExternalLink className="w-3.5 h-3.5 shrink-0 ml-2 opacity-60" />
                                  </a>
                                ) : (
                                  <NavLink
                                    to={sub.path}
                                    onClick={() => setMenuOpen(false)}
                                    className={({ isActive }) =>
                                      `block px-3 py-2 text-sm rounded-md transition-colors ${
                                        isActive
                                          ? 'text-[#00828F] font-medium'
                                          : 'text-slate-600 hover:text-[#FA6B03]'
                                      }`
                                    }
                                  >
                                    {sub.label}
                                  </NavLink>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            {/* Низ дровера: контакти та соцмережі */}
            <div className="p-6 bg-slate-50 border-t border-slate-100">
              <div className="text-xs text-slate-500 space-y-1.5 mb-4">
                <p>{config.contacts.address}</p>
                <p>
                  <a href={`tel:${config.contacts.phoneRaw}`} className="hover:text-[#402872] font-medium">
                    {config.contacts.phone}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${config.contacts.email}`} className="hover:text-[#402872]">
                    {config.contacts.email}
                  </a>
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                {config.socials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    aria-label={soc.name}
                    className="w-8 h-8 rounded border border-slate-300 flex items-center justify-center text-slate-600 hover:border-[#402872] hover:text-[#402872] transition-colors"
                  >
                    <SocialIcon type={soc.id} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
