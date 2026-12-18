import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Quote, Sparkles, X, ArrowUpRight, Users, CheckCircle2, Mail } from 'lucide-react';
import { lyceumApi } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import directorPhoto from '../img/director.jpg';

export function TeachingStaffPage() {
  const { lang, t } = useLanguage();
  const [staffData, setStaffData] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPerson, setSelectedPerson] = useState(null);

  useEffect(() => {
    lyceumApi.getStaff(lang).then(setStaffData);
  }, [lang]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedPerson(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  if (!staffData || !staffData.members) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
        {t('staff.loading')}
      </div>
    );
  }

  const { director, categories, members } = staffData;
  const selectedPersonPhoto = selectedPerson?.id === director?.id ? directorPhoto : selectedPerson?.photo;

  const filteredMembers =
    activeCategory === 'all'
      ? members
      : members.filter((m) => m.category === activeCategory);

  const handleImageFallback = (e, name) => {
    e.currentTarget.onerror = null;
    const surname = encodeURIComponent(name.split(' ')[0]);
    e.currentTarget.src = `https://placehold.co/600x750/402872/FFFFFF?text=${surname}`;
  };

  return (
    <div className="bg-white flex-1">
      <section className="page-hero-section">
        <div className="page-hero-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="page-badge-purple">
                <Users className="w-3.5 h-3.5" />
                <span>{t('staff.badge')}</span>
              </div>

              <h1 className="page-heading">
                {staffData.title}
              </h1>

              <p className="page-lead max-w-2xl">
                {staffData.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-6 sm:gap-8 bg-white px-6 py-4 rounded-2xl border border-slate-200/80 shadow-xs shrink-0">
              <div>
                <div className="text-2xl font-bold text-[#402872]">{t('staff.stat1Value')}</div>
                <div className="text-xs text-slate-500 font-medium">{t('staff.stat1Label')}</div>
              </div>
              <div className="w-px h-9 bg-slate-200" />
              <div>
                <div className="text-2xl font-bold text-[#00828F]">{t('staff.stat2Value')}</div>
                <div className="text-xs text-slate-500 font-medium">{t('staff.stat2Label')}</div>
              </div>
            </div>
          </div>

          {/* Виділений блок директора ліцею */}
          {director && (
            <div
              onClick={() => setSelectedPerson(director)}
              className="mt-10 sm:mt-12 group cursor-pointer card-surface p-6 sm:p-8 lg:p-10 shadow-sm hover:shadow-md transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-4 max-w-sm mx-auto lg:max-w-none w-full">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-[#402872] to-[#00828F] translate-x-2 translate-y-2 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300 opacity-90" />
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-sm">
                      <img
                        src={directorPhoto}
                        alt={director.fullName}
                        onError={(e) => handleImageFallback(e, director.fullName)}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
                      <div className="absolute bottom-3.5 left-3.5">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-xs text-xs font-semibold text-[#402872] shadow-xs">
                          <Award className="w-3.5 h-3.5 text-[#FA6B03]" />
                          {director.badge}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00828F] mb-2">
                      <span>{director.position}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 group-hover:text-[#402872] transition-colors">
                      {director.fullName}
                    </h2>

                    <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-500">
                      {director.qualification}
                    </p>

                    <blockquote className="mt-5 p-4 sm:p-5 rounded-2xl bg-[#402872]/[0.04] border-s-4 border-[#FA6B03] text-sm sm:text-base text-slate-700 italic leading-relaxed">
                      «{director.quote}»
                    </blockquote>

                    <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {director.bio}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {director.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#402872] group-hover:text-[#FA6B03] transition-colors">
                      <span>{t('staff.moreAboutDirector')}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Фільтри за напрямками */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={isActive ? 'filter-pill-active' : 'filter-pill'}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Сітка карток педагогів */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredMembers.map((teacher) => (
              <article
                key={teacher.id}
                onClick={() => setSelectedPerson(teacher)}
                className="group cursor-pointer flex flex-col"
              >
                <div className="relative mb-5">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-[#402872] to-[#00828F] translate-x-0 translate-y-0 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300 opacity-85" />

                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-sm">
                    <img
                      src={teacher.photo}
                      alt={teacher.fullName}
                      loading="lazy"
                      onError={(e) => handleImageFallback(e, teacher.fullName)}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900/75 via-slate-900/25 to-transparent" />

                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/95 backdrop-blur-xs text-xs font-semibold text-[#402872] shadow-xs">
                        <Sparkles className="w-3.5 h-3.5 text-[#FA6B03]" />
                        {teacher.badge}
                      </span>

                      <span className="w-8 h-8 rounded-full bg-white/90 text-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                        <ArrowUpRight className="w-4 h-4 text-[#402872]" />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex-1 flex flex-col">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#00828F] mb-1">
                    {teacher.position}
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 group-hover:text-[#402872] transition-colors">
                    {teacher.fullName}
                  </h2>

                  <p className="mt-2.5 text-sm text-slate-600 italic leading-relaxed line-clamp-3">
                    «{teacher.quote}»
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {teacher.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Плашка переходу на офіційний розділ атестації 2026 */}
          <div className="mt-16 p-6 sm:p-8 rounded-2xl bg-[#F8F9FB] border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#00828F]/10 text-[#00828F] flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {t('staff.attBannerTitle')}
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  {t('staff.attBannerDesc')}
                </p>
              </div>
            </div>

            <Link
              to="/certification-2026"
              className="btn-primary shrink-0"
            >
              <span>{t('staff.viewList')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Модальне вікно з детальною візиткою */}
      {selectedPerson && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedPerson(null)}
        >
          <div
            className="modal-container max-w-2xl grid grid-cols-1 md:grid-cols-5 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPerson(null)}
              aria-label={t('staff.close')}
              className="modal-close-btn"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-2 aspect-[4/3] sm:aspect-[16/10] md:aspect-auto bg-slate-100 min-h-[220px] sm:min-h-[280px] md:min-h-0 relative">
              <img
                src={selectedPersonPhoto}
                alt={selectedPerson.fullName}
                onError={(e) => handleImageFallback(e, selectedPerson.fullName)}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="md:col-span-3 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#00828F] mb-1">
                  {selectedPerson.position}
                </span>
                <h3 className="text-2xl font-bold text-slate-900">
                  {selectedPerson.fullName}
                </h3>
                {selectedPerson.email && (
                  <a
                    href={`mailto:${selectedPerson.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00828F] hover:text-[#402872] mt-1.5 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{selectedPerson.email}</span>
                  </a>
                )}
                <p className="text-xs font-medium text-slate-500 mt-1">
                  {selectedPerson.qualification}
                </p>

                <blockquote className="mt-5 p-4 rounded-xl bg-[#402872]/5 border-s-4 border-[#FA6B03] text-sm text-slate-700 italic">
                  <Quote className="w-4 h-4 text-[#FA6B03] mb-1 inline me-1.5" />
                  {selectedPerson.quote}
                </blockquote>

                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {selectedPerson.bio}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {selectedPerson.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {selectedPerson.attestation2026 && (
                  <Link
                    to="/certification-2026"
                    onClick={() => setSelectedPerson(null)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#402872] hover:text-[#FA6B03] transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00828F]" />
                    <span>{t('staff.attLink')}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
