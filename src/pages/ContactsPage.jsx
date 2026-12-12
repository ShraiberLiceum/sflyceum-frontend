import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';
import { lyceumApi } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export function ContactsPage({ config }) {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', contact: '', message: '' });
  const [status, setStatus] = useState('idle');

  const contacts = config?.contacts || {
    phone: '+38 093 748 88 49',
    email: 'sf.lyceum@gmail.com',
    mapUrl: 'https://maps.app.goo.gl/PtxKRG75ySESwaCa6',
    embedMapUrl: 'https://maps.google.com/maps?q=%D0%B2%D1%83%D0%BB.+%D0%9F%D0%B0%D0%B2%D0%BB%D0%B0+%D0%A1%D0%BA%D0%BE%D1%80%D0%BE%D0%BF%D0%B0%D0%B4%D1%81%D1%8C%D0%BA%D0%BE%D0%B3%D0%BE%2C+4%2C+%D0%91%D1%96%D0%BB%D0%B0+%D0%A6%D0%B5%D1%80%D0%BA%D0%B2%D0%B0&t=&z=16&ie=UTF8&iwloc=&output=embed',
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setStatus('sending');
    try {
      await lyceumApi.sendContactForm(form);
      setStatus('sent');
      setForm({ name: '', contact: '', message: '' });
    } catch {
      setStatus('idle');
    }
  };

  return (
    <div className="bg-white flex-1">
      <section className="page-hero-section">
        <div className="page-hero-container">
          <div className="page-badge-purple">
            <MapPin className="w-3.5 h-3.5" />
            <span>{t('contacts.badge')}</span>
          </div>
          <h1 className="page-heading">
            {t('contacts.title')}
          </h1>
          <p className="page-lead max-w-2xl">
            {t('contacts.subtitle')}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Ліва колонка: контактні картки */}
          <div className="lg:col-span-5 space-y-4">
            <div className="card-subtle flex flex-col gap-3">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FA6B03]/10 text-[#FA6B03] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {t('contacts.addressLabel')}
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-slate-900 mt-1">
                    {t('contacts.addressValue')}
                  </div>
                </div>
              </div>

              <div className="w-full h-48 sm:h-56 rounded-xl overflow-hidden border border-slate-200 mt-1 shadow-sm bg-slate-50">
                <iframe
                  title="Google Maps"
                  src={contacts.embedMapUrl || `https://maps.google.com/maps?q=${encodeURIComponent('вул. Павла Скоропадського, 4, м. Біла Церква')}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="card-subtle flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#402872]/10 text-[#402872] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {t('contacts.phoneLabel')}
                </div>
                <a
                  href={`tel:${contacts.phone.replace(/\s+/g, '')}`}
                  dir="ltr"
                  className="inline-block text-sm sm:text-base font-semibold text-slate-900 hover:text-[#402872] mt-1 transition-colors"
                >
                  {contacts.phone}
                </a>
              </div>
            </div>

            <div className="card-subtle flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#00828F]/10 text-[#00828F] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {t('contacts.emailLabel')}
                </div>
                <a
                  href={`mailto:${contacts.email}`}
                  className="inline-block text-sm sm:text-base font-semibold text-slate-900 hover:text-[#00828F] mt-1 transition-colors"
                >
                  {contacts.email}
                </a>
              </div>
            </div>
          </div>

          {/* Права колонка: форма зворотного зв'язку */}
          <div className="lg:col-span-7">
            <div className="card-surface p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
                {t('contacts.formTitle')}
              </h2>

              {status === 'sent' ? (
                <div className="p-6 rounded-2xl bg-teal-50 border border-teal-200 text-teal-900 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#00828F] shrink-0" />
                  <p className="text-sm sm:text-base font-medium">{t('contacts.successMsg')}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="form-group">
                    <label className="form-label">
                      {t('contacts.nameLabel')}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={t('contacts.namePlaceholder')}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      {t('contacts.phoneInputLabel')}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.contact}
                      onChange={(e) => setForm({ ...form, contact: e.target.value })}
                      placeholder={t('contacts.phonePlaceholder')}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      {t('contacts.messageLabel')}
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={t('contacts.messagePlaceholder')}
                      className="form-textarea"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary"
                  >
                    <Send className="w-4 h-4" />
                    <span>{status === 'sending' ? t('contacts.sending') : t('contacts.submitBtn')}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}