import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  Users,
  MapPin,
  X,
  ExternalLink,
  Facebook,
} from 'lucide-react';
import { lyceumApi } from '../services/api';

export function HomePage({ config }) {
  const [homeData, setHomeData] = useState(null);
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    lyceumApi.getHomeData().then(setHomeData);
    lyceumApi.getLatestFacebookPosts().then(setPosts);
  }, []);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  if (!homeData) {
    return <div className="min-h-screen bg-slate-900/80" />;
  }

  const facebookUrl =
    homeData.hero?.facebookUrl ||
    config?.social?.facebook ||
    'https://www.facebook.com/profile.php?id=61579996169858';

  const posterUrl =
    config?.assets?.heroPosterUrl ||
    'https://sflyceum.com/wp-content/uploads/2025/04/SFL.jpg';

  const videoUrl =
    config?.assets?.heroVideoUrl ||
    'https://sflyceum.com/wp-content/uploads/2026/08/SFL_main_bg.mp4';

  const handleImageFallback = (e, fallbackUrl) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src =
      fallbackUrl ||
      'https://placehold.co/800x520/402872/FFFFFF?text=Schreiber+Family+Lyceum';
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* 1. Повноекранний Hero-блок з видимим фоновим відео та Топ-3 новин поверх напівпрозорого фону */}
      <section
        className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden text-white pt-28 md:pt-32 pb-10 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `url('${posterUrl}'), url('https://sflyceum.com/wp-content/uploads/2025/04/SFL.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Фонове відео з резервним джерелом без www */}
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={posterUrl}
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src={videoUrl} type="video/mp4" />
          <source
            src="https://sflyceum.com/wp-content/uploads/2026/08/SFL_main_bg.mp4"
            type="video/mp4"
          />
          <source
            src="https://www.sflyceum.com/wp-content/uploads/2026/08/SFL_main_bg.mp4"
            type="video/mp4"
          />
        </video>

        {/* Легке напівпрозоре затемнення, крізь яке чітко просвічується відео */}
        <div className="absolute inset-0 bg-slate-900/30 z-10 pointer-events-none" />

        {/* Центральний контейнер: заголовок + сітка 3 напівпрозорих скляних карток поверх відео */}
        <div className="relative z-20 flex-1 flex flex-col justify-center w-full max-w-7xl mx-auto my-auto py-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-medium text-white mb-2.5 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#FA6B03] animate-pulse" />
                {/* <span>
                  {homeData.hero?.badge ||
                    'Приватний заклад загальної середньої освіти • Біла Церква'}
                </span>*/}
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                {homeData.hero?.title || 'Останні новини та події ліцею'}
              </h1>
            </div>

            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/35 text-white text-xs sm:text-sm font-semibold transition-all self-start md:self-auto shrink-0 shadow-xs"
            >
              <Facebook className="w-4 h-4 text-white" />
              <span>Усі дописи у Facebook</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Сітка 3 напівпрозорих скляних карток поверх відео */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {posts.map((post) => (
              <article
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="group cursor-pointer bg-white/15 hover:bg-white/25 backdrop-blur-md rounded-2xl border border-white/30 hover:border-white/50 overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col text-white"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900/20">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    onError={(e) => handleImageFallback(e, post.fallbackImage)}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-900/45 to-transparent" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-xs ${
                        post.tagClass || 'bg-[#402872] text-white'
                      }`}
                    >
                      {post.tag}
                    </span>
                    <span
                      className="w-7 h-7 rounded-full bg-white/90 text-[#1877F2] flex items-center justify-center shadow-xs"
                      title="Допис з Facebook"
                    >
                      <Facebook className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between bg-slate-900/25">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-white group-hover:text-[#FA6B03] transition-colors leading-snug drop-shadow-xs">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 text-xs sm:text-sm text-white/90 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white group-hover:text-[#FA6B03] transition-colors">
                      <span>Читати повністю</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Блок швидкої навігації по розділах ліцею */}
      <section className="bg-white py-14 sm:py-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to="/education"
              className="group p-6 rounded-2xl bg-[#F8F9FB] border border-slate-200/70 hover:border-[#402872]/40 transition-all flex items-start justify-between gap-4"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#402872]/10 text-[#402872] flex items-center justify-center mb-4">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#402872] transition-colors">
                  Освітній процес
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Навчальні програми, накази про зарахування та документи ліцею.
                </p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#FA6B03] shrink-0" />
            </Link>

            <Link
              to="/teaching-staff"
              className="group p-6 rounded-2xl bg-[#F8F9FB] border border-slate-200/70 hover:border-[#00828F]/40 transition-all flex items-start justify-between gap-4"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#00828F]/10 text-[#00828F] flex items-center justify-center mb-4">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#00828F] transition-colors">
                  Педагогічний колектив
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Познайомтеся з директором та командою вчителів-наставників ліцею.
                </p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#FA6B03] shrink-0" />
            </Link>

            <Link
              to="/contacts"
              className="group p-6 rounded-2xl bg-[#F8F9FB] border border-slate-200/70 hover:border-[#FA6B03]/40 transition-all flex items-start justify-between gap-4"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#FA6B03]/10 text-[#FA6B03] flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#FA6B03] transition-colors">
                  Контакти та локація
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  {config.contacts.address} • {config.contacts.phone}
                </p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#FA6B03] shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* Модальне вікно повного тексту новини */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 backdrop-blur-xs p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              aria-label="Закрити"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-slate-800 flex items-center justify-center shadow-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto">
              <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  onError={(e) => handleImageFallback(e, selectedPost.fallbackImage)}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#402872]/10 text-[#402872] text-xs font-semibold">
                    {selectedPost.tag}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {selectedPost.date}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug mb-4">
                  {selectedPost.title}
                </h3>

                <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                  {(selectedPost.paragraphs || [selectedPost.excerpt]).map(
                    (paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    )
                  )}
                </div>

                <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={selectedPost.url || facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1877F2] hover:underline"
                  >
                    <Facebook className="w-4 h-4" />
                    <span>Переглянути оригінал у Facebook</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#402872] hover:bg-[#2d1b52] text-white text-sm font-semibold transition-colors"
                  >
                    Закрити
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
