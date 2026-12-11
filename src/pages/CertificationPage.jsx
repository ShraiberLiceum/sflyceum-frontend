import React, { useEffect, useState } from 'react';
import { Award, Check } from 'lucide-react';
import { lyceumApi } from '../services/api';

export function CertificationPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    lyceumApi.getCertificationList().then(setData);
  }, []);

  if (!data) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-slate-500">
        Завантаження списку...
      </div>
    );
  }

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-slate-200 pb-6 mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00828F] mb-2">
            <Award className="w-4 h-4" />
            <span>Освітній процес</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {data.title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        <div className="space-y-4">
          {data.teachers.map((teacher, index) => (
            <article
              key={teacher.id}
              className="p-5 sm:p-6 rounded-xl border border-slate-200/90 bg-slate-50/50 hover:bg-white hover:shadow-sm transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3">
                <h2 className="text-lg font-bold text-slate-900">
                  <span className="text-[#402872] mr-2">{index + 1}.</span>
                  {teacher.fullName}
                </h2>
                <span className="text-sm font-medium text-[#00828F]">
                  {teacher.position}
                </span>
              </div>

              <ul className="space-y-1.5 pl-1">
                {teacher.goals.map((goal, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <Check className="w-4 h-4 text-[#FA6B03] shrink-0 mt-1" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
