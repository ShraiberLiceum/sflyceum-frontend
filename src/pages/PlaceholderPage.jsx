import React, { useEffect, useState } from 'react';
import { FileText, Clock, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { lyceumApi } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export function PlaceholderPage({ slug }) {
  const [content, setContent] = useState(null);
  const navigate = useNavigate();
  const { lang, t } = useLanguage();

  useEffect(() => {
    lyceumApi.getPageContent(slug, lang).then(setContent);
  }, [slug, lang]);

  if (!content) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center text-slate-500">
        {t('staff.loading')}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#402872] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t('back')}</span>
      </button>

      <h1 className="text-3xl sm:text-4xl font-bold text-[#402872] tracking-tight mb-6">
        {content.title}
      </h1>

      <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex items-start gap-4">
        <div className="w-11 h-11 rounded-xl bg-[#FA6B03]/15 text-[#FA6B03] flex items-center justify-center shrink-0">
          <Clock className="w-6 h-6" />
        </div>
        <div>
          <p className="text-base sm:text-lg font-medium text-slate-800">
            {content.message}
          </p>
        </div>
      </div>

      {content.documents && content.documents.length > 0 && (
        <div className="mt-8 space-y-3">
          {content.documents.map((doc, idx) => (
            <a
              key={idx}
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-[#402872] hover:bg-slate-50/70 transition-all group"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#00828F]" />
                <span className="font-medium text-slate-800 group-hover:text-[#402872]">
                  {doc.title}
                </span>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 group-hover:text-[#FA6B03]">
                PDF →
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
