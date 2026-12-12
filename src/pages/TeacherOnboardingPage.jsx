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
  AlertCircle
} from 'lucide-react';
import { adminStore } from '../services/adminStore';

const CATEGORIES = [
  { id: 'languages', label: 'Мови та література' },
  { id: 'stem', label: 'STEM та природничі науки' },
  { id: 'primary', label: 'Дошкілля та розвиток' },
  { id: 'sport', label: "Спорт та здоров'я" }
];

export function TeacherOnboardingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');

  const [invite, setInvite] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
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

  const [photoPreview, setPhotoPreview] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (token) {
      const inv = adminStore.getInviteByToken(token);
      if (inv) {
        setInvite(inv);
        if (inv.fullName && inv.fullName !== 'Новий вчитель') {
          setFormData(prev => ({ ...prev, fullName: inv.fullName }));
        }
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.position.trim()) {
      alert('Будь ласка, заповніть ваше ім’я та посаду.');
      return;
    }

    const tags = formData.tagsString
      ? formData.tagsString.split(',').map(t => t.trim()).filter(Boolean)
      : [formData.position];

    const teacherData = {
      fullName: formData.fullName.trim(),
      position: formData.position.trim(),
      category: formData.category,
      badge: formData.badge.trim() || 'Педагог ліцею',
      qualification: formData.qualification.trim(),
      quote: formData.quote.trim() || 'Навчання — це спільне відкриття світу.',
      bio: formData.bio.trim() || `Викладач ліцею родини Шрайбер. Професійний підхід, увага до кожної дитини.`,
      tags,
      attestation2026: !!formData.attestation2026,
      photo: formData.photo || `https://placehold.co/600x750/402872/FFFFFF?text=${encodeURIComponent(formData.fullName.split(' ')[0] || 'Teacher')}`
    };

    if (token) {
      adminStore.completeInvite(token, teacherData);
    } else {
      adminStore.saveTeacher(teacherData);
    }

    setIsSuccess(true);
  };

  if (!loaded) return null;

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#F8F9FB] flex items-center justify-center py-12 px-4 sm:px-6">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200/80 shadow-lg text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">Профіль успішно збережено!</h2>
            <p className="mt-2 text-sm text-slate-600">
              Ваша картка викладача додана до сторінки <strong>«Педагогічний колектив»</strong> ліцею родини Шрайбер.
            </p>
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <Link
              to="/teaching-staff"
              className="w-full py-3.5 px-4 rounded-xl bg-[#402872] hover:bg-[#2d1b52] text-white font-semibold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <Eye className="w-4 h-4" />
              <span>Переглянути на сторінці колективу</span>
            </Link>

            <Link
              to="/"
              className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-sm transition-colors"
            >
              На головну сторінку
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const previewName = formData.fullName || 'Ваше Повне Ім’я';
  const previewPosition = formData.position || 'Посада / Предмет викладання';
  const previewBadge = formData.badge || 'Педагог ліцею';
  const previewPhoto = photoPreview || 'https://placehold.co/600x750/402872/FFFFFF?text=%D0%A4%D0%BE%D1%82%D0%BE';
  const previewTags = formData.tagsString
    ? formData.tagsString.split(',').map(t => t.trim()).filter(Boolean)
    : ['Педагогіка', 'Розвиток'];

  return (
    <div className="min-h-screen bg-[#F8F9FB] py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header banner */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#402872]/10 text-[#402872] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#FA6B03]" />
            <span>Онбординг викладача</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Вітаємо в команді Ліцею родини Шрайбер!
          </h1>
          <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-3xl">
            Заповніть інформацію про себе та додайте ваше фото (можна зробити з камери смартфона або завантажити з пристрою). Дані одразу відображатимуться на сторінці «Педагогічний колектив».
          </p>

          {invite && (
            <div className="mt-4 inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm px-4 py-2 rounded-xl">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Запрошення активовано для: <strong>{invite.email}</strong></span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Form column */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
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
                  <label className="cursor-pointer flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#402872] hover:bg-[#2d1b52] text-white text-sm font-semibold transition-colors shadow-xs">
                    <Upload className="w-4 h-4" />
                    <span>Завантажити з файлу</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>

                  <label className="cursor-pointer flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#00828F] hover:bg-[#006974] text-white text-sm font-semibold transition-colors shadow-xs">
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    ПІБ <span className="text-[#FA6B03]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="напр. Іваненко Олена Василівна"
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/20 outline-hidden text-sm transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Посада / Предмет <span className="text-[#FA6B03]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="напр. Учитель математики та IT"
                    value={formData.position}
                    onChange={(e) => handleChange('position', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/20 outline-hidden text-sm transition-all"
                  />
                </div>
              </div>

              {/* Category & Badge */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Напрямок / Категорія
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/20 outline-hidden text-sm bg-white transition-all"
                  >
                    {CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Бейдж на фото
                  </label>
                  <input
                    type="text"
                    placeholder="напр. Старший вчитель, Вчитель-методист"
                    value={formData.badge}
                    onChange={(e) => handleChange('badge', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/20 outline-hidden text-sm transition-all"
                  />
                </div>
              </div>

              {/* Qualification */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Кваліфікація та освіта
                </label>
                <input
                  type="text"
                  placeholder="напр. Спеціаліст вищої категорії, магістр філології"
                  value={formData.qualification}
                  onChange={(e) => handleChange('qualification', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/20 outline-hidden text-sm transition-all"
                />
              </div>

              {/* Quote */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Педагогічне кредо / Цитата
                </label>
                <textarea
                  rows={2}
                  placeholder="Коротка фраза або девіз, який вас надихає"
                  value={formData.quote}
                  onChange={(e) => handleChange('quote', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/20 outline-hidden text-sm transition-all resize-none"
                />
              </div>

              {/* Bio */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Про себе / Досвід та підхід до навчання
                </label>
                <textarea
                  rows={3}
                  placeholder="2-4 речення про ваш досвід, спеціалізацію, підхід до учнів та методики..."
                  value={formData.bio}
                  onChange={(e) => handleChange('bio', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/20 outline-hidden text-sm transition-all resize-none"
                />
              </div>

              {/* Tags */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Ключові теми / Теги (через кому)
                </label>
                <input
                  type="text"
                  placeholder="напр. Інтерактивні методи, STEM-проєкти, Підготовка до олімпіад"
                  value={formData.tagsString}
                  onChange={(e) => handleChange('tagsString', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/20 outline-hidden text-sm transition-all"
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
                className="w-full py-4 px-6 rounded-2xl bg-[#402872] hover:bg-[#2d1b52] text-white font-bold text-base transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5 text-[#FA6B03]" />
                <span>Зберегти та опублікувати профіль</span>
              </button>
            </form>
          </div>

          {/* Live Preview column */}
          <div className="lg:col-span-5 sticky top-8">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
                  <Eye className="w-4 h-4 text-[#402872]" />
                  <span>Попередній перегляд картки</span>
                </div>
                <span className="text-[11px] text-slate-400 font-medium">Як на сайті</span>
              </div>

              {/* Card replication */}
              <div className="rounded-2xl border border-slate-200/70 p-4 bg-[#F8F9FB]/50">
                <div className="relative mb-4">
                  <div className="aspect-[4/5] w-full max-w-[280px] mx-auto overflow-hidden rounded-2xl bg-slate-200 shadow-sm relative">
                    <img
                      src={previewPhoto}
                      alt={previewName}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900/75 via-slate-900/25 to-transparent" />
                    
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-xs text-xs font-semibold text-[#402872] shadow-xs">
                        <Sparkles className="w-3.5 h-3.5 text-[#FA6B03]" />
                        {previewBadge}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-center sm:text-left">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#00828F] mb-1">
                    {previewPosition}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {previewName}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 font-medium">
                    {formData.qualification || 'Кваліфікаційна категорія'}
                  </p>

                  {formData.quote && (
                    <blockquote className="mt-3 p-3 rounded-xl bg-white border-s-3 border-[#FA6B03] text-xs text-slate-600 italic">
                      «{formData.quote}»
                    </blockquote>
                  )}

                  {formData.bio && (
                    <p className="mt-3 text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {formData.bio}
                    </p>
                  )}

                  <div className="mt-4 pt-3 border-t border-slate-200/60 flex flex-wrap gap-1.5">
                    {previewTags.map((tag, idx) => (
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

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200/70 text-xs text-amber-900 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  Після натискання «Зберегти», інформація одразу збережеться та з'явиться у списку педагогів ліцею.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
export default TeacherOnboardingPage;
