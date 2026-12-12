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
    <div className="bg-white flex-1">
      <section className="page-hero-section">
        <div className="page-hero-container">
          <div className="page-badge-teal">
            <Award className="w-3.5 h-3.5" />
            <span>{t('certification.badge')}</span>
          </div>
          <h1 className="page-heading">
            {data.title}
          </h1>
          <p className="page-lead max-w-3xl">
            {data.subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="table-container">
          <table className="table-root">
            <thead>
              <tr>
                <th className="table-th w-14 text-center">{t('certification.tableNum')}</th>
                <th className="table-th">{t('certification.tableTeacher')}</th>
                <th className="table-th">{t('certification.tableGoals')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm sm:text-base">
              {data.teachers.map((teacher, idx) => (
                <tr
                  key={teacher.id}
                  className={idx % 2 === 1 ? 'bg-slate-50/70 hover:bg-slate-100/70' : 'bg-white hover:bg-slate-50/70'}
                >
                  <td className="table-td text-center font-semibold text-[#402872]">
                    {idx + 1}
                  </td>
                  <td className="table-td">
                    <div className="font-bold text-slate-900">{teacher.fullName}</div>
                    <div className="text-xs sm:text-sm text-[#00828F] font-medium mt-0.5">
                      {teacher.position}
                    </div>
                  </td>
                  <td className="table-td">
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
