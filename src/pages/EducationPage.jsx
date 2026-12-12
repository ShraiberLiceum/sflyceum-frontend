import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  FileText, 
  ExternalLink, 
  Download, 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Layers,
  FolderOpen
} from 'lucide-react';
import { lyceumApi } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export function EducationPage() {
  const { lang, t } = useLanguage();
  const [eduData, setEduData] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    lyceumApi.getPageContent('education', lang).then(setEduData);
  }, [lang]);

  if (!eduData) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
        {t('placeholder.loading') || 'Завантаження...'}
      </div>
    );
  }

  const sections = eduData.sections || [];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero section */}
      <section className="relative overflow-hidden bg-[#F8F9FB] border-b border-slate-200/70 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#402872]/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 w-80 h-80 rounded-full bg-[#00828F]/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00828F]/10 text-[#00828F] text-xs font-semibold uppercase tracking-wider mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Навчання & Документи</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              {eduData.title || 'Освітній процес'}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              {eduData.subtitle || 'Офіційні матеріали, регламенти, навчальні програми та розклад занять у Білоцерківському ліцеї родини Шрайбер.'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content & Sections */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {sections.map((section, idx) => (
            <div
              key={section.id || idx}
              className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 lg:p-10 shadow-xs hover:shadow-sm transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-slate-100 mb-6">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00828F]">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Розділ {idx + 1}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {section.title}
                  </h2>
                  {section.description && (
                    <p className="text-sm sm:text-base text-slate-600 max-w-3xl pt-1">
                      {section.description}
                    </p>
                  )}
                </div>

                <div className="text-xs font-medium text-slate-400 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/60 shrink-0 self-start">
                  Матеріалів: {section.attachments?.length || 0}
                </div>
              </div>

              {/* Attachments list */}
              {section.attachments && section.attachments.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section.attachments.map((att) => {
                    const isPdf = att.type === 'pdf';
                    const isLink = att.type === 'link';
                    const isDoc = att.type === 'doc';

                    return (
                      <a
                        key={att.id}
                        href={att.url || '#'}
                        target={att.url && att.url !== '#' ? '_blank' : '_self'}
                        rel="noreferrer"
                        className="group p-5 rounded-2xl bg-[#F8F9FB] border border-slate-200/70 hover:border-[#00828F] hover:bg-white hover:shadow-md transition-all flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                            isPdf ? 'bg-rose-100 text-rose-600' :
                            isDoc ? 'bg-blue-100 text-blue-600' :
                            isLink ? 'bg-emerald-100 text-emerald-600' :
                            'bg-[#402872]/10 text-[#402872]'
                          }`}>
                            <FileText className="w-6 h-6" />
                          </div>

                          <div className="min-w-0">
                            <h3 className="font-bold text-sm sm:text-base text-slate-900 group-hover:text-[#00828F] transition-colors truncate">
                              {att.title}
                            </h3>
                            <div className="flex items-center gap-2.5 text-xs text-slate-500 mt-1">
                              <span className="uppercase font-bold text-[10px] px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                                {att.type || 'FILE'}
                              </span>
                              {att.size && <span>{att.size}</span>}
                              {att.date && <span>• {att.date}</span>}
                            </div>
                          </div>
                        </div>

                        <div className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-400 group-hover:text-[#FA6B03] group-hover:border-[#FA6B03]/30 flex items-center justify-center shrink-0 transition-colors shadow-2xs">
                          {isLink ? (
                            <ExternalLink className="w-4 h-4" />
                          ) : (
                            <Download className="w-4 h-4" />
                          )}
                        </div>
                      </a>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-slate-400 text-sm">
                  Матеріали в процесі оновлення
                </div>
              )}
            </div>
          ))}

          {/* Quick FAQ / Contacts card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#402872]/[0.04] to-[#00828F]/[0.04] border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-lg font-bold text-slate-900">Потрібна додаткова інформація щодо освітнього процесу?</h3>
              <p className="text-sm text-slate-600">Зверніться до адміністрації ліцею через форму зворотного зв’язку.</p>
            </div>
            <Link
              to="/contacts"
              className="px-6 py-3 rounded-xl bg-[#402872] hover:bg-[#2d1b52] text-white text-sm font-semibold transition-colors shrink-0 shadow-xs"
            >
              Зв’язатися з ліцеєм
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
}
export default EducationPage;
