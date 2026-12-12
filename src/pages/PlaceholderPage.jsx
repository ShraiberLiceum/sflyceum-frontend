import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, ExternalLink, ArrowLeft, Info } from 'lucide-react';
import { lyceumApi } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export function PlaceholderPage({ slug }) {
  const { lang, t } = useLanguage();
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    lyceumApi.getPageContent(slug, lang).then(setPageData);
  }, [slug, lang]);

  if (!pageData) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center text-slate-500">
        {t('placeholder.loading')}
      </div>
    );
  }

  return (
    <div className="bg-white">
      <section className="bg-[#F8F9FB] border-b border-slate-200/70 py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {pageData.title}
          </h1>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <div className="p-6 rounded-2xl bg-[#F8F9FB] border border-slate-200/80 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#402872]/10 text-[#402872] flex items-center justify-center shrink-0">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {pageData.message}
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#402872] hover:text-[#FA6B03] mt-3 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t('placeholder.backHome')}</span>
            </Link>
          </div>
        </div>

        {Array.isArray(pageData.documents) && pageData.documents.length > 0 && (
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">
              {t('placeholder.documentsHeading')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pageData.documents.map((doc, idx) => (
                <a
                  key={idx}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#00828F] shadow-2xs hover:shadow-sm transition-all flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#00828F]/10 text-[#00828F] flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-slate-900 group-hover:text-[#00828F] transition-colors truncate">
                        {doc.title}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">{t('placeholder.openPdf')}</div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#FA6B03] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
