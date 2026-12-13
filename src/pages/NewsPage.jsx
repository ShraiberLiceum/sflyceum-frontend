import React, { useEffect, useState } from 'react';
import {
  Facebook,
  ArrowUpRight,
  Calendar,
  Newspaper,
  X,
  ExternalLink,
  Search,
  Sparkles,
} from 'lucide-react';
import { lyceumApi } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { BASE_NEWS } from '../data/newsData';

export function NewsPage({ config }) {
  const { lang, t } = useLanguage();
  const [posts, setPosts] = useState(() => BASE_NEWS[lang] || BASE_NEWS.uk);
  const [activeTag, setActiveTag] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setActiveTag('all');
    setSearchQuery('');
    setPosts(BASE_NEWS[lang] || BASE_NEWS.uk);

    let active = true;
    lyceumApi
      .getNews(lang)
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setPosts(data);
        }
      })
      .catch((err) => {
        console.error('[NewsPage] Failed to load news:', err);
      });

    return () => {
      active = false;
    };
  }, [lang]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const facebookUrl =
    config?.socials?.facebook ||
    config?.socialLinks?.facebook ||
    config?.social?.facebook ||
    'https://www.facebook.com/profile.php?id=61579996169858';

  const tags = ['all', ...Array.from(new Set(posts.map((p) => p.tag).filter(Boolean)))];

  const filteredPosts = posts.filter((p) => {
    const matchesTag = activeTag === 'all' || p.tag === activeTag;
    const q = searchQuery.toLowerCase().trim();
    if (!q) return matchesTag;
    const matchesSearch =
      (p.title && p.title.toLowerCase().includes(q)) ||
      (p.excerpt && p.excerpt.toLowerCase().includes(q)) ||
      (p.tag && p.tag.toLowerCase().includes(q)) ||
      (Array.isArray(p.paragraphs) && p.paragraphs.some((para) => para.toLowerCase().includes(q)));
    return matchesTag && matchesSearch;
  });

  const handleImageFallback = (e, fallbackUrl) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src =
      fallbackUrl ||
      'https://placehold.co/800x520/402872/FFFFFF?text=Schreiber+Family+Lyceum';
  };

  return (
    <div className="bg-white flex-1 flex flex-col">
      {/* 1. Hero Секція Новин */}
      <section className="relative overflow-hidden bg-[#F8F9FB] border-b border-slate-200/70 pt-10 pb-12 sm:pt-14 sm:pb-14">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#402872]/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 w-80 h-80 rounded-full bg-[#00828F]/10 blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#402872]/10 text-[#402872] text-xs font-semibold uppercase tracking-wider mb-4">
                <Newspaper className="w-3.5 h-3.5" />
                <span>{t('news.badge')}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
                {t('news.title')}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                {t('news.subtitle')}
              </p>
            </div>

            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#402872] hover:bg-[#2d1b52] text-white text-sm font-semibold transition-all shrink-0 self-start md:self-auto shadow-xs"
            >
              <Facebook className="w-4 h-4" />
              <span>{t('news.fbPageBtn')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Панель пошуку та фільтрації за тегами */}
          <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Пошук */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('news.searchPlaceholder')}
                className="w-full bg-white border border-slate-200 rounded-xl ps-10 pe-9 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#402872]/20 focus:border-[#402872] transition-all shadow-2xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-lg"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Лічильник */}
            <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#FA6B03]" />
              <span>
                {t('news.totalCount')}: <strong>{filteredPosts.length}</strong>
              </span>
            </div>
          </div>

          {/* Теги фільтрації */}
          {tags.length > 1 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {tags.map((tag) => {
                const isActive = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(tag)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#402872] text-white shadow-xs'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-[#402872]/40 hover:text-[#402872]'
                    }`}
                  >
                    {tag === 'all' ? t('news.allFilter') : tag}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 2. Стрічка Новин (News Feed) */}
      <section className="py-12 sm:py-16 flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="py-20 text-center text-slate-500 font-medium">
              <div className="w-8 h-8 border-2 border-[#402872] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <span>{t('news.loading')}</span>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="py-16 text-center bg-slate-50 rounded-3xl border border-slate-200/80 p-8">
              <Newspaper className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600 font-semibold">{t('news.noResults')}</p>
              {(searchQuery || activeTag !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTag('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold transition-colors"
                >
                  {t('news.allFilter')}
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className="group cursor-pointer bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#402872]/30 transition-all duration-300 grid grid-cols-1 md:grid-cols-12"
                >
                  <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto md:min-h-[260px] bg-slate-100 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      onError={(e) => handleImageFallback(e, post.fallbackImage)}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute top-3.5 start-3.5">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold shadow-xs ${
                          post.tagColor || post.tagClass || 'bg-[#402872] text-white'
                        }`}
                      >
                        {post.tag}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-2.5">
                        <Calendar className="w-3.5 h-3.5 text-[#00828F]" />
                        <span>{post.date}</span>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-[#402872] transition-colors leading-snug">
                        {post.title}
                      </h2>

                      <div className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed line-clamp-3">
                        <p>{post.excerpt}</p>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#402872] group-hover:text-[#FA6B03] transition-colors">
                        <span>{t('news.readFull')}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>

                      <a
                        href={post.url || facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1877F2] hover:underline"
                      >
                        <Facebook className="w-3.5 h-3.5" />
                        <span>Facebook</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Модальне вікно повного перегляду новини */}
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
              aria-label={t('home.close')}
              className="absolute top-4 end-4 z-10 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-slate-800 flex items-center justify-center shadow-md transition-colors cursor-pointer"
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
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      selectedPost.tagColor || selectedPost.tagClass || 'bg-[#402872] text-white'
                    }`}
                  >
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
                    <span>{t('home.viewOnFacebook') || t('home.viewOriginalFb') || 'Facebook'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#402872] hover:bg-[#2d1b52] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {t('home.close')}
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
