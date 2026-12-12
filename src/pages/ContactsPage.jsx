import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';
import { lyceumApi } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export function ContactsPage({ config }) {
  const [formData, setFormData] = useState({ name: '', contact: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: null, error: null });
  const { lang, t } = useLanguage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, error: null });
    try {
      const res = await lyceumApi.sendContactForm({ ...formData, lang });
      setStatus({ loading: false, success: res.message, error: null });
      setFormData({ name: '', contact: '', message: '' });
    } catch (err) {
      setStatus({ loading: false, success: null, error: err.message });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#402872] tracking-tight mb-3">
          {t('contacts.title')}
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          {t('contacts.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="space-y-6">
          <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200/70 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#402872] text-white flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{t('contacts.addressLabel')}</h3>
                <p className="text-slate-600 mt-1">{config.contacts.address}</p>
                <a
                  href={config.contacts.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-sm font-medium text-[#00828F] hover:text-[#FA6B03] transition-colors"
                >
                  {t('contacts.openMaps')}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#00828F] text-white flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{t('contacts.phoneLabel')}</h3>
                <a
                  href={`tel:${config.contacts.phone.replace(/\s+/g, '')}`}
                  dir="ltr"
                  className="text-slate-600 hover:text-[#402872] mt-1 inline-block font-medium"
                >
                  {config.contacts.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#FA6B03] text-white flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{t('contacts.emailLabel')}</h3>
                <a
                  href={`mailto:${config.contacts.email}`}
                  className="text-slate-600 hover:text-[#402872] mt-1 inline-block font-medium"
                >
                  {config.contacts.email}
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 h-64 bg-slate-100">
            <iframe
              title="Bila Tserkva Corporate Lyceum of the Schreiber Family"
              src="https://www.google.com/maps?q=вул.+Павла+Скоропадського,+4,+Біла+Церква&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">{t('contacts.formTitle')}</h2>

          {status.success ? (
            <div className="p-6 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-[#00828F] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">{status.success}</p>
                <button
                  type="button"
                  onClick={() => setStatus({ loading: false, success: null, error: null })}
                  className="mt-3 text-sm font-medium text-[#00828F] underline"
                >
                  OK
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {t('contacts.nameLabel')}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/20 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {t('contacts.phoneInputLabel')}
                </label>
                <input
                  type="text"
                  required
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/20 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {t('contacts.messageLabel')}
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/20 outline-none transition"
                />
              </div>

              {status.error && (
                <p className="text-sm text-red-600">{status.error}</p>
              )}

              <button
                type="submit"
                disabled={status.loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#402872] hover:bg-[#2d1b52] text-white font-semibold transition-colors disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>
                  {status.loading ? t('contacts.sendingBtn') : t('contacts.submitBtn')}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
