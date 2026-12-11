import siteConfig from '../data/siteConfig.json';
import pagesData from '../data/pagesData.json';

const DATA_SOURCE = import.meta.env.VITE_DATA_SOURCE || 'mock';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

/**
 * Універсальний клієнт для отримання даних.
 * Зараз працює з локальними JSON (експортованими з WordPress).
 * Коли буде готовий бекенд: встановіть VITE_DATA_SOURCE=api у .env
 */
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
  // Імітація асинхронного запиту для плавної сумісності з майбутнім API
  return Promise.resolve(fallbackData);
}

export const lyceumApi = {
  getSiteConfig: () => request('/site-config', siteConfig),
  getHomeData: () => request('/pages/home', pagesData.home),
  getCertificationList: () => request('/certification/2026', pagesData.certification2026),
  getPageContent: (slug) => request(`/pages/${slug}`, pagesData.placeholders[slug] || null),
  getNews: () => request('/news', pagesData.placeholders.news.items),
  getStaff: () => request('/staff', pagesData.staff),

  /**
   * Відправка форми зворотного зв'язку зі сторінки Контакти
   */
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

    // Fallback для статичного хостингу (GitHub Pages) до підключення бекенду:
    // імітуємо успішну відправку або відкриваємо mailto за потреби
    await new Promise((r) => setTimeout(r, 600));
    console.info('[Mock API] Contact form payload:', payload);
    return { success: true, message: 'Дякуємо! Ваше повідомлення прийнято.' };
  },

  /**
   * Локальний пошук по контенту сайту (коли з'явиться бекенд — переключиться на GET /search?q=...)
   */
  searchSite: async (query) => {
    if (!query || !query.trim()) return [];
    if (DATA_SOURCE === 'api' && API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/search?q=${encodeURIComponent(query)}`);
      return response.json();
    }

    const q = query.toLowerCase().trim();
    const results = [];

    // Пошук по атестації педагогів
    pagesData.certification2026.teachers.forEach((t) => {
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

    // Пошук по сторінках та документах
    const staticPages = [
      { title: 'Про Ліцей', snippet: 'Інформація про Білоцерківський корпоративний ліцей родини Шрайбер', path: '/about' },
      { title: 'Освітній процес', snippet: 'Організація навчання, накази та документи', path: '/education' },
      { title: 'Контакти', snippet: `${siteConfig.contacts.address}, ${siteConfig.contacts.phone}`, path: '/contacts' },
      { title: 'Атестація педпрацівників 2026 р.', snippet: pagesData.certification2026.subtitle, path: '/certification-2026' },
    ];
    const allPeople = [pagesData.staff.director, ...pagesData.staff.members];
    allPeople.forEach((person) => {
      if (
        person.fullName.toLowerCase().includes(q) ||
        person.position.toLowerCase().includes(q) ||
        person.tags.some((tag) => tag.toLowerCase().includes(q))
      ) {
        results.push({
          title: person.fullName,
          snippet: `${person.position} — Педагогічний колектив`,
          path: '/teaching-staff',
        });
      }
    });
    staticPages.forEach((p) => {
      if (p.title.toLowerCase().includes(q) || p.snippet.toLowerCase().includes(q)) {
        results.push(p);
      }
    });

    return results;
  }
};
