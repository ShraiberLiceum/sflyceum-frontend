import siteConfig from '../data/siteConfig.json';
import pagesData from '../data/pagesData.json';
import { adminStore } from './adminStore';

const DATA_SOURCE = import.meta.env.VITE_DATA_SOURCE || 'mock';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const FACEBOOK_FEED_URL = import.meta.env.VITE_FACEBOOK_FEED_URL || '';

function getLangData(lang = 'uk') {
  return pagesData[lang] || pagesData.uk;
}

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

  getHomeData: (lang = 'uk') => {
    const base = getLangData(lang).home;
    const adminNews = adminStore.getNews();
    if (adminNews && adminNews.length > 0) {
      return Promise.resolve({
        ...base,
        hero: {
          ...(base?.hero || {}),
          latestNews: adminNews
        }
      });
    }
    return request(`/pages/home?lang=${lang}`, base);
  },

  getCertificationList: (lang = 'uk') =>
    request(`/certification/2026?lang=${lang}`, getLangData(lang).certification2026),

  getPageContent: (slug, lang = 'uk') => {
    if (slug === 'education') {
      const edu = adminStore.getEducationData();
      return Promise.resolve(edu);
    }
    return request(`/pages/${slug}?lang=${lang}`, getLangData(lang).placeholders?.[slug] || null);
  },

  getNews: (lang = 'uk') => {
    const news = adminStore.getNews();
    return request(`/news?lang=${lang}`, news.length > 0 ? news : getLangData(lang).home?.hero?.latestNews || []);
  },

  getStaff: (lang = 'uk') => {
    const staff = adminStore.getStaffData();
    return request(`/staff?lang=${lang}`, staff || getLangData(lang).staff);
  },

  getLatestFacebookPosts: async (lang = 'uk') => {
    const adminNews = adminStore.getNews();
    if (adminNews && adminNews.length > 0) {
      return adminNews;
    }
    const langData = getLangData(lang);
    const fallbackPosts = langData.home?.hero?.latestNews || [];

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
                tag: 'Facebook',
                tagClass: idx === 0 ? 'bg-[#FA6B03] text-white' : 'bg-[#00828F] text-white',
                date: item.date_published
                  ? new Date(item.date_published).toLocaleDateString(
                      lang === 'he' ? 'he-IL' : lang === 'en' ? 'en-US' : 'uk-UA'
                    )
                  : 'Facebook',
                title: lines[0] || 'Lyceum News',
                excerpt: lines.slice(1).join(' ') || rawText,
                paragraphs: lines.length > 0 ? lines : [rawText],
                image:
                  item.image ||
                  'https://placehold.co/800x520/402872/FFFFFF?text=Schreiber+Family+Lyceum',
                fallbackImage:
                  'https://placehold.co/800x520/402872/FFFFFF?text=Schreiber+Family+Lyceum',
                url: item.url || langData.home?.hero?.facebookUrl,
              };
            });
          }
        }
      } catch (err) {
        console.warn('[Facebook Feed] Using localized fallback news:', err);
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
      if (!response.ok) throw new Error('Failed to send message');
      return response.json();
    }

    await new Promise((r) => setTimeout(r, 600));
    console.info('[Mock API] Contact form payload:', payload);
    return {
      success: true,
      message:
        payload.lang === 'he'
          ? 'תודה! פנייתך התקבלה בהצלחה.'
          : payload.lang === 'en'
          ? 'Thank you! Your message has been received.'
          : 'Дякуємо! Ваше повідомлення прийнято.',
    };
  },

  searchSite: async (query, lang = 'uk') => {
    if (!query || !query.trim()) return [];
    if (DATA_SOURCE === 'api' && API_BASE_URL) {
      const response = await fetch(
        `${API_BASE_URL}/search?q=${encodeURIComponent(query)}&lang=${lang}`
      );
      return response.json();
    }

    const q = query.toLowerCase().trim();
    const results = [];
    const data = getLangData(lang);
    const customNews = adminStore.getNews();

    (customNews.length > 0 ? customNews : data.home?.hero?.latestNews || []).forEach((post) => {
      if (
        post.title.toLowerCase().includes(q) ||
        post.excerpt?.toLowerCase().includes(q)
      ) {
        results.push({
          title: post.title,
          snippet: post.tag,
          path: '/news',
        });
      }
    });

    const staffData = adminStore.getStaffData() || data.staff;
    if (staffData) {
      const people = [staffData.director, ...(staffData.members || [])].filter(Boolean);
      people.forEach((person) => {
        if (
          person.fullName?.toLowerCase().includes(q) ||
          person.position?.toLowerCase().includes(q) ||
          (person.tags && person.tags.some((tag) => tag.toLowerCase().includes(q)))
        ) {
          results.push({
            title: person.fullName,
            snippet: `${person.position} — ${staffData.title}`,
            path: '/teaching-staff',
          });
        }
      });
    }

    data.certification2026?.teachers?.forEach((t) => {
      if (
        t.fullName.toLowerCase().includes(q) ||
        t.position.toLowerCase().includes(q) ||
        t.goals.some((g) => g.toLowerCase().includes(q))
      ) {
        results.push({
          title: t.fullName,
          snippet: `${t.position} — ${data.certification2026.title}`,
          path: '/certification-2026',
        });
      }
    });

    return results;
  },
};
