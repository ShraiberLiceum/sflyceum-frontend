import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, ExternalLink, Clock, ArrowRight } from 'lucide-react';
import { lyceumApi } from '../services/api';

export function PlaceholderPage({ slug }) {
  const [content, setContent] = useState(null);

  useEffect(() => {
    lyceumApi.getPageContent(slug).then(setContent);
  }, [slug]);

  if (!content) return null;

  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
          {content.title}
        </h1>

        <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#402872]/10 text-[#402872] flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {content.message}
            </p>
            {slug === 'staff' && (
              <Link
                to="/certification-2026"
                className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-[#402872] hover:text-[#FA6B03] transition-colors"
              >
                <span>Переглянути список педагогів на атестацію 2026/2027 н.р.</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        {/* Офіційні документи розділу (витягнуті з навігації WordPress) */}
        {content.documents && content.documents.length > 0 && (
          <div className="mt-10">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Документи розділу</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {content.documents.map((doc, idx) => (
                <a
                  key={idx}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-[#402872] hover:shadow-sm group transition-all"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-[#00828F] shrink-0" />
                    <span className="font-medium text-slate-800 group-hover:text-[#402872] transition-colors">
                      {doc.title}
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#FA6B03] shrink-0 ml-2" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
