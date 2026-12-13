import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { 
  Camera, 
  Upload, 
  Sparkles, 
  CheckCircle2, 
  ArrowLeft, 
  User, 
  Award, 
  Quote, 
  BookOpen, 
  Tag, 
  RefreshCw,
  Eye,
  AlertCircle,
  Mail,
  Globe,
  Bot,
  X,
  Check,
  Loader2,
  Edit3,
  Languages,
  ArrowRight
} from 'lucide-react';
import { adminStore } from '../services/adminStore';
import { autoTranslateTeacherProfile } from '../services/aiTranslator';
import { lyceumApi } from '../services/api';

const CATEGORIES = [
  { id: 'languages', label: 'Мови та література' },
  { id: 'exact', label: 'Точні науки, математика та інформатика' },
  { id: 'stem', label: 'STEM та природничі науки' },
  { id: 'humanities', label: 'Суспільні та гуманітарні науки' },
  { id: 'primary', label: 'Початкова школа та дошкілля' },
  { id: 'arts', label: 'Мистецтво та естетика' },
  { id: 'sport', label: "Спорт та здоров'я" }
];

export function TeacherOnboardingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');

  const [invite, setInvite] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form state (UK - primary)
  const [formData, setFormData] = useState({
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

  // Translations state (EN & HE)
  const [translations, setTranslations] = useState({
    en: {
      fullName: '',
      position: '',
      badge: '',
      qualification: '',
      quote: '',
      bio: '',
      tagsString: ''
    },
    he: {
      fullName: '',
      position: '',
      badge: '',
      qualification: '',
      quote: '',
      bio: '',
      tagsString: ''
    }
  });

  const [isTranslating, setIsTranslating] = useState(false);
  const [translationStatus, setTranslationStatus] = useState(null); // 'success' | 'error' | null
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [modalActiveLang, setModalActiveLang] = useState('en'); // 'en' | 'he'
  const [livePreviewLang, setLivePreviewLang] = useState('uk'); // 'uk' | 'en' | 'he'

  const [photoPreview, setPhotoPreview] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (token) {
      const inv = adminStore.getInviteByToken(token);
      if (inv) {
        setInvite(inv);
        setFormData(prev => ({
          ...prev,
          ...(inv.fullName && inv.fullName !== 'Новий вчитель' ? { fullName: inv.fullName } : {}),
          ...(inv.email ? { email: inv.email } : {})
        }));
      }
    }
    setLoaded(true);
  }, [token]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      setPhotoPreview(dataUrl);
      setFormData(prev => ({ ...prev, photo: dataUrl }));
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleCameraCapture = (e) => {
    handlePhotoUpload(e);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTranslationChange = (lang, field, value) => {
    setTranslations(prev => ({
      ...prev,
      [lang]: {
        ...prev[lang],
        [field]: value
      }
    }));
  };

  const handleAutoTranslate = async (targetLangs = ['en', 'he'], openModalAfter = false) => {
    if (!formData.fullName.trim() && !formData.position.trim()) {
      alert('Будь ласка, спочатку заповніть ваше ім’я та посаду.');
      return;
    }

    setIsTranslating(true);
    setTranslationStatus(null);
    try {
      const res = await autoTranslateTeacherProfile({
        fullName: formData.fullName,
        position: formData.position,
        badge: formData.badge,
        qualification: formData.qualification,
        quote: formData.quote,
        bio: formData.bio,
        tagsString: formData.tagsString,
      }, targetLangs);

      if (res) {
        setTranslations(prev => ({
          ...prev,
          ...(res.en ? {
            en: {
              fullName: res.en.fullName || prev.en.fullName,
              position: res.en.position || prev.en.position,
              badge: res.en.badge || prev.en.badge,
              qualification: res.en.qualification || prev.en.qualification,
              quote: res.en.quote || prev.en.quote,
              bio: res.en.bio || prev.en.bio,
              tagsString: res.en.tagsString || prev.en.tagsString,
            }
          } : {}),
          ...(res.he ? {
            he: {
              fullName: res.he.fullName || prev.he.fullName,
              position: res.he.position || prev.he.position,
              badge: res.he.badge || prev.he.badge,
              qualification: res.he.qualification || prev.he.qualification,
              quote: res.he.quote || prev.he.quote,
              bio: res.he.bio || prev.he.bio,
              tagsString: res.he.tagsString || prev.he.tagsString,
            }
          } : {})
        }));
        setTranslationStatus('success');

        if (openModalAfter) {
          setShowPreviewModal(true);
        }
      }
    } catch (err) {
      console.error('[TeacherOnboarding] Translation error:', err);
      setTranslationStatus('error');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleOpenPreviewModal = () => {
    // If not translated yet, trigger translate first or open modal
    const hasAnyTrans = Boolean(translations.en.fullName || translations.en.position || translations.he.fullName || translations.he.position);
    if (!hasAnyTrans && (formData.fullName.trim() || formData.position.trim())) {
      handleAutoTranslate(['en', 'he'], true);
    } else {
      setShowPreviewModal(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.position.trim()) {
      alert('Будь ласка, заповніть ваше ім’я та посаду.');
      return;
    }

    let activeTranslations = { ...translations };
    const missingLangs = [];
    if (!activeTranslations.en?.fullName && !activeTranslations.en?.position) missingLangs.push('en');
    if (!activeTranslations.he?.fullName && !activeTranslations.he?.position) missingLangs.push('he');

    if (missingLangs.length > 0) {
      setIsTranslating(true);
      try {
        const autoTrans = await autoTranslateTeacherProfile({
          fullName: formData.fullName,
          position: formData.position,
          badge: formData.badge,
          qualification: formData.qualification,
          quote: formData.quote,
          bio: formData.bio,
          tagsString: formData.tagsString,
        }, missingLangs);

        if (autoTrans.en && missingLangs.includes('en')) {
          activeTranslations.en = { ...activeTranslations.en, ...autoTrans.en };
        }
        if (autoTrans.he && missingLangs.includes('he')) {
          activeTranslations.he = { ...activeTranslations.he, ...autoTrans.he };
        }
      } catch (err) {
        console.warn('[TeacherOnboarding] Auto-translation on submit fallback:', err);
      } finally {
        setIsTranslating(false);
      }
    }

    const tags = formData.tagsString
      ? formData.tagsString.split(',').map(t => t.trim()).filter(Boolean)
      : [formData.position];

    const enTags = activeTranslations.en.tagsString
      ? activeTranslations.en.tagsString.split(',').map(t => t.trim()).filter(Boolean)
      : tags;

    const heTags = activeTranslations.he.tagsString
      ? activeTranslations.he.tagsString.split(',').map(t => t.trim()).filter(Boolean)
      : tags;

    const teacherData = {
      fullName: formData.fullName.trim(),
      email: formData.email?.trim() || '',
      position: formData.position.trim(),
      category: formData.category,
      badge: formData.badge.trim() || 'Педагог ліцею',
      qualification: formData.qualification.trim(),
      quote: formData.quote.trim() || 'Навчання — це спільне відкриття світу.',
      bio: formData.bio.trim() || `Викладач ліцею родини Шрайбер. Професійний підхід, увага до кожної дитини.`,
      tags,
      attestation2026: !!formData.attestation2026,
      photo: formData.photo || `https://placehold.co/600x750/402872/FFFFFF?text=${encodeURIComponent(formData.fullName.split(' ')[0] || 'Teacher')}`,
      translations: {
        en: {
          fullName: activeTranslations.en.fullName.trim() || formData.fullName.trim(),
          position: activeTranslations.en.position.trim() || formData.position.trim(),
          badge: activeTranslations.en.badge.trim() || formData.badge.trim() || 'Lyceum Educator',
          qualification: activeTranslations.en.qualification.trim() || formData.qualification.trim(),
          quote: activeTranslations.en.quote.trim() || formData.quote.trim(),
          bio: activeTranslations.en.bio.trim() || formData.bio.trim(),
          tags: enTags,
          tagsString: activeTranslations.en.tagsString || formData.tagsString
        },
        he: {
          fullName: activeTranslations.he.fullName.trim() || formData.fullName.trim(),
          position: activeTranslations.he.position.trim() || formData.position.trim(),
          badge: activeTranslations.he.badge.trim() || formData.badge.trim() || 'מחנך בליציאום',
          qualification: activeTranslations.he.qualification.trim() || formData.qualification.trim(),
          quote: activeTranslations.he.quote.trim() || formData.quote.trim(),
          bio: activeTranslations.he.bio.trim() || formData.bio.trim(),
          tags: heTags,
          tagsString: activeTranslations.he.tagsString || formData.tagsString
        }
      }
    };

    if (token) {
      await lyceumApi.completeTeacherOnboarding(token, teacherData);
    } else {
      await lyceumApi.saveTeacher(teacherData);
    }

    setIsSuccess(true);
  };

  if (!loaded) return null;

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#F8F9FB] flex items-center justify-center py-12 px-4 sm:px-6">
        <div className="max-w-md w-full admin-card text-center space-y-6 shadow-lg">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">Профіль успішно збережено!</h2>
            <p className="mt-2 text-sm text-slate-600">
              Ваша картка викладача збережена з мультиязычними перекладами (UK, EN, HE) та додана до сторінки <strong>«Педагогічний колектив»</strong> ліцею родини Шрайбер.
            </p>
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <Link
              to="/teaching-staff"
              className="btn-primary w-full py-3.5"
            >
              <Eye className="w-4 h-4" />
              <span>Переглянути на сторінці колективу</span>
            </Link>

            <Link
              to="/"
              className="btn-outline w-full py-3"
            >
              На головну сторінку
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Active preview data calculation
  const getCardDataForLang = (targetLang) => {
    if (targetLang === 'uk') {
      return {
        name: formData.fullName || 'Ваше Повне Ім’я',
        position: formData.position || 'Посада / Предмет викладання',
        badge: formData.badge || 'Педагог ліцею',
        qualification: formData.qualification || 'Кваліфікаційна категорія',
        quote: formData.quote,
        bio: formData.bio,
        tags: formData.tagsString
          ? formData.tagsString.split(',').map(t => t.trim()).filter(Boolean)
          : ['Педагогіка', 'Розвиток']
      };
    }
    const trans = translations[targetLang] || {};
    return {
      name: trans.fullName || (formData.fullName ? `${formData.fullName} (${targetLang.toUpperCase()})` : 'Full Name'),
      position: trans.position || (formData.position ? `${formData.position}` : 'Position / Subject'),
      badge: trans.badge || formData.badge || 'Lyceum Educator',
      qualification: trans.qualification || formData.qualification || 'Qualification category',
      quote: trans.quote || formData.quote,
      bio: trans.bio || formData.bio,
      tags: trans.tagsString
        ? trans.tagsString.split(',').map(t => t.trim()).filter(Boolean)
        : (formData.tagsString ? formData.tagsString.split(',').map(t => t.trim()).filter(Boolean) : ['Education', 'STEM'])
    };
  };

  const previewPhoto = photoPreview || 'https://placehold.co/600x750/402872/FFFFFF?text=%D0%A4%D0%BE%D1%82%D0%BE';
  const liveCard = getCardDataForLang(livePreviewLang);
  const modalCard = getCardDataForLang(modalActiveLang);

  const hasTranslations = Boolean(
    translations.en.fullName || translations.en.position || translations.he.fullName || translations.he.position
  );

  return (
    <div className="min-h-screen bg-[#F8F9FB] py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header banner */}
        <div className="mb-8">
          <div className="page-badge-purple mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#FA6B03]" />
            <span>Онбординг викладача</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Вітаємо в команді Ліцею родини Шрайбер!
          </h1>
          <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-3xl">
            Заповніть інформацію про себе та додайте ваше фото. Дані автоматично перекладаються англійською та івритом через AI і публікуються на сторінці «Педагогічний колектив».
          </p>

          {invite && (
            <div className="mt-4 inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm px-4 py-2 rounded-xl">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Запрошення активовано для: <strong>{invite.email}</strong></span>
            </div>
          )}
        </div>

        {/* AI & Translations Action Bar */}
        <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-[#402872]/5 via-[#00828F]/5 to-[#FA6B03]/5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center text-[#402872] shrink-0">
              <Languages className="w-5 h-5 text-[#402872]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900">Мультиязичність профілю (UK, EN, HE)</span>
                {hasTranslations ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                    <Check className="w-3 h-3" />
                    <span>Переклади готові</span>
                  </span>
                ) : (
                  <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                    Автоматичний переклад
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Автоматичний переклад профілю для міжнародної версії сайту ліцею (EN & HE)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => handleAutoTranslate(['en', 'he'], true)}
              disabled={isTranslating}
              className="btn-teal py-2.5 px-4 text-xs font-semibold shadow-xs flex-1 sm:flex-none justify-center"
              title="Перекласти поля на англійську та іврит"
            >
              {isTranslating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Перекладаємо...</span>
                </>
              ) : (
                <>
                  <Bot className="w-4 h-4 text-amber-300" />
                  <span>Перекласти</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleOpenPreviewModal}
              className="btn-outline py-2.5 px-4 text-xs font-semibold bg-white shadow-xs flex-1 sm:flex-none justify-center hover:bg-slate-50"
              title="Відкрити попередній перегляд та редагування перекладів"
            >
              <Eye className="w-4 h-4 text-[#402872]" />
              <span>Попередній перегляд</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Form column */}
          <div className="lg:col-span-7 admin-card">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Photo section */}
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">
                  1. Ваше фото для сайту <span className="text-[#FA6B03]">*</span>
                </label>
                <p className="text-xs text-slate-500 mb-3">
                  Рекомендується вертикальне чітке фото з гарним освітленням (портрет).
                </p>

                <div className="flex flex-wrap sm:flex-nowrap gap-3 items-center">
                  <label className="cursor-pointer flex-1 btn-primary py-3">
                    <Upload className="w-4 h-4" />
                    <span>Завантажити з файлу</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>

                  <label className="cursor-pointer flex-1 btn-teal py-3">
                    <Camera className="w-4 h-4" />
                    <span>Зробити фото камерою</span>
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handleCameraCapture}
                      className="hidden"
                    />
                  </label>
                </div>

                {photoPreview && (
                  <div className="mt-3 flex items-center gap-3 p-2 bg-emerald-50 rounded-xl border border-emerald-200/60 text-xs text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Фото успішно вибрано</span>
                    <button
                      type="button"
                      onClick={() => { setPhotoPreview(''); setFormData(p => ({ ...p, photo: '' })); }}
                      className="ml-auto text-slate-500 hover:text-rose-600 underline text-xs"
                    >
                      Скинути
                    </button>
                  </div>
                )}
              </div>

              {/* Full Name & Position */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="form-label">
                    ПІБ <span className="text-[#FA6B03]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="напр. Іваненко Олена Василівна"
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="teacher@sflyceum.com"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="form-label">
                    Посада / Предмет <span className="text-[#FA6B03]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="напр. Учитель математики та IT"
                    value={formData.position}
                    onChange={(e) => handleChange('position', e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>

              {/* Category & Badge */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">
                    Напрямок / Категорія
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    className="form-select"
                  >
                    {CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">
                    Бейдж на фото
                  </label>
                  <input
                    type="text"
                    placeholder="напр. Старший вчитель, Вчитель-методист"
                    value={formData.badge}
                    onChange={(e) => handleChange('badge', e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>

              {/* Qualification */}
              <div>
                <label className="form-label">
                  Кваліфікація та освіта
                </label>
                <input
                  type="text"
                  placeholder="напр. Спеціаліст вищої категорії, магістр філології"
                  value={formData.qualification}
                  onChange={(e) => handleChange('qualification', e.target.value)}
                  className="form-input"
                />
              </div>

              {/* Quote */}
              <div>
                <label className="form-label">
                  Педагогічне кредо / Цитата
                </label>
                <textarea
                  rows={2}
                  placeholder="Коротка фраза або девіз, який вас надихає"
                  value={formData.quote}
                  onChange={(e) => handleChange('quote', e.target.value)}
                  className="form-textarea resize-none"
                />
              </div>

              {/* Bio */}
              <div>
                <label className="form-label">
                  Про себе / Досвід та підхід до навчання
                </label>
                <textarea
                  rows={3}
                  placeholder="2-4 речення про ваш досвід, спеціалізацію, підхід до учнів та методики..."
                  value={formData.bio}
                  onChange={(e) => handleChange('bio', e.target.value)}
                  className="form-textarea resize-none"
                />
              </div>

              {/* Tags */}
              <div>
                <label className="form-label">
                  Ключові теми / Теги (через кому)
                </label>
                <input
                  type="text"
                  placeholder="напр. Інтерактивні методи, STEM-проєкти, Підготовка до олімпіад"
                  value={formData.tagsString}
                  onChange={(e) => handleChange('tagsString', e.target.value)}
                  className="form-input"
                />
              </div>

              {/* Attestation checkbox */}
              <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80 cursor-pointer hover:bg-slate-100/70 transition-colors">
                <input
                  type="checkbox"
                  checked={formData.attestation2026}
                  onChange={(e) => handleChange('attestation2026', e.target.checked)}
                  className="w-4 h-4 rounded-sm text-[#402872] focus:ring-[#402872]"
                />
                <span className="text-xs sm:text-sm text-slate-700">
                  Беру участь у черговій атестації педагогічних працівників 2026 року
                </span>
              </label>

              {/* Submit button */}
              <button
                type="submit"
                className="btn-primary w-full py-4 text-base"
              >
                <Sparkles className="w-5 h-5 text-[#FA6B03]" />
                <span>Зберегти та опублікувати профіль</span>
              </button>
            </form>
          </div>

          {/* Live Preview column */}
          <div className="lg:col-span-5 sticky top-8">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              
              {/* Header with language switcher */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
                  <Eye className="w-4 h-4 text-[#402872]" />
                  <span>Попередній перегляд</span>
                </div>

                {/* Tabs UK / EN / HE */}
                <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setLivePreviewLang('uk')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      livePreviewLang === 'uk'
                        ? 'bg-white text-[#402872] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    🇺🇦 UK
                  </button>
                  <button
                    type="button"
                    onClick={() => setLivePreviewLang('en')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      livePreviewLang === 'en'
                        ? 'bg-white text-[#402872] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    🇬🇧 EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLivePreviewLang('he')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      livePreviewLang === 'he'
                        ? 'bg-white text-[#402872] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    🇮🇱 HE
                  </button>
                </div>
              </div>

              {/* Card replication */}
              <div 
                className="rounded-2xl border border-slate-200/70 p-4 bg-[#F8F9FB]/50 transition-all"
                dir={livePreviewLang === 'he' ? 'rtl' : 'ltr'}
              >
                <div className="relative mb-4">
                  <div className="aspect-[4/5] w-full max-w-[280px] mx-auto overflow-hidden rounded-2xl bg-slate-200 shadow-sm relative">
                    <img
                      src={previewPhoto}
                      alt={liveCard.name}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900/75 via-slate-900/25 to-transparent" />
                    
                    <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-xs text-xs font-semibold text-[#402872] shadow-xs">
                        <Sparkles className="w-3.5 h-3.5 text-[#FA6B03]" />
                        {liveCard.badge}
                      </span>
                    </div>
                  </div>
                </div>

                <div className={livePreviewLang === 'he' ? 'text-right' : 'text-left'}>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#00828F] mb-1">
                    {liveCard.position}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {liveCard.name}
                  </h3>
                  {formData.email && (
                    <div className="flex items-center gap-1.5 text-xs text-[#00828F] mt-1 font-medium">
                      <Mail className="w-3.5 h-3.5" />
                      <span dir="ltr">{formData.email}</span>
                    </div>
                  )}
                  <p className="mt-1 text-xs text-slate-500 font-medium">
                    {liveCard.qualification}
                  </p>

                  {liveCard.quote && (
                    <blockquote className="mt-3 p-3 rounded-xl bg-white border-s-3 border-[#FA6B03] text-xs text-slate-600 italic">
                      «{liveCard.quote}»
                    </blockquote>
                  )}

                  {liveCard.bio && (
                    <p className="mt-3 text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {liveCard.bio}
                    </p>
                  )}

                  <div className="mt-4 pt-3 border-t border-slate-200/60 flex flex-wrap gap-1.5">
                    {liveCard.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action button inside preview column */}
              <button
                type="button"
                onClick={handleOpenPreviewModal}
                className="btn-outline w-full py-2.5 text-xs font-semibold justify-center"
              >
                <Edit3 className="w-4 h-4 text-[#402872]" />
                <span>Редагувати переклади (EN & HE)</span>
              </button>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200/70 text-xs text-amber-900 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  Після натискання «Зберегти», інформація одразу збережеться та з'явиться у списку педагогів ліцею всіма мовами.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ================= MODAL: PREVIEW & EDIT TRANSLATIONS ================= */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            
            {/* Modal Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#402872]/10 text-[#402872] flex items-center justify-center shrink-0">
                  <Languages className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Попередній перегляд та редагування перекладів
                  </h3>
                  <p className="text-xs text-slate-500">
                    Перевірте та скоригуйте переклад вашої картки викладача для міжнародних версій сайту
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Language switcher in Modal */}
                <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setModalActiveLang('en')}
                    className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                      modalActiveLang === 'en'
                        ? 'bg-white text-[#402872] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>🇬🇧 English</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setModalActiveLang('he')}
                    className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                      modalActiveLang === 'he'
                        ? 'bg-white text-[#402872] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>🇮🇱 עברית (HE)</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowPreviewModal(false)}
                  className="w-9 h-9 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 flex items-center justify-center transition-colors ml-2"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body: Split view (Edit Form + Live Card Preview) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Editable Translation Fields */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    {modalActiveLang === 'en' ? '🇬🇧 Поля англійською (English)' : '🇮🇱 Поля на івриті (עברית)'}
                  </span>
                  
                  <button
                    type="button"
                    onClick={() => handleAutoTranslate([modalActiveLang])}
                    disabled={isTranslating}
                    className="inline-flex items-center gap-1.5 text-xs text-[#00828F] hover:text-[#00606B] font-semibold underline"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isTranslating ? 'animate-spin' : ''}`} />
                    <span>{isTranslating ? 'Перекладаємо...' : 'Перекласти знову'}</span>
                  </button>
                </div>

                <div 
                  className="space-y-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80"
                  dir={modalActiveLang === 'he' ? 'rtl' : 'ltr'}
                >
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {modalActiveLang === 'en' ? 'Full Name (ПІБ)' : 'שם מלא (ПІБ)'}
                    </label>
                    <input
                      type="text"
                      value={translations[modalActiveLang].fullName}
                      onChange={(e) => handleTranslationChange(modalActiveLang, 'fullName', e.target.value)}
                      placeholder={modalActiveLang === 'en' ? 'e.g. Olena Ivanenko' : 'למשל: אולנה איווננקו'}
                      className="form-input text-sm bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {modalActiveLang === 'en' ? 'Position / Subject' : 'תפקיד / מקצוע'}
                      </label>
                      <input
                        type="text"
                        value={translations[modalActiveLang].position}
                        onChange={(e) => handleTranslationChange(modalActiveLang, 'position', e.target.value)}
                        placeholder={modalActiveLang === 'en' ? 'e.g. Mathematics and IT Teacher' : 'מורה למתמטיקה ולמדעי המחשב'}
                        className="form-input text-sm bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {modalActiveLang === 'en' ? 'Photo Badge' : 'תגית בתמונה'}
                      </label>
                      <input
                        type="text"
                        value={translations[modalActiveLang].badge}
                        onChange={(e) => handleTranslationChange(modalActiveLang, 'badge', e.target.value)}
                        placeholder={modalActiveLang === 'en' ? 'e.g. Senior Teacher' : 'מורה בכיר'}
                        className="form-input text-sm bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {modalActiveLang === 'en' ? 'Qualification & Education' : 'השכלה והסמכה'}
                    </label>
                    <input
                      type="text"
                      value={translations[modalActiveLang].qualification}
                      onChange={(e) => handleTranslationChange(modalActiveLang, 'qualification', e.target.value)}
                      placeholder={modalActiveLang === 'en' ? 'e.g. Higher pedagogical education, Master of Science' : 'השכלה פדגוגית גבוהה, תואר שני'}
                      className="form-input text-sm bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {modalActiveLang === 'en' ? 'Quote / Pedagogical Motto' : 'ציטוט / מוטו פדגוגי'}
                    </label>
                    <textarea
                      rows={2}
                      value={translations[modalActiveLang].quote}
                      onChange={(e) => handleTranslationChange(modalActiveLang, 'quote', e.target.value)}
                      placeholder={modalActiveLang === 'en' ? 'Short inspiring teaching motto...' : 'מוטו מעורר השראה...'}
                      className="form-textarea text-sm resize-none bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {modalActiveLang === 'en' ? 'About Teacher / Bio' : 'אודות המורה / ניסיון'}
                    </label>
                    <textarea
                      rows={3}
                      value={translations[modalActiveLang].bio}
                      onChange={(e) => handleTranslationChange(modalActiveLang, 'bio', e.target.value)}
                      placeholder={modalActiveLang === 'en' ? 'Experience, educational approach and values...' : 'ניסיון, גישה חינוכית וערכים...'}
                      className="form-textarea text-sm resize-none bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {modalActiveLang === 'en' ? 'Tags (comma-separated)' : 'תגיות (מופרדות בפסיקים)'}
                    </label>
                    <input
                      type="text"
                      value={translations[modalActiveLang].tagsString}
                      onChange={(e) => handleTranslationChange(modalActiveLang, 'tagsString', e.target.value)}
                      placeholder={modalActiveLang === 'en' ? 'e.g. STEM Projects, Olympiads, Robotics' : 'פרויקטים של STEM, אולימפיאדות, רובוטיקה'}
                      className="form-input text-sm bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Live Modal Card Preview */}
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Вигляд картки ({modalActiveLang.toUpperCase()})
                </span>

                <div 
                  className="rounded-2xl border border-slate-200/80 p-4 bg-[#F8F9FB] shadow-xs"
                  dir={modalActiveLang === 'he' ? 'rtl' : 'ltr'}
                >
                  <div className="relative mb-4">
                    <div className="aspect-[4/5] w-full max-w-[240px] mx-auto overflow-hidden rounded-2xl bg-slate-200 shadow-sm relative">
                      <img
                        src={previewPhoto}
                        alt={modalCard.name}
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900/75 via-slate-900/25 to-transparent" />
                      
                      <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-xs text-xs font-semibold text-[#402872] shadow-xs">
                          <Sparkles className="w-3.5 h-3.5 text-[#FA6B03]" />
                          {modalCard.badge}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className={modalActiveLang === 'he' ? 'text-right' : 'text-left'}>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#00828F] mb-1">
                      {modalCard.position}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {modalCard.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 font-medium">
                      {modalCard.qualification}
                    </p>

                    {modalCard.quote && (
                      <blockquote className="mt-2.5 p-2.5 rounded-xl bg-white border-s-3 border-[#FA6B03] text-xs text-slate-600 italic">
                        «{modalCard.quote}»
                      </blockquote>
                    )}

                    {modalCard.bio && (
                      <p className="mt-2.5 text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {modalCard.bio}
                      </p>
                    )}

                    <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex flex-wrap gap-1">
                      {modalCard.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 text-[10px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-slate-500 text-center">
                  Цей переклад автоматично відобразиться у разі перемикання мови сайту.
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs text-slate-500">
                Переклади будуть збережені автоматично разом із вашою карткою.
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setShowPreviewModal(false)}
                  className="btn-primary py-2.5 px-6 text-sm font-semibold w-full sm:w-auto justify-center"
                >
                  <Check className="w-4 h-4" />
                  <span>Застосувати</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default TeacherOnboardingPage;
