import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Newspaper, 
  Users, 
  BookOpen, 
  Plus, 
  Trash2, 
  Edit3, 
  Copy, 
  Check, 
  ExternalLink, 
  Mail, 
  Upload, 
  Sparkles, 
  Eye, 
  FileText, 
  Paperclip, 
  RotateCcw,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  AlertCircle,
  Globe,
  Languages,
  Loader2,
  Wand2,
  Key,
  Settings,
  X,
  ArrowRight
} from 'lucide-react';
import { adminStore } from '../services/adminStore';
import { lyceumApi } from '../services/api';
import { BASE_NEWS } from '../data/newsData';
import { 
  autoTranslateNews, 
  autoTranslateTeacherProfile, 
  autoTranslateEducationSection, 
  autoTranslateAttachment 
} from '../services/aiTranslator';

const CATEGORIES = [
  { id: 'languages', label: 'Мови та література' },
  { id: 'exact', label: 'Точні науки, математика та інформатика' },
  { id: 'stem', label: 'STEM та природничі науки' },
  { id: 'humanities', label: 'Суспільні та гуманітарні науки' },
  { id: 'primary', label: 'Початкова школа та дошкілля' },
  { id: 'arts', label: 'Мистецтво та естетика' },
  { id: 'sport', label: "Спорт та здоров'я" }
];

export function AdminPage() {
  const [activeTab, setActiveTab] = useState('news'); // 'news' | 'staff' | 'education'
  
  // Data state
  const [newsList, setNewsList] = useState([]);
  const [staffData, setStaffData] = useState(null);
  const [invites, setInvites] = useState([]);
  const [educationData, setEducationData] = useState(null);

  const [copiedToken, setCopiedToken] = useState(null);
  const [notification, setNotification] = useState('');

  // Form states
  // 1. News Form
  const [newsLangTab, setNewsLangTab] = useState('uk'); // 'uk' | 'en' | 'he'
  const [isTranslating, setIsTranslating] = useState(false);
  const [showAiSettingsModal, setShowAiSettingsModal] = useState(false);
  const [showNewsPreviewModal, setShowNewsPreviewModal] = useState(false);
  const [newsModalLang, setNewsModalLang] = useState('en'); // 'en' | 'he' | 'uk'
  const [geminiApiKeyInput, setGeminiApiKeyInput] = useState('');
  const [newsForm, setNewsForm] = useState({
    id: null,
    title: '',
    tag: 'Подія ліцею',
    tagClass: 'bg-[#402872] text-white',
    image: '',
    fallbackImage: 'https://placehold.co/800x520/402872/FFFFFF?text=%D0%9B%D1%96%D1%86%D0%B5%D0%B9+%D0%A8%D1%80%D0%B0%D0%B9%D0%B1%D0%B5%D1%80',
    date: 'Нещодавно',
    excerpt: '',
    paragraphsText: '',
    url: 'https://www.facebook.com/profile.php?id=61579996169858',
    translations: {
      en: {
        title: '',
        tag: '',
        date: 'Recently on Facebook',
        excerpt: '',
        paragraphsText: ''
      },
      he: {
        title: '',
        tag: '',
        date: 'לאחרונה בפייסבוק',
        excerpt: '',
        paragraphsText: ''
      }
    }
  });
  const [isEditingNews, setIsEditingNews] = useState(false);

  // 2. Teacher Invite Form
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteTeacherName, setInviteTeacherName] = useState('');

  // 3. Direct Teacher Form (Modal / inline)
  const [showManualTeacherForm, setShowManualTeacherForm] = useState(false);
  const [teacherForm, setTeacherForm] = useState({
    id: null,
    fullName: '',
    email: '',
    position: '',
    category: 'languages',
    badge: 'Спеціаліст',
    qualification: 'Вища педагогічна освіта',
    quote: '',
    bio: '',
    tagsString: '',
    photo: '',
    attestation2026: false
  });

  // 4. Education Form
  const [showAddSection, setShowAddSection] = useState(false);
  const [sectionForm, setSectionForm] = useState({
    title: '',
    description: ''
  });
  const [selectedSectionForAttachment, setSelectedSectionForAttachment] = useState(null);
  const [attachmentForm, setAttachmentForm] = useState({
    title: '',
    type: 'pdf',
    size: '1.5 MB',
    url: ''
  });

  // Load all data
  const refreshAll = () => {
    setNewsList(adminStore.getNews());
    setStaffData(adminStore.getStaffData());
    setInvites(adminStore.getInvites());
    setEducationData(adminStore.getEducationData());
    setGeminiApiKeyInput(adminStore.getGeminiApiKey());
  };

  const handleSaveAiSettings = (e) => {
    if (e) e.preventDefault();
    adminStore.saveSettings({ geminiApiKey: geminiApiKeyInput.trim() });
    showToast('Налаштування AI успішно збережено!');
    setShowAiSettingsModal(false);
  };

  useEffect(() => {
    refreshAll();
  }, []);

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  const getOnboardingUrl = (token = '') => {
    const isHash = window.location.hash.includes('#');
    const origin = window.location.origin;
    if (isHash) {
      const pathname = window.location.pathname.endsWith('/') ? window.location.pathname : window.location.pathname + '/';
      return `${origin}${pathname}#/teacher-onboarding${token ? `?token=${encodeURIComponent(token)}` : ''}`;
    } else {
      const basePath = window.location.pathname.replace(/\/admin\/?$/, '') || '';
      const cleanPath = basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;
      return `${origin}${cleanPath}/teacher-onboarding${token ? `?token=${encodeURIComponent(token)}` : ''}`;
    }
  };

  const copyToClipboard = async (text, successMsg = 'Посилання скопійовано в буфер обміну!') => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      showToast(successMsg);
      return true;
    } catch (err) {
      console.error('Failed to copy', err);
      window.prompt('Скопіюйте посилання вручну (Ctrl+C):', text);
      return false;
    }
  };

  const handleCopyInviteLink = (token) => {
    const url = getOnboardingUrl(token);
    copyToClipboard(url, 'Персональне посилання для вчителя скопійовано!');
    setCopiedToken(token);
    setTimeout(() => setCopiedToken(null), 3000);
  };

  const handleCopyGeneralOnboardingLink = () => {
    const url = getOnboardingUrl();
    copyToClipboard(url, 'Загальне посилання на онбординг скопійовано!');
    setCopiedToken('general');
    setTimeout(() => setCopiedToken(null), 3000);
  };

  // --- NEWS HANDLERS ---
  const handleAutoTranslate = async (targetLangOnly = null, openModal = true) => {
    if (!newsForm.title.trim() && !newsForm.excerpt.trim()) {
      alert('Будь ласка, спочатку заповніть заголовок або текст новини українською мовою');
      return;
    }

    setIsTranslating(true);
    try {
      const targets = targetLangOnly ? [targetLangOnly] : ['en', 'he'];
      const source = {
        title: newsForm.title,
        tag: newsForm.tag,
        excerpt: newsForm.excerpt,
        paragraphsText: newsForm.paragraphsText,
      };

      const translated = await autoTranslateNews(source, targets);

      setNewsForm((prev) => ({
        ...prev,
        translations: {
          ...prev.translations,
          ...translated,
        },
      }));

      if (openModal) {
        setNewsModalLang(targetLangOnly || 'en');
        setShowNewsPreviewModal(true);
      }

      showToast(
        targets.length === 1
          ? `Переклад для ${targetLangOnly === 'en' ? 'English (EN)' : 'עברית (HE)'} успішно виконано!`
          : 'Переклад для англійської (EN) та івриту (HE) успішно виконано!'
      );
    } catch (err) {
      console.error('Translation error:', err);
      showToast('Не вдалося виконати переклад. Спробуйте ще раз або введіть переклад вручну.');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleNewsTranslationChange = (lang, field, value) => {
    setNewsForm((prev) => ({
      ...prev,
      translations: {
        ...prev.translations,
        [lang]: {
          ...prev.translations?.[lang],
          [field]: value,
        },
      },
    }));
  };

  const getNewsPreviewData = (targetLang) => {
    if (targetLang === 'uk') {
      const paragraphs = newsForm.paragraphsText
        ? newsForm.paragraphsText.split('\n').map((p) => p.trim()).filter(Boolean)
        : [newsForm.excerpt || newsForm.title || 'Текст новини...'];
      return {
        title: newsForm.title || 'Заголовок новини',
        tag: newsForm.tag || 'Подія ліцею',
        date: newsForm.date || 'Нещодавно',
        excerpt: newsForm.excerpt || paragraphs[0] || 'Короткий анонс публікації...',
        paragraphs,
        image:
          newsForm.image ||
          newsForm.fallbackImage ||
          'https://placehold.co/800x520/402872/FFFFFF?text=%D0%9D%D0%BE%D0%B2%D0%B8%D0%BD%D0%B0+%D0%9B%D1%96%D1%86%D0%B5%D1%8E',
        tagClass: newsForm.tagClass || 'bg-[#402872] text-white',
      };
    }

    const trans = newsForm.translations?.[targetLang] || {};
    const enHeParagraphs = trans.paragraphsText
      ? trans.paragraphsText.split('\n').map((p) => p.trim()).filter(Boolean)
      : trans.excerpt
      ? [trans.excerpt]
      : newsForm.paragraphsText
      ? newsForm.paragraphsText.split('\n').map((p) => p.trim()).filter(Boolean)
      : [];

    return {
      title:
        trans.title ||
        (newsForm.title ? `${newsForm.title} (${targetLang.toUpperCase()})` : targetLang === 'he' ? 'כותרת החדשות' : 'News Title'),
      tag: trans.tag || newsForm.tag || (targetLang === 'he' ? 'אירוע' : 'Event'),
      date: trans.date || (targetLang === 'he' ? 'לאחרונה בפייסבוק' : 'Recently on Facebook'),
      excerpt:
        trans.excerpt ||
        enHeParagraphs[0] ||
        newsForm.excerpt ||
        (targetLang === 'he' ? 'תקציר הידיעה...' : 'Brief news summary...'),
      paragraphs: enHeParagraphs.length > 0 ? enHeParagraphs : [trans.excerpt || 'Full text...'],
      image:
        newsForm.image ||
        newsForm.fallbackImage ||
        'https://placehold.co/800x520/402872/FFFFFF?text=%D0%9D%D0%BE%D0%B2%D0%B8%D0%BD%D0%B0+%D0%9B%D1%96%D1%86%D0%B5%D1%8E',
      tagClass: newsForm.tagClass || 'bg-[#402872] text-white',
    };
  };

  const handleSaveNews = async (e) => {
    e.preventDefault();
    if (!newsForm.title.trim()) {
      alert('Вкажіть заголовок новини (українською мовою)');
      return;
    }

    let enTitle = newsForm.translations?.en?.title?.trim() || '';
    let enExcerpt = newsForm.translations?.en?.excerpt?.trim() || '';
    let heTitle = newsForm.translations?.he?.title?.trim() || '';
    let heExcerpt = newsForm.translations?.he?.excerpt?.trim() || '';

    let activeTranslations = { ...(newsForm.translations || {}) };

    const missingLangs = [];
    if (!enTitle && !enExcerpt) missingLangs.push('en');
    if (!heTitle && !heExcerpt) missingLangs.push('he');

    if (missingLangs.length > 0) {
      setIsTranslating(true);
      try {
        const autoTrans = await autoTranslateNews(newsForm, missingLangs);
        if (autoTrans.en && missingLangs.includes('en')) {
          activeTranslations.en = { ...activeTranslations.en, ...autoTrans.en };
        }
        if (autoTrans.he && missingLangs.includes('he')) {
          activeTranslations.he = { ...activeTranslations.he, ...autoTrans.he };
        }
      } catch (err) {
        console.warn('[AdminPage] Auto-translation on submit fallback:', err);
      } finally {
        setIsTranslating(false);
      }
    }

    const paragraphs = newsForm.paragraphsText
      ? newsForm.paragraphsText.split('\n').map((p) => p.trim()).filter(Boolean)
      : [newsForm.excerpt || newsForm.title];

    const enParagraphs = activeTranslations?.en?.paragraphsText
      ? activeTranslations.en.paragraphsText.split('\n').map((p) => p.trim()).filter(Boolean)
      : (activeTranslations?.en?.excerpt ? [activeTranslations.en.excerpt] : []);

    const heParagraphs = activeTranslations?.he?.paragraphsText
      ? activeTranslations.he.paragraphsText.split('\n').map((p) => p.trim()).filter(Boolean)
      : (activeTranslations?.he?.excerpt ? [activeTranslations.he.excerpt] : []);

    const item = {
      ...newsForm,
      excerpt: newsForm.excerpt || paragraphs[0] || '',
      paragraphs,
      image:
        newsForm.image ||
        'https://placehold.co/800x520/402872/FFFFFF?text=%D0%9D%D0%BE%D0%B2%D0%B8%D0%BD%D0%B0+%D0%9B%D1%96%D1%86%D0%B5%D1%8E',
      translations: {
        en: {
          title: activeTranslations?.en?.title || newsForm.title,
          tag: activeTranslations?.en?.tag || newsForm.tag,
          date: activeTranslations?.en?.date || 'Recently on Facebook',
          excerpt: activeTranslations?.en?.excerpt || enParagraphs[0] || newsForm.excerpt,
          paragraphs: enParagraphs.length > 0 ? enParagraphs : paragraphs,
        },
        he: {
          title: activeTranslations?.he?.title || newsForm.title,
          tag: activeTranslations?.he?.tag || newsForm.tag,
          date: activeTranslations?.he?.date || 'לאחרונה בפייסבוק',
          excerpt: activeTranslations?.he?.excerpt || heParagraphs[0] || newsForm.excerpt,
          paragraphs: heParagraphs.length > 0 ? heParagraphs : paragraphs,
        },
      },
    };

    await lyceumApi.saveNewsItem(item);
    refreshAll();
    setIsEditingNews(false);
    setNewsForm({
      id: null,
      title: '',
      tag: 'Подія ліцею',
      tagClass: 'bg-[#402872] text-white',
      image: '',
      fallbackImage: 'https://placehold.co/800x520/402872/FFFFFF?text=%D0%9B%D1%96%D1%86%D0%B5%D0%B9+%D0%A8%D1%80%D0%B0%D0%B9%D0%B1%D0%B5%D1%80',
      date: 'Нещодавно',
      excerpt: '',
      paragraphsText: '',
      url: 'https://www.facebook.com/profile.php?id=61579996169858',
      translations: {
        en: { title: '', tag: '', date: 'Recently on Facebook', excerpt: '', paragraphsText: '' },
        he: { title: '', tag: '', date: 'לאחרונה בפייסבוק', excerpt: '', paragraphsText: '' },
      },
    });
    setNewsLangTab('uk');
    showToast('Новину успішно збережено з перекладами!');
  };

  const handleEditNews = (n) => {
    const baseEn = Array.isArray(BASE_NEWS?.en)
      ? BASE_NEWS.en.find((b) => String(b.id) === String(n.id))
      : null;
    const baseHe = Array.isArray(BASE_NEWS?.he)
      ? BASE_NEWS.he.find((b) => String(b.id) === String(n.id))
      : null;

    setNewsForm({
      id: n.id,
      title: n.title || '',
      tag: n.tag || 'Подія ліцею',
      tagClass: n.tagClass || 'bg-[#402872] text-white',
      image: n.image || '',
      fallbackImage: n.fallbackImage || '',
      date: n.date || 'Нещодавно',
      excerpt: n.excerpt || '',
      paragraphsText: Array.isArray(n.paragraphs) ? n.paragraphs.join('\n\n') : (n.excerpt || ''),
      url: n.url || '',
      translations: {
        en: {
          title: n.translations?.en?.title || baseEn?.title || '',
          tag: n.translations?.en?.tag || baseEn?.tag || '',
          date: n.translations?.en?.date || baseEn?.date || 'Recently on Facebook',
          excerpt: n.translations?.en?.excerpt || baseEn?.excerpt || '',
          paragraphsText: Array.isArray(n.translations?.en?.paragraphs)
            ? n.translations.en.paragraphs.join('\n\n')
            : baseEn?.paragraphs
            ? baseEn.paragraphs.join('\n\n')
            : (n.translations?.en?.excerpt || ''),
        },
        he: {
          title: n.translations?.he?.title || baseHe?.title || '',
          tag: n.translations?.he?.tag || baseHe?.tag || '',
          date: n.translations?.he?.date || baseHe?.date || 'לאחרונה בפייסבוק',
          excerpt: n.translations?.he?.excerpt || baseHe?.excerpt || '',
          paragraphsText: Array.isArray(n.translations?.he?.paragraphs)
            ? n.translations.he.paragraphs.join('\n\n')
            : baseHe?.paragraphs
            ? baseHe.paragraphs.join('\n\n')
            : (n.translations?.he?.excerpt || ''),
        },
      },
    });
    setNewsLangTab('uk');
    setIsEditingNews(true);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleDeleteNews = async (id) => {
    if (confirm('Видалити цю новину?')) {
      await lyceumApi.deleteNewsItem(id);
      refreshAll();
      showToast('Новину видалено.');
    }
  };

  // --- TEACHER / INVITE HANDLERS ---
  const handleSendInvite = async (e) => {
    e.preventDefault();
    if (!inviteEmail.trim()) {
      alert('Вкажіть email вчителя');
      return;
    }
    const res = await lyceumApi.createInvite(inviteEmail, inviteTeacherName);
    const token = res?.invite?.token || 'token';
    setInviteEmail('');
    setInviteTeacherName('');
    refreshAll();
    handleCopyInviteLink(token);
  };

  const handleDeleteInvite = async (id) => {
    if (confirm('Видалити це запрошення?')) {
      await lyceumApi.deleteInvite(id);
      refreshAll();
      showToast('Запрошення видалено.');
    }
  };

  const handleSaveManualTeacher = async (e) => {
    e.preventDefault();
    if (!teacherForm.fullName.trim() || !teacherForm.position.trim()) {
      alert('Заповніть ПІБ та посаду');
      return;
    }

    let activeTranslations = { ...(teacherForm.translations || {}) };
    const missingLangs = [];
    if (!activeTranslations.en?.fullName && !activeTranslations.en?.position) missingLangs.push('en');
    if (!activeTranslations.he?.fullName && !activeTranslations.he?.position) missingLangs.push('he');

    if (missingLangs.length > 0) {
      try {
        const autoTrans = await autoTranslateTeacherProfile(teacherForm, missingLangs);
        if (autoTrans.en && missingLangs.includes('en')) {
          activeTranslations.en = { ...activeTranslations.en, ...autoTrans.en };
        }
        if (autoTrans.he && missingLangs.includes('he')) {
          activeTranslations.he = { ...activeTranslations.he, ...autoTrans.he };
        }
      } catch (err) {
        console.warn('[AdminPage] Auto-translate teacher on submit fallback:', err);
      }
    }

    const tags = teacherForm.tagsString
      ? teacherForm.tagsString.split(',').map(t => t.trim()).filter(Boolean)
      : [teacherForm.position.trim()];

    const enTags = activeTranslations.en?.tagsString
      ? activeTranslations.en.tagsString.split(',').map(t => t.trim()).filter(Boolean)
      : (activeTranslations.en?.tags || tags);

    const heTags = activeTranslations.he?.tagsString
      ? activeTranslations.he.tagsString.split(',').map(t => t.trim()).filter(Boolean)
      : (activeTranslations.he?.tags || tags);

    const isEdit = !!teacherForm.id;

    await lyceumApi.saveTeacher({
      ...teacherForm,
      fullName: teacherForm.fullName.trim(),
      email: teacherForm.email?.trim() || '',
      position: teacherForm.position.trim(),
      category: teacherForm.category || 'languages',
      badge: teacherForm.badge?.trim() || 'Педагог ліцею',
      qualification: teacherForm.qualification?.trim() || '',
      quote: teacherForm.quote?.trim() || '',
      bio: teacherForm.bio?.trim() || '',
      tags,
      attestation2026: !!teacherForm.attestation2026,
      photo: teacherForm.photo?.trim() || `https://placehold.co/600x750/402872/FFFFFF?text=${encodeURIComponent(teacherForm.fullName.split(' ')[0] || 'Teacher')}`,
      translations: {
        en: {
          fullName: activeTranslations.en?.fullName || teacherForm.fullName.trim(),
          position: activeTranslations.en?.position || teacherForm.position.trim(),
          badge: activeTranslations.en?.badge || teacherForm.badge?.trim() || 'Lyceum Educator',
          qualification: activeTranslations.en?.qualification || teacherForm.qualification?.trim() || '',
          quote: activeTranslations.en?.quote || teacherForm.quote?.trim() || '',
          bio: activeTranslations.en?.bio || teacherForm.bio?.trim() || '',
          tags: enTags,
          tagsString: activeTranslations.en?.tagsString || teacherForm.tagsString,
        },
        he: {
          fullName: activeTranslations.he?.fullName || teacherForm.fullName.trim(),
          position: activeTranslations.he?.position || teacherForm.position.trim(),
          badge: activeTranslations.he?.badge || teacherForm.badge?.trim() || 'מחנך בליציאום',
          qualification: activeTranslations.he?.qualification || teacherForm.qualification?.trim() || '',
          quote: activeTranslations.he?.quote || teacherForm.quote?.trim() || '',
          bio: activeTranslations.he?.bio || teacherForm.bio?.trim() || '',
          tags: heTags,
          tagsString: activeTranslations.he?.tagsString || teacherForm.tagsString,
        }
      }
    });

    refreshAll();
    handleCancelTeacherForm();
    showToast(isEdit ? 'Дані викладача успішно оновлено!' : 'Викладача додано до колективу (з автоперекладом EN/HE)!');
  };

  const handleEditTeacher = (teacher) => {
    setTeacherForm({
      id: teacher.id,
      fullName: teacher.fullName || '',
      email: teacher.email || '',
      position: teacher.position || '',
      category: teacher.category || 'languages',
      badge: teacher.badge || '',
      qualification: teacher.qualification || '',
      quote: teacher.quote || '',
      bio: teacher.bio || '',
      tagsString: Array.isArray(teacher.tags) ? teacher.tags.join(', ') : (teacher.tags || ''),
      photo: teacher.photo || '',
      attestation2026: !!teacher.attestation2026,
      translations: teacher.translations || { en: {}, he: {} }
    });
    setShowManualTeacherForm(true);
    setTimeout(() => {
      const formElement = document.getElementById('manual-teacher-form');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 50);
  };

  const handleCancelTeacherForm = () => {
    setShowManualTeacherForm(false);
    setTeacherForm({
      id: null,
      fullName: '',
      email: '',
      position: '',
      category: 'languages',
      badge: 'Спеціаліст',
      qualification: 'Вища педагогічна освіта',
      quote: '',
      bio: '',
      tagsString: '',
      photo: '',
      attestation2026: false,
      translations: { en: {}, he: {} }
    });
  };

  const handleDeleteTeacher = async (id) => {
    if (confirm('Видалити цього вчителя з колективу?')) {
      if (teacherForm.id === id) {
        handleCancelTeacherForm();
      }
      await lyceumApi.deleteTeacher(id);
      refreshAll();
      showToast('Вчителя видалено.');
    }
  };

  // --- EDUCATION HANDLERS ---
  const handleAddSection = async (e) => {
    e.preventDefault();
    if (!sectionForm.title.trim()) return;

    let translations = { en: { title: '', description: '' }, he: { title: '', description: '' } };
    try {
      translations = await autoTranslateEducationSection(sectionForm, ['en', 'he']);
    } catch (err) {
      console.warn('[AdminPage] Auto-translate section error:', err);
    }

    await lyceumApi.saveEducationSection({
      ...sectionForm,
      translations,
    });
    setSectionForm({ title: '', description: '' });
    setShowAddSection(false);
    refreshAll();
    showToast('Розділ освітнього процесу додано (з автоперекладом EN & HE)!');
  };

  const handleDeleteSection = async (secId) => {
    if (confirm('Видалити цей розділ і всі його вкладення?')) {
      await lyceumApi.deleteEducationSection(secId);
      refreshAll();
      showToast('Розділ видалено.');
    }
  };

  const handleAddAttachment = async (e) => {
    e.preventDefault();
    if (!attachmentForm.title.trim() || !selectedSectionForAttachment) return;

    let translations = { en: { title: '' }, he: { title: '' } };
    try {
      translations = await autoTranslateAttachment(attachmentForm, ['en', 'he']);
    } catch (err) {
      console.warn('[AdminPage] Auto-translate attachment error:', err);
    }

    await lyceumApi.addEducationAttachment(selectedSectionForAttachment, {
      ...attachmentForm,
      translations,
    });
    setAttachmentForm({ title: '', type: 'pdf', size: '1.2 MB', url: '' });
    setSelectedSectionForAttachment(null);
    refreshAll();
    showToast('Матеріал/документ додано до розділу (з автоперекладом EN & HE)!');
  };

  const handleDeleteAttachment = async (secId, attId) => {
    if (confirm('Видалити цей файл/посилання?')) {
      await lyceumApi.deleteEducationAttachment(secId, attId);
      refreshAll();
      showToast('Вкладення видалено.');
    }
  };

  const handleResetDefaults = () => {
    if (confirm('Скинути всі внесені зміни та повернути початкові дані сайту?')) {
      adminStore.resetAllToDefaults();
      refreshAll();
      showToast('Дані скинуто до початкових.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Toast notification */}
        {notification && (
          <div className="admin-toast">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="text-sm font-medium">{notification}</span>
          </div>
        )}

        {/* Top Header */}
        <div className="admin-card mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="page-badge-purple mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FA6B03]" />
              <span>Панель керування контентом ліцею</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Адміністративна панель
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Керування новинами, педколективом, запрошеннями онбордингу та матеріалами освітнього процесу (працює локально з візуалізацією).
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setShowAiSettingsModal(true)}
              className="btn-outline text-xs flex items-center gap-1.5 border-purple-200 hover:border-purple-300 text-purple-900 bg-purple-50/50"
              title="Налаштування API ключа AI-перекладача"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FA6B03]" />
              <span>AI-перекладач {geminiApiKeyInput ? '(Підключено)' : '(Налаштувати)'}</span>
            </button>

            <button
              onClick={handleResetDefaults}
              className="btn-outline text-xs"
              title="Відновити початкові демонстраційні дані"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Скинути до дефолту</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8 bg-white/70 backdrop-blur-md p-1.5 rounded-2xl border border-slate-200/80 w-fit">
          <button
            onClick={() => setActiveTab('news')}
            className={`admin-tab-btn ${
              activeTab === 'news'
                ? 'admin-tab-btn-active'
                : 'admin-tab-btn-inactive'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>Новини ліцею ({newsList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('staff')}
            className={`admin-tab-btn ${
              activeTab === 'staff'
                ? 'admin-tab-btn-active'
                : 'admin-tab-btn-inactive'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Педагоги & Онбординг ({staffData?.members?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('education')}
            className={`admin-tab-btn ${
              activeTab === 'education'
                ? 'admin-tab-btn-active'
                : 'admin-tab-btn-inactive'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Освітній процес & Атачменти ({educationData?.sections?.length || 0})</span>
          </button>
        </div>

        {/* ================= TAB 1: NEWS ================= */}
        {activeTab === 'news' && (
          <div className="space-y-8">
            {/* News editor card */}
            <div className="admin-card">
              <div className="admin-card-header">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#402872]/10 text-[#402872] flex items-center justify-center">
                    <Edit3 className="w-4 h-4" />
                  </div>
                  <h2 className="admin-card-title">
                    {isEditingNews ? 'Редагування новини' : 'Додати нову публікацію / новину'}
                  </h2>
                </div>

                {isEditingNews && (
                  <button
                    onClick={() => {
                      setIsEditingNews(false);
                      setNewsForm({
                        id: null,
                        title: '',
                        tag: 'Подія ліцею',
                        tagClass: 'bg-[#402872] text-white',
                        image: '',
                        fallbackImage: '',
                        date: 'Нещодавно',
                        excerpt: '',
                        paragraphsText: '',
                        url: ''
                      });
                    }}
                    className="text-xs text-slate-500 hover:text-slate-800 underline"
                  >
                    Скасувати редагування
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveNews} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="form-label">
                      URL зображення
                    </label>
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/... або посилання на фото"
                      value={newsForm.image}
                      onChange={(e) => setNewsForm({ ...newsForm, image: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="form-label">
                      Посилання на першоджерело / Facebook
                    </label>
                    <input
                      type="text"
                      placeholder="https://www.facebook.com/..."
                      value={newsForm.url}
                      onChange={(e) => setNewsForm({ ...newsForm, url: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                {/* Multilingual tabs & AI translation bar */}
                <div className="border border-slate-200 rounded-xl p-2 bg-slate-50/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 overflow-x-auto p-0.5">
                    <button
                      type="button"
                      onClick={() => setNewsLangTab('uk')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        newsLangTab === 'uk'
                          ? 'bg-white text-[#402872] shadow-sm border border-slate-200/80'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <span>🇺🇦</span>
                      <span>Українська (UK)</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500" title="Основна мова" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setNewsLangTab('en')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        newsLangTab === 'en'
                          ? 'bg-white text-[#402872] shadow-sm border border-slate-200/80'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <span>🇬🇧</span>
                      <span>English (EN)</span>
                      {newsForm.translations?.en?.title ? (
                        <span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                          ✓
                        </span>
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-slate-300" title="Не заповнено" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setNewsLangTab('he')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        newsLangTab === 'he'
                          ? 'bg-white text-[#402872] shadow-sm border border-slate-200/80'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <span>🇮🇱</span>
                      <span>עברית (HE)</span>
                      {newsForm.translations?.he?.title ? (
                        <span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                          ✓
                        </span>
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-slate-300" title="Не заповнено" />
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 px-1">
                    <button
                      type="button"
                      disabled={isTranslating}
                      onClick={() => handleAutoTranslate(null, true)}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-[#402872] to-[#00828F] text-white hover:opacity-95 disabled:opacity-50 transition-all flex items-center gap-1.5 shadow-sm"
                      title="Перекласти заголовок, опис та текст на англійську та іврит і переглянути результат"
                    >
                      {isTranslating ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5 text-[#FA6B03]" />
                      )}
                      <span>{isTranslating ? 'Перекладаємо...' : 'Перекласти'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setNewsModalLang(newsLangTab === 'he' ? 'he' : 'en');
                        setShowNewsPreviewModal(true);
                      }}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white text-slate-700 hover:text-[#402872] hover:bg-slate-50 border border-slate-200 shadow-sm transition-all flex items-center gap-1.5"
                      title="Попередній перегляд результатів перекладу у модальному вікні"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#00828F]" />
                      <span>Попередній перегляд</span>
                    </button>
                  </div>
                </div>

                {/* UKRAINIAN TAB */}
                {newsLangTab === 'uk' && (
                  <div className="space-y-5 animate-in fade-in duration-200">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                      <div className="md:col-span-8">
                        <label className="form-label">
                          Заголовок новини (UK) <span className="text-[#FA6B03]">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="напр. Відкриття нового STEM-простору ліцею..."
                          value={newsForm.title}
                          onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                          className="form-input"
                        />
                      </div>

                      <div className="md:col-span-4">
                        <label className="form-label">
                          Тег / Рубрика (UK)
                        </label>
                        <input
                          type="text"
                          placeholder="Спорт, eTwinning, Події..."
                          value={newsForm.tag}
                          onChange={(e) => setNewsForm({ ...newsForm, tag: e.target.value })}
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="form-label">
                        Короткий опис (UK) (для картки на головній)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="1-2 речення для попереднього перегляду..."
                        value={newsForm.excerpt}
                        onChange={(e) => setNewsForm({ ...newsForm, excerpt: e.target.value })}
                        className="form-textarea resize-none"
                      />
                    </div>

                    <div>
                      <label className="form-label">
                        Повний текст публікації (UK) (кожен абзац з нового рядка)
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Повний зміст новини для модального вікна..."
                        value={newsForm.paragraphsText}
                        onChange={(e) => setNewsForm({ ...newsForm, paragraphsText: e.target.value })}
                        className="form-textarea"
                      />
                    </div>
                  </div>
                )}

                {/* ENGLISH TAB */}
                {newsLangTab === 'en' && (
                  <div className="space-y-5 animate-in fade-in duration-200">
                    <div className="p-3 bg-sky-50 border border-sky-100 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-sky-800">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-sky-600 flex-shrink-0" />
                        <span>Тексти для англійської версії (EN). Якщо залишити порожніми, відображатиметься українська версія.</span>
                      </div>
                      <button
                        type="button"
                        disabled={isTranslating}
                        onClick={() => handleAutoTranslate('en', true)}
                        className="px-2.5 py-1 rounded bg-sky-600 hover:bg-sky-700 text-white font-medium flex items-center gap-1 text-[11px] self-start sm:self-auto"
                      >
                        <Wand2 className="w-3 h-3" />
                        <span>{isTranslating ? 'Перекладаємо...' : 'Перекласти (EN)'}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                      <div className="md:col-span-8">
                        <label className="form-label">
                          News Title (EN)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Opening of the new STEM space..."
                          value={newsForm.translations?.en?.title || ''}
                          onChange={(e) =>
                            setNewsForm({
                              ...newsForm,
                              translations: {
                                ...newsForm.translations,
                                en: {
                                  ...(newsForm.translations?.en || {}),
                                  title: e.target.value,
                                },
                              },
                            })
                          }
                          className="form-input"
                        />
                      </div>

                      <div className="md:col-span-4">
                        <label className="form-label">
                          Tag / Category (EN)
                        </label>
                        <input
                          type="text"
                          placeholder="Sports, eTwinning, Events..."
                          value={newsForm.translations?.en?.tag || ''}
                          onChange={(e) =>
                            setNewsForm({
                              ...newsForm,
                              translations: {
                                ...newsForm.translations,
                                en: {
                                  ...(newsForm.translations?.en || {}),
                                  tag: e.target.value,
                                },
                              },
                            })
                          }
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="form-label">
                        Short Excerpt (EN)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="1-2 sentences for preview card..."
                        value={newsForm.translations?.en?.excerpt || ''}
                        onChange={(e) =>
                          setNewsForm({
                            ...newsForm,
                            translations: {
                              ...newsForm.translations,
                              en: {
                                ...(newsForm.translations?.en || {}),
                                excerpt: e.target.value,
                              },
                            },
                          })
                        }
                        className="form-textarea resize-none"
                      />
                    </div>

                    <div>
                      <label className="form-label">
                        Full Article Text (EN) (each paragraph on a new line)
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Full news text for modal window..."
                        value={newsForm.translations?.en?.paragraphsText || ''}
                        onChange={(e) =>
                          setNewsForm({
                            ...newsForm,
                            translations: {
                              ...newsForm.translations,
                              en: {
                                ...(newsForm.translations?.en || {}),
                                paragraphsText: e.target.value,
                              },
                            },
                          })
                        }
                        className="form-textarea"
                      />
                    </div>
                  </div>
                )}

                {/* HEBREW TAB */}
                {newsLangTab === 'he' && (
                  <div className="space-y-5 animate-in fade-in duration-200">
                    <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-900">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-amber-600 flex-shrink-0" />
                        <span>טקסטים לגרסה בעברית (HE, RTL). אם שדות אלו יישארו ריקים, יוצג הטקסט באוקראינית.</span>
                      </div>
                      <button
                        type="button"
                        disabled={isTranslating}
                        onClick={() => handleAutoTranslate('he', true)}
                        className="px-2.5 py-1 rounded bg-amber-600 hover:bg-amber-700 text-white font-medium flex items-center gap-1 text-[11px] self-start sm:self-auto"
                      >
                        <Wand2 className="w-3 h-3" />
                        <span>{isTranslating ? 'Перекладаємо...' : 'Перекласти (HE)'}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                      <div className="md:col-span-8">
                        <label className="form-label">
                          כותרת הידיעה (HE)
                        </label>
                        <input
                          type="text"
                          dir="rtl"
                          placeholder="כותרת הידיעה בעברית..."
                          value={newsForm.translations?.he?.title || ''}
                          onChange={(e) =>
                            setNewsForm({
                              ...newsForm,
                              translations: {
                                ...newsForm.translations,
                                he: {
                                  ...(newsForm.translations?.he || {}),
                                  title: e.target.value,
                                },
                              },
                            })
                          }
                          className="form-input text-right"
                        />
                      </div>

                      <div className="md:col-span-4">
                        <label className="form-label">
                          תגית / קטגוריה (HE)
                        </label>
                        <input
                          type="text"
                          dir="rtl"
                          placeholder="ספורט, אירועים..."
                          value={newsForm.translations?.he?.tag || ''}
                          onChange={(e) =>
                            setNewsForm({
                              ...newsForm,
                              translations: {
                                ...newsForm.translations,
                                he: {
                                  ...(newsForm.translations?.he || {}),
                                  tag: e.target.value,
                                },
                              },
                            })
                          }
                          className="form-input text-right"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="form-label">
                        תקציר קצר (HE)
                      </label>
                      <textarea
                        rows={2}
                        dir="rtl"
                        placeholder="תקציר להצגה בכרטיסייה..."
                        value={newsForm.translations?.he?.excerpt || ''}
                        onChange={(e) =>
                          setNewsForm({
                            ...newsForm,
                            translations: {
                              ...newsForm.translations,
                              he: {
                                ...(newsForm.translations?.he || {}),
                                excerpt: e.target.value,
                              },
                            },
                          })
                        }
                        className="form-textarea resize-none text-right"
                      />
                    </div>

                    <div>
                      <label className="form-label">
                        תוכן הידיעה המלא (HE) (כל פסקה בשורה חדשה)
                      </label>
                      <textarea
                        rows={4}
                        dir="rtl"
                        placeholder="הטקסט המלא עבור חלון המודל..."
                        value={newsForm.translations?.he?.paragraphsText || ''}
                        onChange={(e) =>
                          setNewsForm({
                            ...newsForm,
                            translations: {
                              ...newsForm.translations,
                              he: {
                                ...(newsForm.translations?.he || {}),
                                paragraphsText: e.target.value,
                              },
                            },
                          })
                        }
                        className="form-textarea text-right"
                      />
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="submit"
                    className="btn-primary"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isEditingNews ? 'Оновити новину' : 'Опублікувати новину'}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* News list */}
            <div className="admin-card">
              <h2 className="admin-card-title mb-6 pb-4 border-b border-slate-100">
                Опубліковані новини ({newsList.length})
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {newsList.map((item) => (
                  <div
                    key={item.id}
                    className="group border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50 flex flex-col justify-between hover:border-[#402872]/40 transition-all"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-slate-200 overflow-hidden relative">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = item.fallbackImage || 'https://placehold.co/800x520/402872/FFFFFF?text=%D0%9B%D1%96%D1%86%D0%B5%D0%B9';
                          }}
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#402872] text-white text-xs font-semibold">
                          {item.tag}
                        </span>
                      </div>

                      <div className="p-4">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs text-slate-400">{item.date}</span>
                          <div className="flex items-center gap-1">
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800" title="Українська версія (за замовчуванням)">
                              UA
                            </span>
                            <span
                              className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                item.translations?.en?.title || item.translations?.en?.excerpt
                                  ? 'bg-sky-100 text-sky-800'
                                  : 'bg-slate-100 text-slate-400'
                              }`}
                              title={item.translations?.en?.title ? 'English translation available' : 'No English translation'}
                            >
                              EN
                            </span>
                            <span
                              className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                item.translations?.he?.title || item.translations?.he?.excerpt
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-slate-100 text-slate-400'
                              }`}
                              title={item.translations?.he?.title ? 'Hebrew translation available' : 'No Hebrew translation'}
                            >
                              HE
                            </span>
                          </div>
                        </div>
                        <h3 className="font-bold text-slate-900 text-sm line-clamp-2 leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs text-slate-600 line-clamp-2">
                          {item.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 pt-0 border-t border-slate-200/60 mt-3 flex items-center justify-between">
                      <span className="text-[11px] text-slate-400 font-mono">ID: {item.id}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditNews(item)}
                          className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-[#402872] hover:border-[#402872] transition-colors"
                          title="Редагувати"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteNews(item.id)}
                          className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-rose-600 hover:border-rose-400 transition-colors"
                          title="Видалити"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: STAFF & ONBOARDING ================= */}
        {activeTab === 'staff' && (
          <div className="space-y-8">
            
            {/* Invite generator card */}
            <div className="bg-gradient-to-br from-[#402872] to-[#261743] rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
              <div className="relative z-10 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold uppercase tracking-wider mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#FA6B03]" />
                  <span>Онбординг нових вчителів</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                  Генерація та копіювання посилання для вчителя
                </h2>
                <p className="mt-2 text-slate-200 text-sm leading-relaxed">
                  Введіть email викладача або скопіюйте пряме посилання. Система створить персональне посилання на сторінку онбордингу, де вчитель зможе самостійно сфотографуватися з телефона або завантажити фото та заповнити свою анкету для сайту.
                </p>

                <form onSubmit={handleSendInvite} className="mt-6 flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="ПІБ вчителя (необов'язково)"
                    value={inviteTeacherName}
                    onChange={(e) => setInviteTeacherName(e.target.value)}
                    className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:bg-white focus:text-slate-900 focus:outline-hidden text-sm flex-1 transition-all"
                  />
                  <input
                    type="email"
                    required
                    placeholder="teacher.name@gmail.com"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:bg-white focus:text-slate-900 focus:outline-hidden text-sm flex-1 transition-all"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#FA6B03] hover:bg-[#e05e00] text-white font-bold text-sm transition-colors shadow-sm shrink-0 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Створити та скопіювати</span>
                  </button>
                </form>

                <div className="mt-4 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-[#FA6B03]" />
                    <span>Потрібне пряме посилання без прив'язки до email?</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyGeneralOnboardingLink}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold transition-colors cursor-pointer"
                  >
                    {copiedToken === 'general' ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedToken === 'general' ? 'Загальне посилання скопійовано!' : 'Скопіювати загальне посилання онбордингу'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Active Invites List */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100 flex items-center justify-between">
                <span>Згенеровані посилання онбордингу ({invites.length})</span>
                <span className="text-xs text-slate-400 font-normal">Скопіюйте посилання та надішліть викладачу</span>
              </h2>

              {invites.length === 0 ? (
                <div className="text-sm text-slate-400 py-4 text-center">Немає активних запрошень</div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {invites.map((inv) => {
                    const inviteUrl = getOnboardingUrl(inv.token);
                    return (
                      <div key={inv.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="font-semibold text-slate-900 text-sm">{inv.fullName || 'Новий вчитель'}</span>
                            <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold ${
                              inv.status === 'completed' 
                                ? 'bg-emerald-100 text-emerald-800' 
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {inv.status === 'completed' ? 'Профіль заповнено' : 'Очікує заповнення'}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                            <span>Email: <strong className="text-slate-700">{inv.email}</strong></span>
                            <span>Створено: {inv.createdAt}</span>
                          </div>
                          <div className="mt-2 flex items-center gap-2">
                            <input
                              type="text"
                              readOnly
                              value={inviteUrl}
                              onClick={(e) => e.target.select()}
                              className="text-[11px] font-mono bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-600 w-full max-w-md select-all"
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => handleCopyInviteLink(inv.token)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                              copiedToken === inv.token
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {copiedToken === inv.token ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedToken === inv.token ? 'Скопійовано!' : 'Копіювати посилання'}</span>
                          </button>

                          <a
                            href={inviteUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-[#402872]/10 text-[#402872] hover:bg-[#402872]/20 transition-colors"
                            title="Відкрити сторінку заповнення"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Відкрити</span>
                          </a>

                          <button
                            onClick={() => handleDeleteInvite(inv.id)}
                            className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Видалити запрошення"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Current Staff List + Add Manual Teacher */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-100 gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Педагогічний склад на сайті ({staffData?.members?.length || 0})
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Відображається на сторінці <Link to="/teaching-staff" className="text-[#402872] underline font-medium">/teaching-staff</Link>
                  </p>
                </div>

                <button
                  onClick={() => {
                    if (showManualTeacherForm && teacherForm.id) {
                      handleCancelTeacherForm();
                      setShowManualTeacherForm(true);
                    } else {
                      if (showManualTeacherForm) {
                        handleCancelTeacherForm();
                      } else {
                        setShowManualTeacherForm(true);
                      }
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00828F] hover:bg-[#006974] text-white text-xs font-semibold transition-colors shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>{showManualTeacherForm && !teacherForm.id ? 'Закрити форму' : 'Додати вчителя вручну'}</span>
                </button>
              </div>

              {/* Manual teacher form */}
              {showManualTeacherForm && (
                <form id="manual-teacher-form" onSubmit={handleSaveManualTeacher} className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
                    <div className="flex items-center gap-2">
                      {teacherForm.id ? (
                        <span className="p-1 rounded-md bg-[#402872]/10 text-[#402872]">
                          <Edit3 className="w-4 h-4" />
                        </span>
                      ) : (
                        <span className="p-1 rounded-md bg-[#00828F]/10 text-[#00828F]">
                          <Plus className="w-4 h-4" />
                        </span>
                      )}
                      <h3 className="font-bold text-sm text-slate-900">
                        {teacherForm.id ? `Редагування педагога: ${teacherForm.fullName || ''}` : 'Швидке додавання педагога'}
                      </h3>
                    </div>
                    {teacherForm.id && (
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#402872]/10 text-[#402872] font-semibold">
                        Режим редагування
                      </span>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="form-label">ПІБ *</label>
                      <input
                        type="text"
                        required
                        placeholder="Шевченко Оксана Іванівна"
                        value={teacherForm.fullName}
                        onChange={(e) => setTeacherForm({ ...teacherForm, fullName: e.target.value })}
                        className="form-input text-xs"
                      />
                    </div>
                    <div>
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        placeholder="teacher@sflyceum.com"
                        value={teacherForm.email}
                        onChange={(e) => setTeacherForm({ ...teacherForm, email: e.target.value })}
                        className="form-input text-xs"
                      />
                    </div>
                    <div>
                      <label className="form-label">Посада *</label>
                      <input
                        type="text"
                        required
                        placeholder="Учитель англійської мови"
                        value={teacherForm.position}
                        onChange={(e) => setTeacherForm({ ...teacherForm, position: e.target.value })}
                        className="form-input text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="form-label">Категорія</label>
                      <select
                        value={teacherForm.category}
                        onChange={(e) => setTeacherForm({ ...teacherForm, category: e.target.value })}
                        className="form-select text-xs"
                      >
                        {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Бейдж / Звання</label>
                      <input
                        type="text"
                        placeholder="Старший вчитель"
                        value={teacherForm.badge}
                        onChange={(e) => setTeacherForm({ ...teacherForm, badge: e.target.value })}
                        className="form-input text-xs"
                      />
                    </div>
                    <div>
                      <label className="form-label">Кваліфікація / Освіта</label>
                      <input
                        type="text"
                        placeholder="Вища педагогічна освіта"
                        value={teacherForm.qualification}
                        onChange={(e) => setTeacherForm({ ...teacherForm, qualification: e.target.value })}
                        className="form-input text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">URL Фото</label>
                      <input
                        type="text"
                        placeholder="https://..."
                        value={teacherForm.photo}
                        onChange={(e) => setTeacherForm({ ...teacherForm, photo: e.target.value })}
                        className="form-input text-xs"
                      />
                    </div>
                    <div>
                      <label className="form-label">Ключові предмети / Теги (через кому)</label>
                      <input
                        type="text"
                        placeholder="Англійська мова, Зарубіжна література"
                        value={teacherForm.tagsString}
                        onChange={(e) => setTeacherForm({ ...teacherForm, tagsString: e.target.value })}
                        className="form-input text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Педагогічне кредо / Цитата</label>
                    <input
                      type="text"
                      placeholder="Цитата вчителя"
                      value={teacherForm.quote}
                      onChange={(e) => setTeacherForm({ ...teacherForm, quote: e.target.value })}
                      className="form-input text-xs"
                    />
                  </div>

                  <div>
                    <label className="form-label">Про вчителя / Біографія</label>
                    <textarea
                      rows={2}
                      placeholder="Короткий опис досвіду, досягнень або підходу до викладання..."
                      value={teacherForm.bio}
                      onChange={(e) => setTeacherForm({ ...teacherForm, bio: e.target.value })}
                      className="form-textarea text-xs resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="attestation2026_checkbox"
                      checked={teacherForm.attestation2026}
                      onChange={(e) => setTeacherForm({ ...teacherForm, attestation2026: e.target.checked })}
                      className="w-4 h-4 rounded text-[#402872] focus:ring-[#402872] border-slate-300 cursor-pointer"
                    />
                    <label htmlFor="attestation2026_checkbox" className="text-xs font-medium text-slate-700 cursor-pointer">
                      Атестація 2026 (викладач проходить атестацію у 2026 році)
                    </label>
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-200/80">
                    <button
                      type="button"
                      onClick={handleCancelTeacherForm}
                      className="btn-outline text-xs"
                    >
                      Скасувати
                    </button>
                    <button
                      type="submit"
                      className="btn-primary text-xs"
                    >
                      {teacherForm.id ? 'Зберегти зміни' : 'Зберегти викладача'}
                    </button>
                  </div>
                </form>
              )}

              {/* Staff grid */}
              {(!staffData?.members || staffData.members.length === 0) ? (
                <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl p-6">
                  <Users className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm font-semibold text-slate-600">Список педагогів порожній</p>
                  <p className="text-xs text-slate-400 mt-1">Додайте першого викладача вручну або надішліть запрошення на онбординг.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {staffData.members.map((teacher) => (
                    <div
                      key={teacher.id}
                      className={`p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                        teacherForm.id === teacher.id
                          ? 'border-[#402872] bg-[#402872]/5 ring-2 ring-[#402872]/20'
                          : 'border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-slate-300 hover:shadow-xs'
                      }`}
                    >
                      <img
                        src={teacher.photo}
                        alt={teacher.fullName}
                        onError={(e) => {
                          e.currentTarget.src = `https://placehold.co/100x120/402872/FFFFFF?text=${encodeURIComponent(teacher.fullName?.split(' ')[0] || 'Teacher')}`;
                        }}
                        className="w-16 h-20 rounded-xl object-cover object-top shrink-0 bg-slate-200"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#00828F] block truncate">
                          {teacher.position}
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm truncate">{teacher.fullName}</h4>
                        {teacher.email && (
                          <div className="flex items-center gap-1 text-[11px] text-slate-500 truncate mt-0.5" title={teacher.email}>
                            <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                            <span className="truncate">{teacher.email}</span>
                          </div>
                        )}
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">{teacher.badge || teacher.qualification}</p>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 truncate max-w-[120px]">
                            {CATEGORIES.find(c => c.id === teacher.category)?.label || teacher.category}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => handleEditTeacher(teacher)}
                              className="text-slate-400 hover:text-[#402872] p-1.5 rounded-lg hover:bg-white transition-colors cursor-pointer"
                              title="Редагувати дані викладача"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteTeacher(teacher.id)}
                              className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                              title="Видалити"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* ================= TAB 3: EDUCATION ================= */}
        {activeTab === 'education' && (
          <div className="space-y-8">
            
            <div className="admin-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Управління вкладкою «Освітній процес»
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Додавайте навчальні секції, накази, розклад, програми та файли-атачменти (PDF, DOC, посилання).
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to="/education"
                  target="_blank"
                  className="btn-outline text-xs"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Переглянути сторінку</span>
                </Link>

                <button
                  onClick={() => setShowAddSection(!showAddSection)}
                  className="btn-primary text-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Додати новий розділ</span>
                </button>
              </div>
            </div>

            {/* Add Section Form */}
            {showAddSection && (
              <form onSubmit={handleAddSection} className="admin-card space-y-4">
                <h3 className="font-bold text-slate-900 text-base">Створити новий розділ освітнього процесу</h3>
                <div>
                  <label className="form-label">Назва розділу *</label>
                  <input
                    type="text"
                    required
                    placeholder="напр. Дистанційне навчання та цифрові платформи"
                    value={sectionForm.title}
                    onChange={(e) => setSectionForm({ ...sectionForm, title: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="form-label">Опис розділу</label>
                  <textarea
                    rows={2}
                    placeholder="Коротке роз'яснення змісту розділу..."
                    value={sectionForm.description}
                    onChange={(e) => setSectionForm({ ...sectionForm, description: e.target.value })}
                    className="form-textarea resize-none"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddSection(false)}
                    className="btn-outline text-xs"
                  >
                    Скасувати
                  </button>
                  <button
                    type="submit"
                    className="btn-primary text-xs"
                  >
                    Створити розділ
                  </button>
                </div>
              </form>
            )}

            {/* Sections & Attachments List */}
            <div className="space-y-6">
              {(educationData?.sections || []).map((section) => (
                <div
                  key={section.id}
                  className="admin-card space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-100">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{section.title}</h3>
                      {section.description && (
                        <p className="text-sm text-slate-600 mt-1">{section.description}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setSelectedSectionForAttachment(section.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#00828F]/10 text-[#00828F] hover:bg-[#00828F]/20 text-xs font-semibold transition-colors"
                      >
                        <Paperclip className="w-3.5 h-3.5" />
                        <span>Додати файл / посилання</span>
                      </button>

                      <button
                        onClick={() => handleDeleteSection(section.id)}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Видалити розділ"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Add Attachment modal/box for this section */}
                  {selectedSectionForAttachment === section.id && (
                    <form onSubmit={handleAddAttachment} className="p-5 rounded-2xl bg-[#F8F9FB] border border-slate-200 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800 uppercase">Нове вкладення до: {section.title}</span>
                        <button
                          type="button"
                          onClick={() => setSelectedSectionForAttachment(null)}
                          className="text-xs text-slate-400 hover:text-slate-700"
                        >
                          Закрити
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                        <div className="sm:col-span-6">
                          <label className="form-label">Назва документу/матеріалу *</label>
                          <input
                            type="text"
                            required
                            placeholder="напр. Навчальний план на 2026/2027 н.р."
                            value={attachmentForm.title}
                            onChange={(e) => setAttachmentForm({ ...attachmentForm, title: e.target.value })}
                            className="form-input text-xs"
                          />
                        </div>

                        <div className="sm:col-span-3">
                          <label className="form-label">Тип матеріалу</label>
                          <select
                            value={attachmentForm.type}
                            onChange={(e) => setAttachmentForm({ ...attachmentForm, type: e.target.value })}
                            className="form-select text-xs"
                          >
                            <option value="pdf">PDF Документ</option>
                            <option value="doc">Word / Excel (DOC)</option>
                            <option value="link">Веб-посилання</option>
                            <option value="image">Зображення / Інфографіка</option>
                          </select>
                        </div>

                        <div className="sm:col-span-3">
                          <label className="form-label">Розмір або мітка</label>
                          <input
                            type="text"
                            placeholder="1.4 MB"
                            value={attachmentForm.size}
                            onChange={(e) => setAttachmentForm({ ...attachmentForm, size: e.target.value })}
                            className="form-input text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="form-label">URL файлу або посилання</label>
                        <input
                          type="text"
                          placeholder="https://sflyceum.com/uploads/... або https://..."
                          value={attachmentForm.url}
                          onChange={(e) => setAttachmentForm({ ...attachmentForm, url: e.target.value })}
                          className="form-input text-xs"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setSelectedSectionForAttachment(null)}
                          className="btn-outline text-xs"
                        >
                          Скасувати
                        </button>
                        <button
                          type="submit"
                          className="btn-teal text-xs"
                        >
                          Додати вкладення
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Attachments grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(section.attachments || []).map((att) => (
                      <div
                        key={att.id}
                        className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-[#00828F]/40 transition-all flex items-center justify-between gap-3 shadow-2xs"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            att.type === 'pdf' ? 'bg-rose-50 text-rose-600' :
                            att.type === 'doc' ? 'bg-blue-50 text-blue-600' :
                            att.type === 'link' ? 'bg-emerald-50 text-emerald-600' :
                            'bg-[#402872]/10 text-[#402872]'
                          }`}>
                            <FileText className="w-5 h-5" />
                          </div>

                          <div className="min-w-0">
                            <h4 className="font-semibold text-xs sm:text-sm text-slate-900 truncate">
                              {att.title}
                            </h4>
                            <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                              <span className="uppercase font-bold text-[10px] text-slate-500">{att.type}</span>
                              {att.size && <span>• {att.size}</span>}
                              {att.date && <span>• {att.date}</span>}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {att.url && (
                            <a
                              href={att.url}
                              target="_blank"
                              rel="noreferrer"
                              className="p-2 text-slate-400 hover:text-[#00828F]"
                              title="Переглянути"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                          <button
                            onClick={() => handleDeleteAttachment(section.id, att.id)}
                            className="p-2 text-slate-400 hover:text-rose-600"
                            title="Видалити"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {(!section.attachments || section.attachments.length === 0) && (
                    <div className="text-xs text-slate-400 py-3 text-center border border-dashed border-slate-200 rounded-xl">
                      В цьому розділі поки немає доданих файлів або матеріалів
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        )}

      </div>

      {/* NEWS TRANSLATION PREVIEW POPUP MODAL */}
      {showNewsPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-5xl w-full p-5 sm:p-6 shadow-2xl border border-slate-100 relative my-auto max-h-[92vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#402872] to-[#00828F] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Languages className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                    Попередній перегляд результатів перекладу
                  </h3>
                  <p className="text-xs text-slate-500">
                    Перевірте вигляд новини на сайті різними мовами
                  </p>
                </div>
              </div>

              {/* Language Switcher Tabs */}
              <div className="flex items-center gap-2">
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setNewsModalLang('en')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                      newsModalLang === 'en'
                        ? 'bg-white text-[#402872] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>🇬🇧</span>
                    <span>English (EN)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setNewsModalLang('he')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                      newsModalLang === 'he'
                        ? 'bg-white text-[#402872] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>🇮🇱</span>
                    <span>עברית (HE)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setNewsModalLang('uk')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                      newsModalLang === 'uk'
                        ? 'bg-white text-[#402872] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>🇺🇦</span>
                    <span>Українська (UK)</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowNewsPreviewModal(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                  title="Закрити"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body: Two Columns (Form editor + Live Card & Article preview) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start overflow-y-auto py-4 pr-1 my-2">
              
              {/* Left Column: Editable Translation Fields */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Edit3 className="w-3.5 h-3.5 text-[#00828F]" />
                    <span>
                      {newsModalLang === 'en'
                        ? 'Редагування перекладу (English)'
                        : newsModalLang === 'he'
                        ? 'Редагування перекладу (עברית)'
                        : 'Оригінальний текст (Українська)'}
                    </span>
                  </span>

                  {newsModalLang !== 'uk' && (
                    <button
                      type="button"
                      disabled={isTranslating}
                      onClick={() => handleAutoTranslate(newsModalLang, false)}
                      className="inline-flex items-center gap-1 text-xs text-[#00828F] hover:text-[#00606B] font-semibold underline disabled:opacity-50"
                    >
                      <RotateCcw className={`w-3 h-3 ${isTranslating ? 'animate-spin' : ''}`} />
                      <span>{isTranslating ? 'Перекладаємо...' : 'Перекласти знову'}</span>
                    </button>
                  )}
                </div>

                {newsModalLang === 'uk' ? (
                  <div className="space-y-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Заголовок новини (UK)
                      </label>
                      <input
                        type="text"
                        value={newsForm.title}
                        onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                        className="form-input text-sm bg-white"
                        placeholder="Заголовок..."
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Тег / Рубрика (UK)
                      </label>
                      <input
                        type="text"
                        value={newsForm.tag}
                        onChange={(e) => setNewsForm({ ...newsForm, tag: e.target.value })}
                        className="form-input text-sm bg-white"
                        placeholder="Подія ліцею..."
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Короткий опис (UK)
                      </label>
                      <textarea
                        rows={2}
                        value={newsForm.excerpt}
                        onChange={(e) => setNewsForm({ ...newsForm, excerpt: e.target.value })}
                        className="form-textarea text-sm bg-white resize-none"
                        placeholder="Короткий анонс..."
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Повний текст новини (UK)
                      </label>
                      <textarea
                        rows={4}
                        value={newsForm.paragraphsText}
                        onChange={(e) => setNewsForm({ ...newsForm, paragraphsText: e.target.value })}
                        className="form-textarea text-sm bg-white"
                        placeholder="Текст статті..."
                      />
                    </div>
                  </div>
                ) : (
                  <div
                    className="space-y-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80"
                    dir={newsModalLang === 'he' ? 'rtl' : 'ltr'}
                  >
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {newsModalLang === 'en' ? 'News Title (EN)' : 'כותרת החדשות (HE)'}
                      </label>
                      <input
                        type="text"
                        value={newsForm.translations?.[newsModalLang]?.title || ''}
                        onChange={(e) => handleNewsTranslationChange(newsModalLang, 'title', e.target.value)}
                        className="form-input text-sm bg-white"
                        placeholder={newsModalLang === 'en' ? 'Title in English...' : 'כותרת בעברית...'}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {newsModalLang === 'en' ? 'Tag / Category (EN)' : 'תגית / קטגוריה (HE)'}
                      </label>
                      <input
                        type="text"
                        value={newsForm.translations?.[newsModalLang]?.tag || ''}
                        onChange={(e) => handleNewsTranslationChange(newsModalLang, 'tag', e.target.value)}
                        className="form-input text-sm bg-white"
                        placeholder={newsModalLang === 'en' ? 'e.g. Lyceum Event, STEM...' : 'אירוע, STEM...'}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {newsModalLang === 'en' ? 'Brief Excerpt (EN)' : 'תקציר קצר (HE)'}
                      </label>
                      <textarea
                        rows={2}
                        value={newsForm.translations?.[newsModalLang]?.excerpt || ''}
                        onChange={(e) => handleNewsTranslationChange(newsModalLang, 'excerpt', e.target.value)}
                        className="form-textarea text-sm bg-white resize-none"
                        placeholder={newsModalLang === 'en' ? 'Short summary for card...' : 'תקציר לכרטיס...'}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {newsModalLang === 'en' ? 'Full Publication Text (EN)' : 'תוכן הידיעה המלא (HE)'}
                      </label>
                      <textarea
                        rows={4}
                        value={newsForm.translations?.[newsModalLang]?.paragraphsText || ''}
                        onChange={(e) => handleNewsTranslationChange(newsModalLang, 'paragraphsText', e.target.value)}
                        className="form-textarea text-sm bg-white"
                        placeholder={newsModalLang === 'en' ? 'Full content with paragraphs...' : 'תוכן הכתבה עם פסקאות...'}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Live Card & Article Modal Preview */}
              <div className="lg:col-span-6 space-y-4">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
                  <span>Живий вигляд на сайті ({newsModalLang.toUpperCase()})</span>
                  {newsModalLang === 'he' && (
                    <span className="text-[11px] font-normal text-slate-400">RTL (справа наліво)</span>
                  )}
                </span>

                {(() => {
                  const card = getNewsPreviewData(newsModalLang);
                  const isRtl = newsModalLang === 'he';
                  return (
                    <div
                      className="rounded-2xl border border-slate-200/80 p-4 bg-[#F8F9FB] shadow-xs space-y-3"
                      dir={isRtl ? 'rtl' : 'ltr'}
                    >
                      {/* Realistic News Card */}
                      <div className="bg-white rounded-xl border border-slate-200/70 overflow-hidden shadow-sm">
                        <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                          <img
                            src={card.image}
                            alt={card.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                            <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold shadow-xs ${card.tagClass}`}>
                              {card.tag}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-slate-900/60 backdrop-blur-xs text-white text-[10px] font-medium">
                              {card.date}
                            </span>
                          </div>
                        </div>

                        <div className={`p-4 ${isRtl ? 'text-right' : 'text-left'}`}>
                          <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-snug line-clamp-2">
                            {card.title}
                          </h4>
                          <p className="mt-2 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                            {card.excerpt}
                          </p>
                        </div>
                      </div>

                      {/* Modal Text Preview */}
                      <div className={`p-3 bg-white rounded-xl border border-slate-100 text-xs space-y-2 text-slate-700 ${isRtl ? 'text-right' : 'text-left'}`}>
                        <div className="font-semibold text-slate-900 text-[11px] uppercase tracking-wider text-[#00828F]">
                          {isRtl ? 'תצוגה מקדימה של תוכן הכתבה' : 'Повний текст статті у вікні:'}
                        </div>
                        {card.paragraphs.slice(0, 3).map((p, idx) => (
                          <p key={idx} className="leading-relaxed">
                            {p}
                          </p>
                        ))}
                      </div>

                      <div className="text-[11px] text-slate-500 text-center pt-1">
                        Так ця новина відображатиметься для відвідувачів сайту при виборі мови <strong>{newsModalLang.toUpperCase()}</strong>.
                      </div>
                    </div>
                  );
                })()}
              </div>

            </div>

            {/* Modal Footer with "Застосувати" button */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <div className="text-xs text-slate-500">
                Переклади автоматично застосовані до форми публікації.
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setShowNewsPreviewModal(false)}
                  className="btn-primary py-2.5 px-6 text-xs sm:text-sm font-semibold w-full sm:w-auto justify-center shadow-sm"
                >
                  <Check className="w-4 h-4" />
                  <span>Застосувати</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* AI SETTINGS MODAL */}
      {showAiSettingsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 relative">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#402872] to-[#00828F] text-white flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Налаштування AI-перекладача</h3>
                  <p className="text-xs text-slate-500">Автоматичний мультиязичний переклад публікацій</p>
                </div>
              </div>
              <button
                onClick={() => setShowAiSettingsModal(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-semibold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveAiSettings} className="space-y-4 mt-4">
              <div>
                <label className="form-label flex items-center justify-between">
                  <span>AI API Key / Токен</span>
                  <a
                    href="https://aistudio.google.com/app/apikey"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#00828F] hover:underline flex items-center gap-1"
                  >
                    <span>Отримати ключ</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Введіть або вставте ваш API Key (напр. AIzaSy... або AQ....)"
                    value={geminiApiKeyInput}
                    onChange={(e) => setGeminiApiKeyInput(e.target.value)}
                    className="form-input font-mono text-xs pr-10"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Key className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                  Ключ використовується мовною моделлю для автоматичного контекстного перекладу на англійську (EN) та іврит (HE). Якщо ключ не вказано або вичерпано ліміт, система автоматично перемикається на швидкий резервний переклад.
                </p>
              </div>

              <div className="p-3 bg-purple-50/70 border border-purple-100 rounded-xl flex items-start gap-2.5 text-xs text-purple-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="font-semibold text-slate-900">Статус інтеграції</div>
                  <div className="text-slate-600 text-[11px]">
                    {geminiApiKeyInput
                      ? 'Ключ збережено в системі. Запити надсилаються до AI-моделі з контекстом ліцею.'
                      : 'Працює резервний режим швидкого перекладу.'}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAiSettingsModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Скасувати
                </button>
                <button
                  type="submit"
                  className="btn-primary text-xs"
                >
                  Зберегти налаштування
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
export default AdminPage;
