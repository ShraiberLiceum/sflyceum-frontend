import React, { useState } from 'react';
import { MapPin, Phone, Mail, ExternalLink, Send, CheckCircle2 } from 'lucide-react';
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
      <div className="bg-white">
        <section className="bg-[#F8F9FB] border-b border-slate-200/70 py-10 sm:py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#402872]/10 text-[#402872] text-xs font-semibold uppercase tracking-wider mb-4">
              <MapPin className="w-3.5 h-3.5" />
              <span>{t('contacts.badge')}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              {t('contacts.title')}
            </h1>
            <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-2xl">
              {t('contacts.subtitle')}
            </p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Ліва колонка: контактні картки */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-2xl bg-[#F8F9FB] border border-slate-200/80 flex items-start gap-4">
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
                  <a
                      href={contacts.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00828F] hover:text-[#402872] mt-2 transition-colors"
                  >
                    <span>{t('contacts.mapButton')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8F9FB] border border-slate-200/80 flex items-start gap-4">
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

              <div className="p-5 rounded-2xl bg-[#F8F9FB] border border-slate-200/80 flex items-start gap-4">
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
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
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
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                          {t('contacts.nameLabel')}
                        </label>
                        <input
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder={t('contacts.namePlaceholder')}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#402872] focus:outline-none text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                          {t('contacts.phoneInputLabel')}
                        </label>
                        <input
                            type="text"
                            required
                            value={form.contact}
                            onChange={(e) => setForm({ ...form, contact: e.target.value })}
                            placeholder={t('contacts.phonePlaceholder')}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#402872] focus:outline-none text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                          {t('contacts.messageLabel')}
                        </label>
                        <textarea
                            rows={4}
                            required
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            placeholder={t('contacts.messagePlaceholder')}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#402872] focus:outline-none text-sm"
                        />
                      </div>

                      <button
                          type="submit"
                          disabled={status === 'sending'}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#402872] hover:bg-[#2d1b52] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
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