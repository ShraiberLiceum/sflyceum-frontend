import siteConfig from '../data/siteConfig.json';
import pagesData from '../data/pagesData.json';
import { BASE_NEWS } from '../data/newsData';

const STORAGE_KEYS = {
  NEWS: 'sflyceum_admin_news',
  STAFF: 'sflyceum_admin_staff',
  INVITES: 'sflyceum_admin_teacher_invites',
  EDUCATION: 'sflyceum_admin_education',
  SETTINGS: 'sflyceum_admin_settings',
};

export const DEFAULT_STAFF_CATEGORIES = [
  { id: 'all', label: 'Усі педагоги' },
  { id: 'languages', label: 'Мови та література' },
  { id: 'exact', label: 'Точні науки, математика та інформатика' },
  { id: 'stem', label: 'STEM та природничі науки' },
  { id: 'humanities', label: 'Суспільні та гуманітарні науки' },
  { id: 'primary', label: 'Початкова школа та дошкілля' },
  { id: 'arts', label: 'Мистецтво та естетика' },
  { id: 'sport', label: "Спорт та здоров'я" }
];

// Default initial data helpers
function getInitialNews(lang = 'uk') {
  const base = BASE_NEWS[lang] || BASE_NEWS.uk || pagesData[lang]?.home?.hero?.latestNews || [];
  return base.map((item) => localizeNewsItem(item, lang));
}

function getInitialStaff() {
  const staff = pagesData.uk?.staff || {
    title: 'Педагогічний колектив',
    subtitle: 'Команда наставників, які поєднують академічну глибину, сучасні технології та повагу до особистості кожної дитини.',
    director: null,
    categories: DEFAULT_STAFF_CATEGORIES,
    members: []
  };
  return {
    ...staff,
    categories: DEFAULT_STAFF_CATEGORIES
  };
}

function getInitialEducation() {
  return {
    title: 'Освітній процес',
    subtitle: 'Організація навчального простору, навчальні плани, розклад та освітні матеріали ліцею.',
    translations: {
      en: {
        title: 'Educational Process',
        subtitle: 'Organization of the learning environment, curricula, schedules, and lyceum educational resources.'
      },
      he: {
        title: 'תהליך הלימודים',
        subtitle: 'ארגון המרחב הלימודי, תוכניות לימודים, מערכת שעות וחומרי למידה של הליציאום.'
      }
    },
    sections: [
      {
        id: 'sec-1',
        title: 'Нормативні документи та регламент',
        description: 'Офіційні накази, положення про внутрішню систему забезпечення якості освіти та правила зарахування.',
        translations: {
          en: {
            title: 'Regulatory Documents and Policies',
            description: 'Official orders, internal educational quality assurance regulations, and enrollment rules.'
          },
          he: {
            title: 'מסמכים רגולטוריים ותקנון',
            description: 'צווים רשמיים, תקנות אבטחת איכות חינוכית פנימית וכללי הרשמה.'
          }
        },
        attachments: [
          {
            id: 'att-1',
            title: 'Наказ про зарахування до 1 класу 2026/2027 н.р.',
            type: 'pdf',
            size: '1.2 MB',
            date: '2026-05-15',
            url: 'https://sflyceum.com/wp-content/uploads/pdf/1class_sflyceum.PDF',
            translations: {
              en: { title: '1st Grade Enrollment Order 2026/2027' },
              he: { title: 'צו הרשמה לכיתה א׳ 2026/2027' }
            }
          },
          {
            id: 'att-2',
            title: 'Положення про академічну доброчесність',
            type: 'pdf',
            size: '850 KB',
            date: '2026-09-01',
            url: 'https://sflyceum.com/wp-content/uploads/pdf/Charter_SFL.pdf',
            translations: {
              en: { title: 'Academic Integrity Policy' },
              he: { title: 'תקנון טוהר המידות האקדמי' }
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: 'Навчальні програми та розклад',
        description: 'Розклад дзвінків, навчальні плани за галузями та графік консультацій викладачів.',
        translations: {
          en: {
            title: 'Curricula and Schedules',
            description: 'Bell schedule, subject curricula, and teacher consultation hours.'
          },
          he: {
            title: 'תוכניות לימודים ומערכת שעות',
            description: 'לוח צלצולים, תוכניות לימודים ומערך ייעוץ פדגוגי.'
          }
        },
        attachments: [
          {
            id: 'att-3',
            title: 'Розклад навчальних занять на І семестр 2026/2027 н.р.',
            type: 'doc',
            size: '540 KB',
            date: '2026-09-02',
            url: '#',
            translations: {
              en: { title: 'Semester I Class Schedule 2026/2027' },
              he: { title: 'מערכת שעות לסמסטר א׳ 2026/2027' }
            }
          },
          {
            id: 'att-4',
            title: 'План позакласних STEM-воркшопів та гуртків',
            type: 'link',
            size: 'Веб-посилання',
            date: '2026-09-10',
            url: 'https://e-twinning.com',
            translations: {
              en: { title: 'Extracurricular STEM Workshops & Clubs Plan' },
              he: { title: 'תוכנית סדנאות STEM וחוגי העשרה' }
            }
          }
        ]
      }
    ]
  };
}

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`[adminStore] Failed to read ${key} from storage:`, err);
    return fallback;
  }
}

function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error(`[adminStore] Failed to save ${key} to storage:`, err);
  }
}

export function localizeNewsItem(item, lang = 'uk') {
  if (!item) return item;
  if (lang === 'uk') return item;

  const baseLang = BASE_NEWS[lang];
  const baseItem = Array.isArray(baseLang)
    ? baseLang.find((b) => String(b.id) === String(item.id))
    : null;

  const trans = item.translations?.[lang];
  const hasDistinctTitle =
    trans?.title && trans.title.trim() && trans.title.trim() !== item.title?.trim();
  const hasDistinctExcerpt =
    trans?.excerpt && trans.excerpt.trim() && trans.excerpt.trim() !== item.excerpt?.trim();

  if (trans && (hasDistinctTitle || hasDistinctExcerpt)) {
    return {
      ...item,
      title: trans.title || baseItem?.title || item.title,
      tag: trans.tag || baseItem?.tag || item.tag,
      date: trans.date || baseItem?.date || item.date,
      excerpt: trans.excerpt || baseItem?.excerpt || item.excerpt,
      paragraphs:
        Array.isArray(trans.paragraphs) && trans.paragraphs.length > 0
          ? trans.paragraphs
          : baseItem?.paragraphs || item.paragraphs,
    };
  }

  if (baseItem) {
    return {
      ...item,
      title: baseItem.title,
      tag: baseItem.tag,
      date: baseItem.date,
      excerpt: baseItem.excerpt,
      paragraphs: baseItem.paragraphs,
    };
  }

  if (trans && (trans.title || trans.excerpt)) {
    return {
      ...item,
      title: trans.title || item.title,
      tag: trans.tag || item.tag,
      date: trans.date || item.date,
      excerpt: trans.excerpt || item.excerpt,
      paragraphs:
        Array.isArray(trans.paragraphs) && trans.paragraphs.length > 0
          ? trans.paragraphs
          : item.paragraphs,
    };
  }

  return item;
}

export function localizeStaffMember(member, lang = 'uk') {
  if (!member || lang === 'uk') return member;
  const trans = member.translations?.[lang];
  if (trans && (trans.fullName || trans.position)) {
    const tags = Array.isArray(trans.tags) && trans.tags.length > 0
      ? trans.tags
      : (trans.tagsString ? trans.tagsString.split(',').map((t) => t.trim()).filter(Boolean) : member.tags);

    return {
      ...member,
      fullName: trans.fullName || member.fullName,
      position: trans.position || member.position,
      badge: trans.badge || member.badge,
      qualification: trans.qualification || member.qualification,
      quote: trans.quote || member.quote,
      bio: trans.bio || member.bio,
      tags: tags || member.tags,
    };
  }
  return member;
}

export function localizeEducationData(eduData, lang = 'uk') {
  if (!eduData || lang === 'uk') return eduData;
  const trans = eduData.translations?.[lang];
  const localizedTitle = trans?.title || eduData.title;
  const localizedSubtitle = trans?.subtitle || eduData.subtitle;

  const localizedSections = (eduData.sections || []).map((section) => {
    const secTrans = section.translations?.[lang];
    const localizedSecTitle = secTrans?.title || section.title;
    const localizedSecDesc = secTrans?.description || section.description;

    const localizedAttachments = (section.attachments || []).map((att) => {
      const attTrans = att.translations?.[lang];
      return {
        ...att,
        title: attTrans?.title || att.title,
        size: attTrans?.size || att.size,
      };
    });

    return {
      ...section,
      title: localizedSecTitle,
      description: localizedSecDesc,
      attachments: localizedAttachments,
    };
  });

  return {
    ...eduData,
    title: localizedTitle,
    subtitle: localizedSubtitle,
    sections: localizedSections,
  };
}

export const adminStore = {
  // === NEWS ===
  getNews: (lang = 'uk') => {
    const stored = loadFromStorage(STORAGE_KEYS.NEWS, null);
    if (stored && Array.isArray(stored) && stored.length > 0) {
      return stored.map((item) => localizeNewsItem(item, lang));
    }
    return getInitialNews(lang);
  },
  getStoredNews: () => {
    return loadFromStorage(STORAGE_KEYS.NEWS, null);
  },
  saveNewsItem: (newsItem) => {
    const list = [...(adminStore.getStoredNews() || BASE_NEWS.uk || [])];
    if (newsItem.id) {
      const idx = list.findIndex(n => n.id === newsItem.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...newsItem };
      } else {
        list.unshift(newsItem);
      }
    } else {
      const newItem = {
        ...newsItem,
        id: Date.now(),
        date: newsItem.date || 'Щойно додано'
      };
      list.unshift(newItem);
    }
    saveToStorage(STORAGE_KEYS.NEWS, list);
    return list;
  },
  deleteNewsItem: (id) => {
    const list = (adminStore.getStoredNews() || BASE_NEWS.uk || []).filter(n => n.id !== id);
    saveToStorage(STORAGE_KEYS.NEWS, list);
    return list;
  },

  // === STAFF ===
  getStaffData: () => {
    const stored = loadFromStorage(STORAGE_KEYS.STAFF, null);
    if (stored) {
      return {
        ...stored,
        categories: DEFAULT_STAFF_CATEGORIES
      };
    }
    return getInitialStaff();
  },
  saveTeacher: (teacher) => {
    const staff = adminStore.getStaffData();
    const members = [...(staff.members || [])];
    
    if (teacher.id) {
      const idx = members.findIndex(m => m.id === teacher.id);
      if (idx !== -1) {
        members[idx] = { ...members[idx], ...teacher };
      } else {
        members.push(teacher);
      }
    } else {
      const newTeacher = {
        ...teacher,
        id: Date.now()
      };
      members.push(newTeacher);
    }
    staff.members = members;
    saveToStorage(STORAGE_KEYS.STAFF, staff);
    return staff;
  },
  deleteTeacher: (id) => {
    const staff = adminStore.getStaffData();
    staff.members = (staff.members || []).filter(m => m.id !== id);
    saveToStorage(STORAGE_KEYS.STAFF, staff);
    return staff;
  },

  // === ONBOARDING INVITES ===
  getInvites: () => {
    return loadFromStorage(STORAGE_KEYS.INVITES, [
      {
        id: 'inv-1',
        email: 'teacher.sample@sflyceum.com',
        token: 'tk-demo-84920',
        createdAt: '2026-10-14 10:30',
        status: 'pending', // pending | completed
        fullName: 'Оксана Мельник (кандидат)'
      }
    ]);
  },
  createInvite: (email, initialName = '') => {
    const invites = adminStore.getInvites();
    const token = 'tk-' + Math.random().toString(36).substring(2, 9) + '-' + Date.now().toString(36);
    const newInvite = {
      id: 'inv-' + Date.now(),
      email: email.trim(),
      fullName: initialName.trim() || 'Новий вчитель',
      token,
      createdAt: new Date().toLocaleString('uk-UA'),
      status: 'pending'
    };
    invites.unshift(newInvite);
    saveToStorage(STORAGE_KEYS.INVITES, invites);
    return newInvite;
  },
  getInviteByToken: (token) => {
    const invites = adminStore.getInvites();
    return invites.find(i => i.token === token) || null;
  },
  completeInvite: (token, teacherData) => {
    // 1. Add teacher to staff
    const savedStaff = adminStore.saveTeacher({
      ...teacherData,
      id: Date.now()
    });

    // 2. Mark invite completed
    const invites = adminStore.getInvites();
    const invite = invites.find(i => i.token === token);
    if (invite) {
      invite.status = 'completed';
      invite.completedAt = new Date().toLocaleString('uk-UA');
      invite.fullName = teacherData.fullName || invite.fullName;
      saveToStorage(STORAGE_KEYS.INVITES, invites);
    }

    return { staff: savedStaff, invite };
  },
  deleteInvite: (id) => {
    const invites = adminStore.getInvites().filter(i => i.id !== id);
    saveToStorage(STORAGE_KEYS.INVITES, invites);
    return invites;
  },

  // === EDUCATION ===
  getEducationData: (lang = 'uk') => {
    const data = loadFromStorage(STORAGE_KEYS.EDUCATION, getInitialEducation());
    return localizeEducationData(data, lang);
  },
  getStoredEducationRaw: () => {
    return loadFromStorage(STORAGE_KEYS.EDUCATION, getInitialEducation());
  },
  saveEducationSection: (section) => {
    const data = adminStore.getStoredEducationRaw();
    const sections = [...(data.sections || [])];
    if (section.id) {
      const idx = sections.findIndex(s => s.id === section.id);
      if (idx !== -1) {
        sections[idx] = { ...sections[idx], ...section };
      } else {
        sections.push(section);
      }
    } else {
      sections.push({
        ...section,
        id: 'sec-' + Date.now(),
        attachments: section.attachments || [],
        translations: section.translations || { en: { title: '', description: '' }, he: { title: '', description: '' } }
      });
    }
    data.sections = sections;
    saveToStorage(STORAGE_KEYS.EDUCATION, data);
    return data;
  },
  deleteEducationSection: (sectionId) => {
    const data = adminStore.getStoredEducationRaw();
    data.sections = (data.sections || []).filter(s => s.id !== sectionId);
    saveToStorage(STORAGE_KEYS.EDUCATION, data);
    return data;
  },
  addAttachmentToSection: (sectionId, attachment) => {
    const data = adminStore.getStoredEducationRaw();
    const section = (data.sections || []).find(s => s.id === sectionId);
    if (section) {
      if (!section.attachments) section.attachments = [];
      section.attachments.push({
        ...attachment,
        id: 'att-' + Date.now(),
        date: attachment.date || new Date().toISOString().slice(0, 10),
        translations: attachment.translations || { en: { title: '' }, he: { title: '' } }
      });
      saveToStorage(STORAGE_KEYS.EDUCATION, data);
    }
    return data;
  },
  deleteAttachment: (sectionId, attachmentId) => {
    const data = adminStore.getStoredEducationRaw();
    const section = (data.sections || []).find(s => s.id === sectionId);
    if (section && section.attachments) {
      section.attachments = section.attachments.filter(a => a.id !== attachmentId);
      saveToStorage(STORAGE_KEYS.EDUCATION, data);
    }
    return data;
  },

  // === SETTINGS & AI ===
  getSettings: () => {
    return loadFromStorage(STORAGE_KEYS.SETTINGS, {
      geminiApiKey: import.meta.env.VITE_GEMINI_API_KEY || 'AQ.Ab8RN6Kn_ZAsfbp2iKxUdUajQBzfun0uKyFXTc8yAaiQNDnbjg',
    });
  },
  saveSettings: (settings) => {
    const current = adminStore.getSettings();
    const updated = { ...current, ...settings };
    saveToStorage(STORAGE_KEYS.SETTINGS, updated);
    return updated;
  },
  getGeminiApiKey: () => {
    const settings = adminStore.getSettings();
    return settings.geminiApiKey || import.meta.env.VITE_GEMINI_API_KEY || 'AQ.Ab8RN6Kn_ZAsfbp2iKxUdUajQBzfun0uKyFXTc8yAaiQNDnbjg';
  },

  // Reset to original json
  resetAllToDefaults: () => {
    localStorage.removeItem(STORAGE_KEYS.NEWS);
    localStorage.removeItem(STORAGE_KEYS.STAFF);
    localStorage.removeItem(STORAGE_KEYS.INVITES);
    localStorage.removeItem(STORAGE_KEYS.EDUCATION);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
  }
};
