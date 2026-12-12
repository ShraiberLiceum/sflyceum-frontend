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
  AlertCircle
} from 'lucide-react';
import { adminStore } from '../services/adminStore';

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
    url: 'https://www.facebook.com/profile.php?id=61579996169858'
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
  const handleSaveNews = (e) => {
    e.preventDefault();
    if (!newsForm.title.trim()) {
      alert('Вкажіть заголовок новини');
      return;
    }

    const paragraphs = newsForm.paragraphsText
      ? newsForm.paragraphsText.split('\n').map(p => p.trim()).filter(Boolean)
      : [newsForm.excerpt || newsForm.title];

    const item = {
      ...newsForm,
      excerpt: newsForm.excerpt || paragraphs[0] || '',
      paragraphs,
      image: newsForm.image || 'https://placehold.co/800x520/402872/FFFFFF?text=%D0%9D%D0%BE%D0%B2%D0%B8%D0%BD%D0%B0+%D0%9B%D1%96%D1%86%D0%B5%D1%8E'
    };

    adminStore.saveNewsItem(item);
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
      url: 'https://www.facebook.com/profile.php?id=61579996169858'
    });
    showToast('Новину успішно збережено!');
  };

  const handleEditNews = (n) => {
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
      url: n.url || ''
    });
    setIsEditingNews(true);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleDeleteNews = (id) => {
    if (confirm('Видалити цю новину?')) {
      adminStore.deleteNewsItem(id);
      refreshAll();
      showToast('Новину видалено.');
    }
  };

  // --- TEACHER / INVITE HANDLERS ---
  const handleSendInvite = (e) => {
    e.preventDefault();
    if (!inviteEmail.trim()) {
      alert('Вкажіть email вчителя');
      return;
    }
    const inv = adminStore.createInvite(inviteEmail, inviteTeacherName);
    setInviteEmail('');
    setInviteTeacherName('');
    refreshAll();
    handleCopyInviteLink(inv.token);
  };

  const handleDeleteInvite = (id) => {
    if (confirm('Видалити це запрошення?')) {
      adminStore.deleteInvite(id);
      refreshAll();
      showToast('Запрошення видалено.');
    }
  };

  const handleSaveManualTeacher = (e) => {
    e.preventDefault();
    if (!teacherForm.fullName.trim() || !teacherForm.position.trim()) {
      alert('Заповніть ПІБ та посаду');
      return;
    }

    const tags = teacherForm.tagsString
      ? teacherForm.tagsString.split(',').map(t => t.trim()).filter(Boolean)
      : [teacherForm.position.trim()];

    const isEdit = !!teacherForm.id;

    adminStore.saveTeacher({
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
      photo: teacherForm.photo?.trim() || `https://placehold.co/600x750/402872/FFFFFF?text=${encodeURIComponent(teacherForm.fullName.split(' ')[0] || 'Teacher')}`
    });

    refreshAll();
    handleCancelTeacherForm();
    showToast(isEdit ? 'Дані викладача успішно оновлено!' : 'Викладача додано до колективу!');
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
      attestation2026: !!teacher.attestation2026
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
      attestation2026: false
    });
  };

  const handleDeleteTeacher = (id) => {
    if (confirm('Видалити цього вчителя з колективу?')) {
      if (teacherForm.id === id) {
        handleCancelTeacherForm();
      }
      adminStore.deleteTeacher(id);
      refreshAll();
      showToast('Вчителя видалено.');
    }
  };

  // --- EDUCATION HANDLERS ---
  const handleAddSection = (e) => {
    e.preventDefault();
    if (!sectionForm.title.trim()) return;
    adminStore.saveEducationSection(sectionForm);
    setSectionForm({ title: '', description: '' });
    setShowAddSection(false);
    refreshAll();
    showToast('Розділ освітнього процесу додано!');
  };

  const handleDeleteSection = (secId) => {
    if (confirm('Видалити цей розділ і всі його вкладення?')) {
      adminStore.deleteEducationSection(secId);
      refreshAll();
      showToast('Розділ видалено.');
    }
  };

  const handleAddAttachment = (e) => {
    e.preventDefault();
    if (!attachmentForm.title.trim() || !selectedSectionForAttachment) return;

    adminStore.addAttachmentToSection(selectedSectionForAttachment, attachmentForm);
    setAttachmentForm({ title: '', type: 'pdf', size: '1.2 MB', url: '' });
    setSelectedSectionForAttachment(null);
    refreshAll();
    showToast('Матеріал/документ додано до розділу!');
  };

  const handleDeleteAttachment = (secId, attId) => {
    if (confirm('Видалити цей файл/посилання?')) {
      adminStore.deleteAttachment(secId, attId);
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
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  <div className="md:col-span-8">
                    <label className="form-label">
                      Заголовок новини <span className="text-[#FA6B03]">*</span>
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
                      Тег / Рубрика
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

                <div>
                  <label className="form-label">
                    Короткий опис (для картки на головній)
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
                    Повний текст публікації (кожен абзац з нового рядка)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Повний зміст новини для модального вікна..."
                    value={newsForm.paragraphsText}
                    onChange={(e) => setNewsForm({ ...newsForm, paragraphsText: e.target.value })}
                    className="form-textarea"
                  />
                </div>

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
                        <div className="text-xs text-slate-400 mb-1">{item.date}</div>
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
    </div>
  );
}
export default AdminPage;
