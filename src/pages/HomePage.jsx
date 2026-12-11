import React, { useEffect, useState } from 'react';
import { lyceumApi } from '../services/api';

export function HomePage({ config }) {
  const [data, setData] = useState(null);
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    lyceumApi.getHomeData().then(setData);
    // Відтворення оригінального скрипта з WP (toLocaleDateString)
    setFormattedDate(new Date().toLocaleDateString('uk-UA'));
  }, []);

  if (!data) return null;

  return (
    <main className="relative min-h-screen w-full flex flex-col justify-end overflow-hidden bg-slate-900">
      {/* Фонове відео з fallback-зображенням */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={config.assets.heroFallbackImage}
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={config.assets.heroVideo} type="video/mp4" />
      </video>

      {/* Затемнення rgba(0,0,0,0.5) як в оригіналі */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Нижній блок контенту (v_align="bottom") */}
      <div className="relative z-20 w-full">
        {/* Напівпрозора плашка rgba(48,54,64,0.75) з поточною датою та лічильником вільних місць */}
        <div className="bg-[#303640]/80 backdrop-blur-sm py-6 px-4 border-t border-white/10">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            <p className="text-white text-lg sm:text-2xl font-medium">
              {data.hero.counterPrefix}{' '}
              <span className="underline decoration-white/40 underline-offset-4">
                {formattedDate}
              </span>
              {data.hero.counterMiddle}
            </p>

            <span className="inline-flex items-center justify-center bg-white text-[#FA6B03] font-bold text-3xl sm:text-4xl px-3.5 py-1.5 rounded-[7px] shadow-md min-w-[3.2rem]">
              {data.hero.freeSeats}
            </span>
          </div>
        </div>

        {/* Нижня інформаційна смуга */}
        <div className="bg-[#402872]/95 py-3 px-4 border-t border-white/10">
          <p className="text-center text-white/95 text-xs sm:text-sm max-w-4xl mx-auto">
            {data.hero.bannerText}
          </p>
        </div>
      </div>
    </main>
  );
}
