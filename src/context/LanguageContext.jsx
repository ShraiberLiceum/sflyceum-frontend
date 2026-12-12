import React, { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext({
  lang: 'uk',
  setLang: () => {},
  isRtl: false,
  t: () => '',
});

const UI_DICTIONARY = {
  uk: {
    schoolLine1: 'Білоцерківський корпоративний ліцей',
    schoolLine2: 'родини Шрайбер',
    openMenu: 'Відкрити меню',
    search: 'Пошук',
    searchPlaceholder: 'Пошук по сайту (педагоги, атестація, новини)...',
    searchEmpty: 'Нічого не знайдено за вашим запитом.',
    nav: {
      home: 'Головна',
      about: 'Про Ліцей',
      news: 'Новини',
      education: 'Освітній процес',
      staff: 'Педагогічний колектив',
      contacts: 'Контакти',
      certification: 'Атестація педпрацівників 2026 р.',
    },
    home: {
      allFbPosts: 'Усі дописи у Facebook',
      readMore: 'Читати повністю',
      viewOriginalFb: 'Переглянути оригінал у Facebook',
      close: 'Закрити',
      eduTitle: 'Освітній процес',
      eduDesc: 'Навчальні програми, накази про зарахування та документи ліцею.',
      staffTitle: 'Педагогічний колектив',
      staffDesc: 'Познайомтеся з директором та командою вчителів-наставників ліцею.',
      contactsTitle: 'Контакти та локація',
    },
    news: {
      badge: 'Життя ліцею у подіях',
      title: 'Новини та події',
      subtitle:
        'Перемоги наших учнів, міжнародні освітні проєкти та шкільні ініціативи з офіційної сторінки ліцею.',
      fbPageBtn: 'Сторінка у Facebook',
      allFilter: 'Усі новини',
      readFull: 'Читати допис повністю',
      loading: 'Завантаження стрічки новин...',
    },
    staff: {
      badge: 'Люди, які творять ліцей',
      stat1Value: '100%',
      stat1Label: 'фахова вища освіта',
      stat2Value: 'STEM & Мови',
      stat2Label: 'сучасний профіль',
      moreDirector: 'Детальніше про керівника',
      attBannerTitle: 'Атестація педагогічних працівників 2026/2027 н.р.',
      attBannerDesc:
        'Офіційний перелік педагогів ліцею, які підлягають черговій атестації, та кваліфікаційні категорії.',
      viewList: 'Переглянути список',
      attBadge: 'Атестація 2026 →',
      officialInfo: 'Офіційна інформація',
      loading: 'Завантаження команди ліцею...',
    },
    contacts: {
      title: 'Контакти',
      subtitle: 'Ми завжди раді відповісти на ваші запитання щодо вступу та навчання',
      addressLabel: 'Адреса ліцею',
      phoneLabel: 'Телефон',
      emailLabel: 'Електронна пошта',
      openMaps: 'Відкрити в Google Картах →',
      formTitle: 'Напишіть нам',
      nameLabel: "Ваше ім'я",
      phoneInputLabel: 'Телефон або Email',
      messageLabel: 'Повідомлення',
      submitBtn: 'Надіслати повідомлення',
      sendingBtn: 'Надсилання...',
    },
    footerRights: '2026 © Білоцерківський корпоративний ліцей родини Шрайбер',
    back: 'Назад',
  },

  en: {
    schoolLine1: 'Bila Tserkva Corporate Lyceum',
    schoolLine2: 'of the Schreiber Family',
    openMenu: 'Open menu',
    search: 'Search',
    searchPlaceholder: 'Search the site (teachers, certification, news)...',
    searchEmpty: 'No results found for your query.',
    nav: {
      home: 'Home',
      about: 'About the Lyceum',
      news: 'News',
      education: 'Educational Process',
      staff: 'Teaching Staff',
      contacts: 'Contacts',
      certification: 'Teacher Certification 2026',
    },
    home: {
      allFbPosts: 'All posts on Facebook',
      readMore: 'Read full story',
      viewOriginalFb: 'View original post on Facebook',
      close: 'Close',
      eduTitle: 'Educational Process',
      eduDesc: 'Curricula, enrollment orders, and official documents of the lyceum.',
      staffTitle: 'Teaching Staff',
      staffDesc: 'Meet our Principal and dedicated team of educators and mentors.',
      contactsTitle: 'Contacts & Location',
    },
    news: {
      badge: 'Lyceum Life & Events',
      title: 'News & Events',
      subtitle:
        'Student victories, international educational projects, and school initiatives from our official page.',
      fbPageBtn: 'Facebook Page',
      allFilter: 'All News',
      readFull: 'Read full post',
      loading: 'Loading news feed...',
    },
    staff: {
      badge: 'People Who Shape the Lyceum',
      stat1Value: '100%',
      stat1Label: 'higher pedagogical education',
      stat2Value: 'STEM & Languages',
      stat2Label: 'modern academic profile',
      moreDirector: 'More about the Principal',
      attBannerTitle: 'Teacher Certification 2026/2027 Academic Year',
      attBannerDesc:
        'Official list of lyceum educators scheduled for regular certification and qualification categories.',
      viewList: 'View list',
      attBadge: 'Certification 2026 →',
      officialInfo: 'Official Information',
      loading: 'Loading lyceum team...',
    },
    contacts: {
      title: 'Contacts',
      subtitle: 'We are always happy to answer your questions about admission and studies',
      addressLabel: 'Lyceum Address',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      openMaps: 'Open in Google Maps →',
      formTitle: 'Write to Us',
      nameLabel: 'Your Name',
      phoneInputLabel: 'Phone or Email',
      messageLabel: 'Message',
      submitBtn: 'Send Message',
      sendingBtn: 'Sending...',
    },
    footerRights: '2026 © Bila Tserkva Corporate Lyceum of the Schreiber Family',
    back: 'Back',
  },

  he: {
    schoolLine1: 'הליציאום הקורפורטיבי בילה צרקווה',
    schoolLine2: 'על שם משפחת שרייבר',
    openMenu: 'פתח תפריט',
    search: 'חיפוש',
    searchPlaceholder: 'חיפוש באתר (מורים, הסמכה, חדשות)...',
    searchEmpty: 'לא נמצאו תוצאות עבור החיפוש שלך.',
    nav: {
      home: 'דף הבית',
      about: 'אודות הליציאום',
      news: 'חדשות',
      education: 'תהליך החינוך',
      staff: 'הצוות החינוכי',
      contacts: 'צור קשר',
      certification: 'הסמכת מורים 2026',
    },
    home: {
      allFbPosts: 'כל הפוסטים בפייסבוק',
      readMore: 'קרא עוד',
      viewOriginalFb: 'צפה בפוסט המקורי בפייסבוק',
      close: 'סגור',
      eduTitle: 'תהליך החינוך',
      eduDesc: 'תוכניות לימודים, הוראות רישום ומסמכים רשמיים של הליציאום.',
      staffTitle: 'הצוות החינוכי',
      staffDesc: 'הכירו את מנהלת הליציאום ואת צוות המורים והמנטורים שלנו.',
      contactsTitle: 'צור קשר ומיקום',
    },
    news: {
      badge: 'חיי הליציאום ואירועים',
      title: 'חדשות ואירועים',
      subtitle:
        'הישגי התלמידים שלנו, פרויקטים חינוכיים בינלאומיים ויוזמות בית ספריות מהעמוד הרשמי.',
      fbPageBtn: 'עמוד הפייסבוק',
      allFilter: 'כל החדשות',
      readFull: 'קרא את הפוסט המלא',
      loading: 'טוען עדכוני חדשות...',
    },
    staff: {
      badge: 'האנשים שיוצרים את הליציאום',
      stat1Value: '100%',
      stat1Label: 'השכלה אקדמית בחינוך',
      stat2Value: 'STEM ושפות',
      stat2Label: 'פרופיל לימודי מתקדם',
      moreDirector: 'עוד על המנהלת',
      attBannerTitle: 'הסמכת עובדי הוראה לשנת הלימודים 2026/2027',
      attBannerDesc:
        'הרשימה הרשמית של מורי הליציאום המיועדים להסמכה תקופתית ודרגות הסמכה.',
      viewList: 'צפה ברשימה',
      attBadge: 'הסמכה 2026 ←',
      officialInfo: 'מידע רשמי',
      loading: 'טוען את צוות הליציאום...',
    },
    contacts: {
      title: 'צור קשר',
      subtitle: 'נשמח תמיד לענות על כל שאלה בנוגע להרשמה וללימודים',
      addressLabel: 'כתובת הליציאום',
      phoneLabel: 'טלפון',
      emailLabel: 'דואר אלקטרוני',
      openMaps: 'פתח במפות Google ←',
      formTitle: 'כתבו לנו',
      nameLabel: 'שמך המלא',
      phoneInputLabel: 'טלפון או אימייל',
      messageLabel: 'הודעה',
      submitBtn: 'שלח הודעה',
      sendingBtn: 'שולח...',
    },
    footerRights: '2026 © הליציאום הקורפורטיבי בילה צרקווה על שם משפחת שרייבר',
    back: 'חזרה',
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem('sfl_lang');
    return saved && ['uk', 'en', 'he'].includes(saved) ? saved : 'uk';
  });

  const setLang = (newLang) => {
    if (!['uk', 'en', 'he'].includes(newLang)) return;
    setLangState(newLang);
    localStorage.setItem('sfl_lang', newLang);
  };

  const isRtl = lang === 'he';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  const t = (keyPath) => {
    const parts = keyPath.split('.');
    let current = UI_DICTIONARY[lang] || UI_DICTIONARY.uk;
    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        return keyPath;
      }
    }
    return current;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, isRtl, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
