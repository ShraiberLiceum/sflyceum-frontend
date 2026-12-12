import React, { useEffect, useState } from 'react';
import { Award, Quote, Sparkles, X, ArrowUpRight, Users, CheckCircle2 } from 'lucide-react';
import { lyceumApi } from '../services/api';

export function TeachingStaffPage() {
  const [staffData, setStaffData] = useState(null);
  const [certData, setCertData] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);

  useEffect(() => {
    lyceumApi.getStaff().then(setStaffData);
    lyceumApi.getCertificationList().then(setCertData);
  }, []);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setSelectedPerson(null);
        setIsCertModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  if (!staffData || !staffData.members) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
        Завантаження команди ліцею...
      </div>
    );
  }

  const { director, categories, members } = staffData;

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
    <div className="bg-white">
      <section className="relative overflow-hidden bg-[#F8F9FB] border-b border-slate-200/70 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#402872]/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 w-80 h-80 rounded-full bg-[#00828F]/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#402872]/10 text-[#402872] text-xs font-semibold uppercase tracking-wider mb-4">
                <Users className="w-3.5 h-3.5" />
                <span>Люди, які творять ліцей</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
                {staffData.title}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                {staffData.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-6 sm:gap-8 bg-white px-6 py-4 rounded-2xl border border-slate-200/80 shadow-xs shrink-0">
              <div>
                <div className="text-2xl font-bold text-[#402872]">100%</div>
                <div className="text-xs text-slate-500 font-medium">фахова вища освіта</div>
              </div>
              <div className="w-px h-9 bg-slate-200" />
              <div>
                <div className="text-2xl font-bold text-[#00828F]">STEM &amp; Мови</div>
                <div className="text-xs text-slate-500 font-medium">сучасний профіль</div>
              </div>
            </div>
          </div>

          {director && (
            <div
              onClick={() => setSelectedPerson(director)}
              className="mt-10 sm:mt-12 group cursor-pointer bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 lg:p-10 shadow-sm hover:shadow-md transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-4 max-w-sm mx-auto lg:max-w-none w-full">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-[#402872] to-[#00828F] translate-x-2 translate-y-2 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300 opacity-90" />
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-sm">
                      <img
                        src={director.photo}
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

                    <blockquote className="mt-5 p-4 sm:p-5 rounded-2xl bg-[#402872]/[0.04] border-l-4 border-[#FA6B03] text-sm sm:text-base text-slate-700 italic leading-relaxed">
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
                      <span>Детальніше про керівника</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#402872] text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-[#402872]/40 hover:text-[#402872]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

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

          {/* Плашка відкриття попапу атестації 2026 */}
          <div className="mt-16 p-6 sm:p-8 rounded-2xl bg-[#F8F9FB] border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#00828F]/10 text-[#00828F] flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Атестація педагогічних працівників 2026/2027 н.р.
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Офіційний перелік педагогів ліцею, які підлягають черговій атестації, та кваліфікаційні категорії.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsCertModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#402872] hover:bg-[#2d1b52] text-white text-sm font-semibold transition-colors shrink-0"
            >
              <span>Переглянути список</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Попап візитки педагога / директора */}
      {selectedPerson && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-4"
          onClick={() => setSelectedPerson(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPerson(null)}
              aria-label="Закрити"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 flex items-center justify-center shadow-sm transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-2 aspect-[4/4] md:aspect-auto bg-slate-100">
              <img
                src={selectedPerson.photo}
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
                <p className="text-xs font-medium text-slate-500 mt-1">
                  {selectedPerson.qualification}
                </p>

                <blockquote className="mt-5 p-4 rounded-xl bg-[#402872]/5 border-l-4 border-[#FA6B03] text-sm text-slate-700 italic">
                  <Quote className="w-4 h-4 text-[#FA6B03] mb-1 inline mr-1.5" />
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
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPerson(null);
                      setIsCertModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#402872] hover:text-[#FA6B03] transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00828F]" />
                    <span>Атестація 2026 →</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Попап офіційного списку атестації 2026 */}
      {isCertModalOpen && certData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-4"
          onClick={() => setIsCertModalOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[85vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#00828F]">
                  Офіційна інформація
                </span>
                <h3 className="text-xl font-bold text-slate-900">{certData.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCertModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
                aria-label="Закрити"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-3 text-sm">
              <p className="text-xs sm:text-sm text-slate-500 mb-4">{certData.subtitle}</p>
              {certData.teachers.map((t, index) => (
                <div key={t.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="font-bold text-slate-900">
                    <span className="text-[#402872] mr-1.5">{index + 1}.</span>
                    {t.fullName}
                  </div>
                  <div className="text-xs font-semibold text-[#00828F] mt-0.5 mb-2">
                    {t.position}
                  </div>
                  <ul className="space-y-1 text-slate-700 text-xs sm:text-sm">
                    {t.goals.map((goal, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#FA6B03] font-bold">•</span>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end">
              <button
                type="button"
                onClick={() => setIsCertModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-[#402872] hover:bg-[#2d1b52] text-white text-sm font-semibold transition-colors"
              >
                Закрити
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
