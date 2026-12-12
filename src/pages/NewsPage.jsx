import React, { useEffect, useState } from 'react';
import {
  Facebook,
  ArrowUpRight,
  Calendar,
  Newspaper,
  X,
  ExternalLink,
} from 'lucide-react';
import { lyceumApi } from '../services/api';

export function NewsPage({ config }) {
  const [posts, setPosts] = useState([]);
  const [activeTag, setActiveTag] = useState('all');
  const [selectedPost, setSelectedPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    lyceumApi
      .getLatestFacebookPosts()
      .then((data) => {
        setPosts(Array.isArray(data) ? data : []);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const facebookUrl =
    config?.social?.facebook ||
    'https://www.facebook.com/profile.php?id=61579996169858';

  const tags = ['all', ...Array.from(new Set(posts.map((p) => p.tag).filter(Boolean)))];

  const filteredPosts =
    activeTag === 'all' ? posts : posts.filter((p) => p.tag === activeTag);

  const handleImageFallback = (e, fallbackUrl) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src =
      fallbackUrl ||
      'https://placehold.co/800x520/402872/FFFFFF?text=Schreiber+Family+Lyceum';
  };

  return (
    <div className="bg-white flex-1">
      {/* Шапка розділу новин */}
      <section className="relative overflow-hidden bg-[#F8F9FB] border-b border-slate-200/70 pt-10 pb-12 sm:pt-14 sm:pb-14">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#402872]/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 w-80 h-80 rounded-full bg-[#00828F]/10 blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#402872]/10 text-[#402872] text-xs font-semibold uppercase tracking-wider mb-4">
                <Newspaper className="w-3.5 h-3.5" />
                <span>Життя ліцею у подіях</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
                Новини та події
              </h1>
              <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-2xl">
                Перемоги наших учнів, міжнародні освітні проєкти та шкільні ініціативи з офіційної сторінки ліцею.
              </p>
            </div>

            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#402872] hover:bg-[#2d1b52] text-white text-sm font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              <Facebook className="w-4 h-4" />
              <span>Сторінка у Facebook</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Фільтри за рубриками */}
          {tags.length > 1 && (
            <div className="mt-8 flex flex-wrap items-center gap-2">
              {tags.map((tag) => {
                const isActive = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(tag)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#402872] text-white shadow-sm'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-[#402872]/40 hover:text-[#402872]'
                    }`}
                  >
                    {tag === 'all' ? 'Усі новини' : tag}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Стрічка новин (горизонтальні картки у форматі фіду) */}
      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="py-16 text-center text-slate-500">
              Завантаження стрічки новин...
            </div>
          ) : (
            <div className="space-y-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className="group cursor-pointer bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg hover:border-[#402872]/30 transition-all duration-300 grid grid-cols-1 md:grid-cols-12"
                >
                  {/* Фото новини зліва */}
                  <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto md:min-h-[260px] bg-slate-100 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      onError={(e) => handleImageFallback(e, post.fallbackImage)}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute top-3.5 left-3.5">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold shadow-xs ${
                          post.tagClass || 'bg-[#402872] text-white'
                        }`}
                      >
                        {post.tag}
                      </span>
                    </div>
                  </div>

                  {/* Текстова частина стрічки справа */}
                  <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-2.5">
                        <Calendar className="w-3.5 h-3.5 text-[#00828F]" />
                        <span>{post.date}</span>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-[#402872] transition-colors leading-snug">
                        {post.title}
                      </h2>

                      <div className="mt-3 space-y-2 text-sm sm:text-base text-slate-600 leading-relaxed line-clamp-3">
                        <p>{post.excerpt}</p>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#402872] group-hover:text-[#FA6B03] transition-colors">
                        <span>Читати допис повністю</span>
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
