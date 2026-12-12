import React, { useEffect, useState } from 'react';
import { CheckCircle2, Award } from 'lucide-react';
import { lyceumApi } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export function CertificationPage() {
  const [data, setData] = useState(null);
  const { lang, t } = useLanguage();

  useEffect(() => {
    lyceumApi.getCertificationList(lang).then(setData);
  }, [lang]);

  if (!data) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center text-slate-500">
        {t('staff.loading')}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-[#00828F] text-xs font-semibold uppercase tracking-wider mb-3">
          <Award className="w-4 h-4" />
          <span>{t('staff.officialInfo')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#402872] tracking-tight mb-3">
          {data.title}
        </h1>
        <p className="text-base sm:text-lg text-slate-600">
          {data.subtitle}
        </p>
      </div>

      <div className="space-y-4">
        {data.teachers.map((teacher, idx) => (
          <div
            key={teacher.id}
            className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                <span className="text-[#402872] me-2">{idx + 1}.</span>
                {teacher.fullName}
              </h2>
              <span className="inline-block px-3 py-1 rounded-lg bg-[#402872]/10 text-[#402872] text-sm font-semibold w-fit">
                {teacher.position}
              </span>
            </div>

            <ul className="mt-4 space-y-2">
              {teacher.goals.map((goal, gIdx) => (
                <li key={gIdx} className="flex items-start gap-2.5 text-slate-700 text-sm sm:text-base">
                  <CheckCircle2 className="w-5 h-5 text-[#00828F] shrink-0 mt-0.5" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
