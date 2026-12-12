import React, { useEffect, useState } from 'react';
import { Award } from 'lucide-react';
import { lyceumApi } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export function CertificationPage() {
  const { lang, t } = useLanguage();
  const [data, setData] = useState(null);

  useEffect(() => {
    lyceumApi.getCertificationList(lang).then(setData);
  }, [lang]);

  if (!data) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center text-slate-500">
        {t('certification.loading')}
      </div>
    );
  }

  return (
    <div className="bg-white">
      <section className="bg-[#F8F9FB] border-b border-slate-200/70 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00828F]/10 text-[#00828F] text-xs font-semibold uppercase tracking-wider mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>{t('certification.badge')}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {data.title}
          </h1>
          <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-3xl">
            {data.subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-slate-200/80">
          <table className="w-full text-start border-collapse">
            <thead>
              <tr className="bg-[#402872] text-white text-xs sm:text-sm uppercase tracking-wider">
                <th className="py-4 px-4 sm:px-6 font-semibold w-14 text-center">{t('certification.tableNum')}</th>
                <th className="py-4 px-4 sm:px-6 font-semibold text-start">{t('certification.tableTeacher')}</th>
                <th className="py-4 px-4 sm:px-6 font-semibold text-start">{t('certification.tableGoals')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm sm:text-base">
              {data.teachers.map((teacher, idx) => (
                <tr
                  key={teacher.id}
                  className={idx % 2 === 1 ? 'bg-slate-50/70 hover:bg-slate-100/70' : 'bg-white hover:bg-slate-50/70'}
                >
                  <td className="py-4 px-4 sm:px-6 text-center font-semibold text-[#402872] align-top">
                    {idx + 1}
                  </td>
                  <td className="py-4 px-4 sm:px-6 align-top">
                    <div className="font-bold text-slate-900">{teacher.fullName}</div>
                    <div className="text-xs sm:text-sm text-[#00828F] font-medium mt-0.5">
                      {teacher.position}
                    </div>
                  </td>
                  <td className="py-4 px-4 sm:px-6 align-top">
                    <ul className="space-y-1.5 text-slate-700 text-xs sm:text-sm">
                      {teacher.goals.map((goal, gIdx) => (
                        <li key={gIdx} className="flex items-start gap-2">
                          <span className="text-[#FA6B03] font-bold">•</span>
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
