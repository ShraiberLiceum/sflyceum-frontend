import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Facebook,
  ArrowUpRight,
  BookOpen,
  Users,
  MapPin,
  X,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { lyceumApi } from '../services/api';
import { BASE_NEWS } from '../data/newsData';
import bullyingQrCode from '../img/img.png';
import bullyingStopSign from '../img/bullying-stop-sign.svg';

export function HomePage({ config }) {
  const { lang, t } = useLanguage();
  const [selectedPost, setSelectedPost] = useState(null);
  const [bullyingModalOpen, setBullyingModalOpen] = useState(false);
  const [posts, setPosts] = useState(() => (BASE_NEWS[lang] || BASE_NEWS.uk).slice(0, 3));

  useEffect(() => {
    let active = true;
    const initialForLang = (BASE_NEWS[lang] || BASE_NEWS.uk).slice(0, 3);
    setPosts(initialForLang);

    lyceumApi.getNews(lang).then((data) => {
      if (active && Array.isArray(data) && data.length > 0) {
        setPosts(data.slice(0, 3));
      }
    });
    return () => {
      active = false;
    };
  }, [lang]);

  const socials = config?.socials || config?.socialLinks || {
    facebook: 'https://www.facebook.com/profile.php?id=61579996169858',
  };
  const phone = config?.contacts?.phone || '+38 093 748 88 49';

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setSelectedPost(null);
        setBullyingModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="flex flex-col">
      {/* 1. Повноекранний Hero-блок з відео та Топ-3 новин поверх прозорого скла */}
      <section
        id="hero"
        className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-slate-900/80 text-white pt-28 md:pt-32 pb-10 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `url('${config?.heroPosterUrl || 'https://sflyceum.com/wp-content/uploads/2025/04/SFL.jpg'}'), url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={config?.heroPosterUrl || 'https://sflyceum.com/wp-content/uploads/2025/04/SFL.jpg'}
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source
            src={config?.heroVideoUrl || 'https://sflyceum.com/wp-content/uploads/2026/08/SFL_main_bg.mp4'}
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-slate-900/30 z-10 pointer-events-none" />

        <div className="relative z-20 flex-1 flex flex-col justify-center w-full max-w-7xl mx-auto my-auto py-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
              {t('home.newsHeading')}
            </h1>

            <Link
              to="/news"
              className="btn-glass self-start md:self-auto"
            >
              <Facebook className="w-4 h-4 text-white" />
              <span>{t('home.allFbPosts')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {posts.map((post) => (
              <article
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="card-glass flex flex-col overflow-hidden group"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900/20">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = post.fallbackImage || 'https://placehold.co/800x520/402872/FFFFFF?text=Lyceum+News';
                    }}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-900/45 to-transparent" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-xs ${post.tagColor || post.tagClass || 'bg-[#402872] text-white'}`}>
                      {post.tag}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-white/90 text-[#1877F2] flex items-center justify-center shadow-xs">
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

                  <div className="mt-4 pt-3.5 border-t border-white/15 flex items-center justify-between text-xs">
                    <span className="text-white/70 font-medium">{post.date}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-white group-hover:text-[#FA6B03] transition-colors">
                      <span>{t('home.readMore')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 2. Швидкі навігаційні блоки */}
        <div className="relative z-20 w-full max-w-7xl mx-auto pt-6 border-t border-white/20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <Link
              to="/education"
              className="group p-4 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 hover:border-white/45 transition-all flex items-center justify-between shadow-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FA6B03] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white group-hover:text-[#FA6B03] transition-colors">
                    {t('home.eduTitle')}
                  </h3>
                  <p className="text-xs text-white/80 line-clamp-1">
                    {t('home.eduDesc')}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-white/70 group-hover:text-[#FA6B03] shrink-0" />
            </Link>

            <Link
              to="/teaching-staff"
              className="group p-4 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 hover:border-white/45 transition-all flex items-center justify-between shadow-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#00828F] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white group-hover:text-[#00828F] transition-colors">
                    {t('home.staffTitle')}
                  </h3>
                  <p className="text-xs text-white/80 line-clamp-1">
                    {t('home.staffDesc')}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-white/70 group-hover:text-[#00828F] shrink-0" />
            </Link>

            <Link
              to="/contacts"
              className="group p-4 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 hover:border-white/45 transition-all flex items-center justify-between sm:col-span-2 lg:col-span-1 shadow-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#402872] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm text-white group-hover:text-amber-300 transition-colors">
                    {t('home.contactsTitle')}
                  </h3>
                  <p className="text-xs text-white/80 truncate">
                    {t('contacts.addressValue')} • <span dir="ltr">{phone}</span>
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-white/70 group-hover:text-amber-300 shrink-0" />
            </Link>

            <button
              type="button"
              onClick={() => setBullyingModalOpen(true)}
              className="group p-4 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 hover:border-white/45 transition-all flex items-center justify-between text-left shadow-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white text-white flex items-center justify-center shrink-0 shadow-xs">
                  <img src={bullyingStopSign} alt="" className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white group-hover:text-[#00828F] transition-colors">
                    Стоп булінг
                  </h3>
                  <p className="text-xs text-white/80 line-clamp-1">
                    Повідомити про булінг
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-white/70 group-hover:text-[#00828F] shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {/* Плаваючий віджет швидкого доступу до адмінки для демо */}
      <div className="fixed bottom-4 right-4 z-40 hidden sm:flex items-center gap-2.5 bg-slate-900/90 hover:bg-slate-900 backdrop-blur-md text-white text-xs px-3.5 py-2 rounded-2xl shadow-xl border border-white/10 transition-all">
        <span className="inline-flex items-center gap-1 text-[#FA6B03] font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Демо:</span>
        </span>
        <Link to="/admin" className="hover:text-amber-300 font-semibold underline underline-offset-2 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          <span>Адмінка</span>
        </Link>
        <span className="text-slate-600">•</span>
        <Link to="/teacher-onboarding" className="hover:text-cyan-300 font-semibold underline underline-offset-2">
          Онбординг
        </Link>
      </div>

      {/* Модальне вікно повного тексту посту */}
      {selectedPost && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              aria-label={t('home.close')}
              className="modal-close-btn"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto">
              <div className="aspect-[16/10] w-full bg-slate-900/20 overflow-hidden">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = selectedPost.fallbackImage || 'https://placehold.co/800x520/402872/FFFFFF?text=Lyceum+News';
                  }}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${selectedPost.tagColor || selectedPost.tagClass || 'bg-[#402872] text-white'}`}>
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
                  {(selectedPost.paragraphs || [selectedPost.excerpt]).map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={selectedPost.url || socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1877F2] hover:underline"
                  >
                    <Facebook className="w-4 h-4" />
                    <span>{t('home.viewOnFacebook')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    className="btn-primary"
                  >
                    {t('home.close')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {bullyingModalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setBullyingModalOpen(false)}
        >
          <div
            className="modal-container max-w-xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bullying-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setBullyingModalOpen(false)}
              aria-label="Закрити вікно"
              className="modal-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="overflow-y-auto p-6 sm:p-8 text-center">
              <img
                src={bullyingQrCode}
                alt="QR-код для подання скарги на булінг"
                className="mx-auto max-h-[60vh] max-w-full object-contain rounded-xl"
              />
              <h2
                id="bullying-modal-title"
                className="mt-5 text-lg sm:text-xl font-bold text-slate-900"
              >
                Відскануйте, щоб подати скаргу
              </h2>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
