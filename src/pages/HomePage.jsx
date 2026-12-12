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

const FACEBOOK_POSTS = {
  uk: [
    {
      id: 1,
      tag: 'Спорт • Пліч-о-пліч',
      tagColor: 'bg-[#FA6B03] text-white',
      date: 'Нещодавно у Facebook',
      title: '🏆 ІІ місце у Всеукраїнській шкільній лізі «Пліч-о-пліч» з регбі-5!',
      excerpt:
          'Учні Білоцерківського корпоративного ліцею родини Шрайбер вибороли ІІ місце у територіальному етапі Всеукраїнської шкільної ліги «Пліч-о-пліч» з регбі-5! Це результат командної роботи, наполегливості та спортивного характеру.',
      paragraphs: [
        '🏆 Вітаємо наших спортсменів із чудовим результатом!',
        'Учні Білоцерківського корпоративного ліцею родини Шрайбер вибороли ІІ місце у територіальному етапі Всеукраїнської шкільної ліги «Пліч-о-пліч» з регбі-5! 🏉',
        'Це результат командної роботи, наполегливості, спортивного характеру та справжнього командного духу!',
        'Пишаємося нашими учнями та бажаємо нових перемог, яскравих емоцій і впевненого руху вперед! 💙🧡',
        'Разом до перемог! Пліч-о-пліч!',
      ],
      image:
          'https://scontent.fiev16-1.fna.fbcdn.net/v/t39.30808-6/936994832_122150454626999872_2179081473735184889_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s960x960&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=ysL6gkZ0BDgQ7kNvwG1Oc8v&_nc_oc=Ado2j6EfGucRw_Bei-ywzd9Fot-0zDbJ7ifAXV27VjkfQ0HnV4x6MZszEWgcEw9K3vI&_nc_zt=23&_nc_ht=scontent.fiev16-1.fna&_nc_gid=yMXri_2JlzA1nOpWPFarqA&_nc_ss=7b3a8&oh=00_AQXng0XO0wR-_ZT4pkltHZFGHPlNAtLzbnv0rcDmAlSxzQ&oe=6B22DA0B',
      fallbackImage:
          'https://placehold.co/800x520/402872/FFFFFF?text=%D0%9F%D0%BB%D1%96%D1%87-%D0%BE-%D0%BF%D0%BB%D1%96%D1%87+%E2%80%A2+%D0%A0%D0%B5%D0%B3%D0%B1%D1%96-5',
      url: 'https://www.facebook.com/profile.php?id=61579996169858',
    },
    {
      id: 2,
      tag: 'Міжнародний проєкт eTwinning',
      tagColor: 'bg-[#00828F] text-white',
      date: 'Нещодавно у Facebook',
      title: 'Little Hearts, Happy Minds: A European Journey to Well-being',
      excerpt:
          'Учні 3-Б класу (класовод Людмила Бараненко) розпочали участь у новому міжнародному освітньому проєкті eTwinning (керівник Ірина Вахник), який об’єднав школярів та педагогів із різних європейських країн.',
      paragraphs: [
        'Little Hearts, Happy Minds: A European Journey to Well-being — подорож до добробуту разом із європейськими друзями!',
        'У цьому навчальному році учні 3-Б класу (класовод Людмила Бараненко) розпочали участь у новому міжнародному освітньому проєкті eTwinning «Little Hearts, Happy Minds: A European Journey to Well-being» (керівник Ірина Вахник), який об’єднав школярів та педагогів із різних європейських країн.',
        'Головна мета проєкту — привернути увагу дітей до емоційного благополуччя, психологічного здоров’я, доброзичливості, взаємоповаги та турботи одне про одного.',
        'Від самого початку наші учні активно долучаються до запропонованих щомісячних завдань, беруть участь у творчих, інтерактивних і пізнавальних заходах, створюють спільні роботи та обмінюються ідеями з однолітками з інших країн.',
        'Участь у міжнародному проєкті — це чудова можливість не лише навчатися та розвиватися, а й відкривати для себе нові культури.',
      ],
      image:
          'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85',
      fallbackImage:
          'https://placehold.co/800x520/00828F/FFFFFF?text=eTwinning+%E2%80%A2+Little+Hearts%2C+Happy+Minds',
      url: 'https://www.facebook.com/profile.php?id=61579996169858',
    },
    {
      id: 3,
      tag: 'Шкільна ініціатива',
      tagColor: 'bg-[#402872] text-white',
      date: 'Нещодавно у Facebook',
      title: '💙 16 днів проти насильства — акція «Синя стрічка»',
      excerpt:
          'У нашому ліцеї стартувала Всесвітня акція «16 днів проти насильства». Учні ліцею долучилися до акції «Синя стрічка» — символу пам’яті, небайдужості та рішучого заклику: STOP насильству!',
      paragraphs: [
        '💙 16 днів проти насильства — розпочинаємо!',
        'У нашому ліцеї стартувала Всесвітня акція «16 днів проти насильства». І ми не залишаємося осторонь. Учні ліцею долучилися до акції «Синя стрічка» — символу пам’яті про постраждалих від насильства, небайдужості та рішучого заклику: STOP насильству!',
        'Синя стрічка нагадує: кожна дитина має право на безпеку, повагу, захист і щасливе дитинство.',
        'Не мовчати. Не бути байдужими. Підтримувати одне одного.',
        'Обираємо повагу. Обираємо доброту. Обираємо життя.',
      ],
      image:
          'https://scontent.fiev16-2.fna.fbcdn.net/v/t39.30808-6/932737595_122149889570999872_2789653912759403315_n.jpg?stp=dst-jpg_tt6&cstp=mx960x1280&ctp=s960x1280&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=oEfdEIHJZzIQ7kNvwFyWaHK&_nc_oc=AdqVZ9yHfWUIcVqLZ2i1adxxaLRd2KTlpaQA4LS5JwsJIuugeo2l_YFEqu6sWGSkKJA&_nc_zt=23&_nc_ht=scontent.fiev16-2.fna&_nc_gid=PO8T083qE7zDBvR_-XcuJw&_nc_ss=7b3a8&oh=00_AQWfhf3uPGilQpZwEim3D7petRER61COlIH7VV-lATnXUA&oe=6B22D5C4',
      fallbackImage:
          'https://placehold.co/800x520/402872/FFFFFF?text=16+%D0%B4%D0%BD%D1%96%D0%B2+%D0%BF%D1%80%D0%BE%D1%82%D0%B8+%D0%BD%D0%B0%D1%81%D0%B8%D0%BB%D1%8C%D1%81%D1%82%D0%B2%D0%B0',
      url: 'https://www.facebook.com/profile.php?id=61579996169858',
    },
  ],
  en: [
    {
      id: 1,
      tag: 'Sports • Side by Side',
      tagColor: 'bg-[#FA6B03] text-white',
      date: 'Recently on Facebook',
      title: '🏆 2nd Place in the All-Ukrainian School League "Side by Side" in Rugby-5!',
      excerpt:
          'Students of the Bila Tserkva Corporate Lyceum of the Schreiber Family won 2nd place in the regional stage of the All-Ukrainian School League "Side by Side" in Rugby-5! An inspiring result of teamwork and determination.',
      paragraphs: [
        '🏆 Congratulations to our athletes on an outstanding achievement!',
        'Students of the Bila Tserkva Corporate Lyceum of the Schreiber Family won 2nd place in the regional stage of the All-Ukrainian School League "Side by Side" in Rugby-5! 🏉',
        'This achievement is the result of teamwork, perseverance, athletic character, and genuine team spirit!',
        'We are proud of our students and wish them new victories, bright emotions, and confident steps forward! 💙🧡',
      ],
      image:
          'https://scontent.fiev16-1.fna.fbcdn.net/v/t39.30808-6/936994832_122150454626999872_2179081473735184889_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s960x960&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=ysL6gkZ0BDgQ7kNvwG1Oc8v&_nc_oc=Ado2j6EfGucRw_Bei-ywzd9Fot-0zDbJ7ifAXV27VjkfQ0HnV4x6MZszEWgcEw9K3vI&_nc_zt=23&_nc_ht=scontent.fiev16-1.fna&_nc_gid=yMXri_2JlzA1nOpWPFarqA&_nc_ss=7b3a8&oh=00_AQXng0XO0wR-_ZT4pkltHZFGHPlNAtLzbnv0rcDmAlSxzQ&oe=6B22DA0B',
      fallbackImage: 'https://placehold.co/800x520/402872/FFFFFF?text=Rugby-5+League',
      url: 'https://www.facebook.com/profile.php?id=61579996169858',
    },
    {
      id: 2,
      tag: 'eTwinning International Project',
      tagColor: 'bg-[#00828F] text-white',
      date: 'Recently on Facebook',
      title: 'Little Hearts, Happy Minds: A European Journey to Well-being',
      excerpt:
          'Grade 3-B students (homeroom teacher Liudmyla Baranenko) joined a new international eTwinning educational project (led by Iryna Vakhnyk), uniting students and teachers across Europe.',
      paragraphs: [
        'Little Hearts, Happy Minds: A European Journey to Well-being — a journey toward well-being together with European friends!',
        'This academic year, Grade 3-B students (homeroom teacher Liudmyla Baranenko) began participating in the new international eTwinning project "Little Hearts, Happy Minds: A European Journey to Well-being" (led by Iryna Vakhnyk).',
        'The main goal of the project is to draw children’s attention to emotional well-being, mental health, kindness, mutual respect, and care for one another.',
      ],
      image:
          'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85',
      fallbackImage: 'https://placehold.co/800x520/00828F/FFFFFF?text=eTwinning',
      url: 'https://www.facebook.com/profile.php?id=61579996169858',
    },
    {
      id: 3,
      tag: 'School Initiative',
      tagColor: 'bg-[#402872] text-white',
      date: 'Recently on Facebook',
      title: '💙 16 Days Against Violence — "Blue Ribbon" Campaign',
      excerpt:
          'The global "16 Days Against Violence" campaign kicked off at our lyceum. Students joined the "Blue Ribbon" initiative — a symbol of compassion and a resolute call: STOP violence!',
      paragraphs: [
        '💙 16 Days Against Violence — we begin!',
        'The global "16 Days Against Violence" campaign has started at our lyceum. Our students joined the "Blue Ribbon" initiative — a symbol of remembrance, empathy, and a firm call: STOP violence!',
        'The blue ribbon reminds us: every child has the right to safety, respect, protection, and a happy childhood.',
      ],
      image:
          'https://scontent.fiev16-2.fna.fbcdn.net/v/t39.30808-6/932737595_122149889570999872_2789653912759403315_n.jpg?stp=dst-jpg_tt6&cstp=mx960x1280&ctp=s960x1280&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=oEfdEIHJZzIQ7kNvwFyWaHK&_nc_oc=AdqVZ9yHfWUIcVqLZ2i1adxxaLRd2KTlpaQA4LS5JwsJIuugeo2l_YFEqu6sWGSkKJA&_nc_zt=23&_nc_ht=scontent.fiev16-2.fna&_nc_gid=PO8T083qE7zDBvR_-XcuJw&_nc_ss=7b3a8&oh=00_AQWfhf3uPGilQpZwEim3D7petRER61COlIH7VV-lATnXUA&oe=6B22D5C4',
      fallbackImage: 'https://placehold.co/800x520/402872/FFFFFF?text=Blue+Ribbon',
      url: 'https://www.facebook.com/profile.php?id=61579996169858',
    },
  ],
  he: [
    {
      id: 1,
      tag: 'ספורט • כתף אל כתף',
      tagColor: 'bg-[#FA6B03] text-white',
      date: 'לאחרונה בפייסבוק',
      title: '🏆 מקום שני בליגת בתי הספר הארצית "כתף אל כתף" ברוגבי-5!',
      excerpt:
          'תלמידי התיכון התאגידי בילה צרקווה על שם משפחת שרייבר זכו במקום השני בשלב האזורי של ליגת בתי הספר הארצית ברוגבי-5! הישג מרשים של עבודת צוות, התמדה ורוח ספורטיבית.',
      paragraphs: [
        '🏆 ברכות לספורטאים שלנו על הישג נפלא!',
        'תלמידי התיכון התאגידי בילה צרקווה על שם משפחת שרייבר זכו במקום השני בשלב האזורי של ליגת בתי הספר הארצית "כתף אל כתף" ברוגבי-5! 🏉',
        'זוהי תוצאה של עבודת צוות, התמדה, אופי ספורטיבי ורוח קבוצתית אמיתית!',
      ],
      image:
          'https://scontent.fiev16-1.fna.fbcdn.net/v/t39.30808-6/936994832_122150454626999872_2179081473735184889_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s960x960&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=ysL6gkZ0BDgQ7kNvwG1Oc8v&_nc_oc=Ado2j6EfGucRw_Bei-ywzd9Fot-0zDbJ7ifAXV27VjkfQ0HnV4x6MZszEWgcEw9K3vI&_nc_zt=23&_nc_ht=scontent.fiev16-1.fna&_nc_gid=yMXri_2JlzA1nOpWPFarqA&_nc_ss=7b3a8&oh=00_AQXng0XO0wR-_ZT4pkltHZFGHPlNAtLzbnv0rcDmAlSxzQ&oe=6B22DA0B',
      fallbackImage: 'https://placehold.co/800x520/402872/FFFFFF?text=Rugby-5',
      url: 'https://www.facebook.com/profile.php?id=61579996169858',
    },
    {
      id: 2,
      tag: 'פרויקט בינלאומי eTwinning',
      tagColor: 'bg-[#00828F] text-white',
      date: 'לאחרונה בפייסבוק',
      title: 'Little Hearts, Happy Minds: מסע אירופאי לרווחה רגשית',
      excerpt:
          'תלמידי כיתה ג׳-2 (מחנכת לודמילה ברננקו) החלו להשתתף בפרויקט החינוכי הבינלאומי החדש eTwinning (בהנחיית אירינה ואחניק), המאחד תלמידים ומורים מרחבי אירופה.',
      paragraphs: [
        'Little Hearts, Happy Minds: A European Journey to Well-being — מסע לרווחה נפשית יחד עם חברים מאירופה!',
        'השנה החלו תלמידי כיתה ג׳-2 (מחנכת לודמילה ברננקו) להשתתף בפרויקט החינוכי הבינלאומי החדש eTwinning (בהנחיית אירינה ואחניק).',
        'המטרה המרכזית של הפרויקט היא לקדם רווחה רגשית, בריאות נפשית, אדיבות, כבוד הדדי ודאגה זה לזה.',
      ],
      image:
          'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85',
      fallbackImage: 'https://placehold.co/800x520/00828F/FFFFFF?text=eTwinning',
      url: 'https://www.facebook.com/profile.php?id=61579996169858',
    },
    {
      id: 3,
      tag: 'יוזמה בית-ספרית',
      tagColor: 'bg-[#402872] text-white',
      date: 'לאחרונה בפייסבוק',
      title: '💙 16 ימים נגד אלימות — קמפיין "הסרט הכחול"',
      excerpt:
          'בתיכון שלנו נפתח הקמפיין העולמי "16 ימים נגד אלימות". התלמידים הצטרפו ליוזמת "הסרט הכחול" — סמל לאכפתיות וקריאה נחושה: די לאלימות!',
      paragraphs: [
        '💙 16 ימים נגד אלימות — יוצאים לדרך!',
        'בתיכון שלנו נפתח הקמפיין העולמי "16 ימים נגד אלימות". התלמידים הצטרפו ליוזמת "הסרט הכחול" — סמל להזדהות, אכפתיות וקריאה נחושה: די לאלימות!',
        'הסרט הכחול מזכיר לנו שלכל ילד וילדה מגיעה הזכות לביטחון, כבוד, הגנה וילדות מאושרת.',
      ],
      image:
          'https://scontent.fiev16-2.fna.fbcdn.net/v/t39.30808-6/932737595_122149889570999872_2789653912759403315_n.jpg?stp=dst-jpg_tt6&cstp=mx960x1280&ctp=s960x1280&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=oEfdEIHJZzIQ7kNvwFyWaHK&_nc_oc=AdqVZ9yHfWUIcVqLZ2i1adxxaLRd2KTlpaQA4LS5JwsJIuugeo2l_YFEqu6sWGSkKJA&_nc_zt=23&_nc_ht=scontent.fiev16-2.fna&_nc_gid=PO8T083qE7zDBvR_-XcuJw&_nc_ss=7b3a8&oh=00_AQWfhf3uPGilQpZwEim3D7petRER61COlIH7VV-lATnXUA&oe=6B22D5C4',
      fallbackImage: 'https://placehold.co/800x520/402872/FFFFFF?text=Blue+Ribbon',
      url: 'https://www.facebook.com/profile.php?id=61579996169858',
    },
  ],
};

export function HomePage({ config }) {
  const { lang, t } = useLanguage();
  const [selectedPost, setSelectedPost] = useState(null);

  const posts = FACEBOOK_POSTS[lang] || FACEBOOK_POSTS.uk;
  const socials = config?.socials || config?.socialLinks || {
    facebook: 'https://www.facebook.com/profile.php?id=61579996169858',
  };
  const phone = config?.contacts?.phone || '+38 093 748 88 49';

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedPost(null);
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

              <a
                  href={socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/35 text-white text-xs sm:text-sm font-semibold transition-all self-start md:self-auto shrink-0 shadow-xs"
              >
                <Facebook className="w-4 h-4 text-white" />
                <span>{t('home.allFbPosts')}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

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
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = post.fallbackImage;
                          }}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-900/45 to-transparent" />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-xs ${post.tagColor}`}>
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

                      <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white group-hover:text-[#FA6B03] transition-colors">
                      <span>{t('home.readMore')}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                      </div>
                    </div>
                  </article>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Короткий блок швидкої навігації */}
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
                    {t('home.eduTitle')}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {t('home.eduDesc')}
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
                    {t('home.staffTitle')}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {t('home.staffDesc')}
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
                    {t('home.contactsTitle')}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {t('contacts.addressValue')} • <span dir="ltr">{phone}</span>
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#FA6B03] shrink-0" />
              </Link>
            </div>

            {/* Тимчасовий блок для демонстрації */}
            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <div className="flex items-center gap-2 text-slate-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-[#FA6B03] animate-pulse" />
                <span>Швидкий доступ для демонстрації (тимчасово):</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-[#402872] hover:text-white text-slate-700 font-semibold transition-colors border border-slate-200"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FA6B03]" />
                  <span>Адмін-панель</span>
                </Link>
                <Link
                  to="/teacher-onboarding"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-[#00828F] hover:text-white text-slate-700 font-semibold transition-colors border border-slate-200"
                >
                  <Users className="w-3.5 h-3.5 text-[#00828F]" />
                  <span>Онбординг вчителя</span>
                </Link>
                <Link
                  to="/education"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-[#FA6B03] hover:text-white text-slate-700 font-semibold transition-colors border border-slate-200"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#FA6B03]" />
                  <span>Освітній процес</span>
                </Link>
              </div>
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
                className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 backdrop-blur-xs p-4"
                onClick={() => setSelectedPost(null)}
            >
              <div
                  className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
                  onClick={(e) => e.stopPropagation()}
              >
                <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    aria-label={t('home.close')}
                    className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-slate-800 flex items-center justify-center shadow-md transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="overflow-y-auto">
                  <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                    <img
                        src={selectedPost.image}
                        alt={selectedPost.title}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = selectedPost.fallbackImage;
                        }}
                        className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#402872]/10 text-[#402872] text-xs font-semibold">
                    {selectedPost.tag}
                  </span>
                      <span className="text-xs text-slate-400 font-medium">{selectedPost.date}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug mb-4">
                      {selectedPost.title}
                    </h3>

                    <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {selectedPost.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                      ))}
                    </div>

                    <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                      <a
                          href={selectedPost.url}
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
                          className="px-5 py-2.5 rounded-xl bg-[#402872] hover:bg-[#2d1b52] text-white text-sm font-semibold transition-colors"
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