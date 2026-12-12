import siteConfig from '../data/siteConfig.json';
import pagesData from '../data/pagesData.json';

const DATA_SOURCE = import.meta.env.VITE_DATA_SOURCE || 'mock';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const FACEBOOK_FEED_URL = import.meta.env.VITE_FACEBOOK_FEED_URL || '';

async function request(endpoint, fallbackData) {
  if (DATA_SOURCE === 'api' && API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    return response.json();
  }
  return Promise.resolve(fallbackData);
}

export const lyceumApi = {
  getSiteConfig: () => request('/site-config', siteConfig),
  getHomeData: () => request('/pages/home', pagesData.home),
  getCertificationList: () => request('/certification/2026', pagesData.certification2026),
  getPageContent: (slug) => request(`/pages/${slug}`, pagesData.placeholders?.[slug] || null),
  getNews: () => request('/news', pagesData.home?.hero?.latestNews || []),
  getStaff: () => request('/staff', pagesData.staff),

  // Повертає Топ-3 новини для головної сторінки (з JSON-фіду Facebook або локальних даних)
  getLatestFacebookPosts: async () => {
    const fallbackPosts = pagesData.home?.hero?.latestNews || [];

    if (FACEBOOK_FEED_URL) {
      try {
        const res = await fetch(FACEBOOK_FEED_URL);
        if (res.ok) {
          const feed = await res.json();
          const items = Array.isArray(feed.items) ? feed.items.slice(0, 3) : [];
          if (items.length > 0) {
            return items.map((item, idx) => {
              const rawText = item.content_text || item.title || '';
              const lines = rawText
                .split('\n')
                .map((l) => l.trim())
                .filter(Boolean);
              return {
                id: item.id || idx + 1,
                tag: 'Новини Facebook',
                tagClass: idx === 0 ? 'bg-[#FA6B03] text-white' : 'bg-[#00828F] text-white',
                date: item.date_published
                  ? new Date(item.date_published).toLocaleDateString('uk-UA')
                  : 'Нещодавно у Facebook',
                title: lines[0] || 'Новина ліцею',
                excerpt: lines.slice(1).join(' ') || rawText,
                paragraphs: lines.length > 0 ? lines : [rawText],
                image:
                  item.image ||
                  'https://placehold.co/800x520/402872/FFFFFF?text=Schreiber+Family+Lyceum',
                fallbackImage:
                  'https://placehold.co/800x520/402872/FFFFFF?text=Schreiber+Family+Lyceum',
                url: item.url || pagesData.home?.hero?.facebookUrl,
              };
            });
          }
        }
      } catch (err) {
        console.warn('[Facebook Feed] Використовуємо локальні новини:', err);
      }
    }

    return fallbackPosts;
  },

  sendContactForm: async (payload) => {
    if (DATA_SOURCE === 'api' && API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error('Не вдалося відправити повідомлення');
      return response.json();
    }

    await new Promise((r) => setTimeout(r, 600));
    console.info('[Mock API] Contact form payload:', payload);
    return { success: true, message: 'Дякуємо! Ваше повідомлення прийнято.' };
  },

  searchSite: async (query) => {
    if (!query || !query.trim()) return [];
    if (DATA_SOURCE === 'api' && API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/search?q=${encodeURIComponent(query)}`);
      return response.json();
    }

    const q = query.toLowerCase().trim();
    const results = [];

    // Пошук по останніх новинах з головної
    pagesData.home?.hero?.latestNews?.forEach((post) => {
      if (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q)
      ) {
        results.push({
          title: post.title,
          snippet: `${post.tag} — Новини ліцею`,
          path: '/',
        });
      }
    });

    // Пошук по директору та педагогам
    if (pagesData.staff) {
      const people = [pagesData.staff.director, ...(pagesData.staff.members || [])].filter(Boolean);
      people.forEach((person) => {
        if (
          person.fullName.toLowerCase().includes(q) ||
          person.position.toLowerCase().includes(q) ||
          (person.tags && person.tags.some((tag) => tag.toLowerCase().includes(q)))
        ) {
          results.push({
            title: person.fullName,
            snippet: `${person.position} — Педагогічний колектив`,
            path: '/teaching-staff',
          });
        }
      });
    }

    // Пошук по атестації
    pagesData.certification2026?.teachers?.forEach((t) => {
      if (
        t.fullName.toLowerCase().includes(q) ||
        t.position.toLowerCase().includes(q) ||
        t.goals.some((g) => g.toLowerCase().includes(q))
      ) {
        results.push({
          title: t.fullName,
          snippet: `${t.position} — Атестація педпрацівників 2026 р.`,
          path: '/certification-2026',
        });
      }
    });

    const staticPages = [
      { title: 'Про Ліцей', snippet: 'Інформація про Білоцерківський корпоративний ліцей родини Шрайбер', path: '/about' },
      { title: 'Освітній процес', snippet: 'Організація навчання, накази та документи', path: '/education' },
      { title: 'Педагогічний колектив', snippet: 'Директор та викладачі ліцею', path: '/teaching-staff' },
      { title: 'Контакти', snippet: `${siteConfig.contacts.address}, ${siteConfig.contacts.phone}`, path: '/contacts' },
      { title: 'Атестація педпрацівників 2026 р.', snippet: pagesData.certification2026.subtitle, path: '/certification-2026' },
    ];

    staticPages.forEach((p) => {
      if (p.title.toLowerCase().includes(q) || p.snippet.toLowerCase().includes(q)) {
        results.push(p);
      }
    });

    return results;
  },
};
