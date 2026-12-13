import siteConfig from '../data/siteConfig.json';
import pagesData from '../data/pagesData.json';
import { adminStore, localizeNewsItem, localizeStaffMember } from './adminStore';
import { BASE_NEWS } from '../data/newsData';

const DATA_SOURCE = import.meta.env.VITE_DATA_SOURCE || 'mock';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const FACEBOOK_FEED_URL = import.meta.env.VITE_FACEBOOK_FEED_URL || '';

function getLangData(lang = 'uk') {
  return pagesData[lang] || pagesData.uk;
}

async function request(endpoint, fallbackData, options = {}) {
  if (DATA_SOURCE === 'api' && API_BASE_URL) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
        ...options,
      });
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      return response.json();
    } catch (err) {
      console.warn(`[lyceumApi] Request to ${endpoint} failed, using local fallback stub:`, err);
    }
  }
  if (options.method && options.method !== 'GET') {
    await new Promise((r) => setTimeout(r, 200));
  }
  return Promise.resolve(fallbackData);
}

export const lyceumApi = {
  getSiteConfig: () => request('/site-config', siteConfig),

  getHomeData: (lang = 'uk') => {
    const base = getLangData(lang).home;
    const storedNews = adminStore.getStoredNews();
    if (storedNews && storedNews.length > 0) {
      return Promise.resolve({
        ...base,
        hero: {
          ...(base?.hero || {}),
          latestNews: storedNews.map((n) => localizeNewsItem(n, lang)),
        },
      });
    }
    const defaultNews = (BASE_NEWS[lang] || base?.hero?.latestNews || BASE_NEWS.uk).map((n) =>
      localizeNewsItem(n, lang)
    );
    return request(`/pages/home?lang=${lang}`, {
      ...base,
      hero: {
        ...(base?.hero || {}),
        latestNews: defaultNews,
      },
    });
  },

  getCertificationList: (lang = 'uk') =>
    request(`/certification/2026?lang=${lang}`, getLangData(lang).certification2026),

  getPageContent: (slug, lang = 'uk') => {
    if (slug === 'education') {
      const edu = adminStore.getEducationData(lang);
      return request(`/pages/education?lang=${lang}`, edu);
    }
    return request(`/pages/${slug}?lang=${lang}`, getLangData(lang).placeholders?.[slug] || null);
  },

  // === ARTICLES / NEWS STUBS ===
  getNews: (lang = 'uk') => {
    const defaultNews = (BASE_NEWS[lang] || BASE_NEWS.uk).map((item) =>
      localizeNewsItem(item, lang)
    );
    const storedNews = adminStore.getStoredNews();
    if (storedNews && storedNews.length > 0) {
      return request(`/news?lang=${lang}`, storedNews.map((n) => localizeNewsItem(n, lang)));
    }
    return request(`/news?lang=${lang}`, defaultNews);
  },

  saveNewsItem: async (newsItem) => {
    const updatedList = adminStore.saveNewsItem(newsItem);
    return request('/news', { success: true, item: newsItem, list: updatedList }, {
      method: 'POST',
      body: JSON.stringify(newsItem),
    });
  },

  deleteNewsItem: async (id) => {
    const updatedList = adminStore.deleteNewsItem(id);
    return request(`/news/${id}`, { success: true, id, list: updatedList }, {
      method: 'DELETE',
    });
  },

  // === STAFF / TEACHERS STUBS ===
  getStaff: (lang = 'uk') => {
    const baseStaff = getLangData(lang).staff;
    const storedStaff = adminStore.getStaffData();

    if (lang === 'uk' && storedStaff) {
      return request(`/staff?lang=${lang}`, storedStaff);
    }

    if (storedStaff && Array.isArray(storedStaff.members)) {
      const baseMemberIds = new Set((baseStaff?.members || []).map((m) => m.id));
      const customMembers = storedStaff.members.filter((m) => !baseMemberIds.has(m.id));
      const localizedCustomMembers = customMembers.map((m) => localizeStaffMember(m, lang));
      const combined = {
        ...baseStaff,
        members: [...(baseStaff?.members || []), ...localizedCustomMembers],
      };
      return request(`/staff?lang=${lang}`, combined);
    }

    return request(`/staff?lang=${lang}`, baseStaff);
  },

  saveTeacher: async (teacherData) => {
    const updatedStaff = adminStore.saveTeacher(teacherData);
    return request('/staff', { success: true, teacher: teacherData, staff: updatedStaff }, {
      method: 'POST',
      body: JSON.stringify(teacherData),
    });
  },

  deleteTeacher: async (id) => {
    const updatedStaff = adminStore.deleteTeacher(id);
    return request(`/staff/${id}`, { success: true, id, staff: updatedStaff }, {
      method: 'DELETE',
    });
  },

  // === ONBOARDING & INVITES STUBS ===
  getInvites: async () => {
    return request('/invites', adminStore.getInvites());
  },

  createInvite: async (email, fullName = '') => {
    const invite = adminStore.createInvite(email, fullName);
    return request('/invites', { success: true, invite }, {
      method: 'POST',
      body: JSON.stringify({ email, fullName }),
    });
  },

  getInviteByToken: async (token) => {
    const invite = adminStore.getInviteByToken(token);
    return request(`/invites/${token}`, invite);
  },

  completeTeacherOnboarding: async (token, teacherData) => {
    const result = adminStore.completeInvite(token, teacherData);
    return request('/onboarding/complete', { success: true, ...result }, {
      method: 'POST',
      body: JSON.stringify({ token, teacherData }),
    });
  },

  deleteInvite: async (id) => {
    const list = adminStore.deleteInvite(id);
    return request(`/invites/${id}`, { success: true, list }, {
      method: 'DELETE',
    });
  },

  // === EDUCATION / STUDY MATERIALS STUBS ===
  getEducationData: async (lang = 'uk') => {
    const edu = adminStore.getEducationData(lang);
    return request(`/education?lang=${lang}`, edu);
  },

  saveEducationSection: async (section) => {
    const updatedData = adminStore.saveEducationSection(section);
    return request('/education/sections', { success: true, section, data: updatedData }, {
      method: 'POST',
      body: JSON.stringify(section),
    });
  },

  deleteEducationSection: async (sectionId) => {
    const updatedData = adminStore.deleteEducationSection(sectionId);
    return request(`/education/sections/${sectionId}`, { success: true, sectionId, data: updatedData }, {
      method: 'DELETE',
    });
  },

  addEducationAttachment: async (sectionId, attachment) => {
    const updatedData = adminStore.addAttachmentToSection(sectionId, attachment);
    return request(`/education/sections/${sectionId}/attachments`, { success: true, attachment, data: updatedData }, {
      method: 'POST',
      body: JSON.stringify(attachment),
    });
  },

  deleteEducationAttachment: async (sectionId, attachmentId) => {
    const updatedData = adminStore.deleteAttachment(sectionId, attachmentId);
    return request(`/education/sections/${sectionId}/attachments/${attachmentId}`, { success: true, attachmentId, data: updatedData }, {
      method: 'DELETE',
    });
  },

  // === FILE UPLOAD STUB ===
  uploadFile: async (file) => {
    await new Promise((r) => setTimeout(r, 400));
    console.info('[Mock API] File uploaded:', file.name, file.size);
    return {
      success: true,
      url: URL.createObjectURL(file),
      name: file.name,
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
    };
  },

  getLatestFacebookPosts: async (lang = 'uk') => {
    const storedNews = adminStore.getStoredNews();
    if (storedNews && storedNews.length > 0) {
      return storedNews.map((n) => localizeNewsItem(n, lang));
    }
    const defaultPosts = BASE_NEWS[lang] || BASE_NEWS.uk;

    if (FACEBOOK_FEED_URL) {
      try {
        const res = await fetch(FACEBOOK_FEED_URL);
        if (res.ok) {
          const feed = await res.json();
          const items = Array.isArray(feed.items) ? feed.items : [];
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
                tagColor: idx === 0 ? 'bg-[#FA6B03] text-white' : 'bg-[#00828F] text-white',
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
                url: item.url || getLangData(lang).home?.hero?.facebookUrl,
              };
            });
          }
        }
      } catch (err) {
        console.warn('[Facebook Feed] Using localized fallback news:', err);
      }
    }

    return defaultPosts;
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
    const storedNews = adminStore.getStoredNews();
    const newsForLang =
      storedNews && storedNews.length > 0
        ? storedNews.map((n) => localizeNewsItem(n, lang))
        : BASE_NEWS[lang] || data.home?.hero?.latestNews || [];

    newsForLang.forEach((post) => {
      if (
        post.title?.toLowerCase().includes(q) ||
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
