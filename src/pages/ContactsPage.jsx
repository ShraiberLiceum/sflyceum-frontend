import React, { useState } from 'react';
import { MapPin, Phone, AtSign, Send, CheckCircle2 } from 'lucide-react';
import { SocialIcon } from '../components/SocialIcons';
import { lyceumApi } from '../services/api';

export function ContactsPage({ config }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ submitting: false, sent: false, error: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, sent: false, error: '' });
    try {
      await lyceumApi.sendContactForm(form);
      setStatus({ submitting: false, sent: true, error: '' });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ submitting: false, sent: false, error: err.message || 'Помилка відправки' });
    }
  };

  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Ліва колонка: Логотип, назва, контакти, соцмережі */}
          <div className="space-y-6">
            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <img
                src={config.assets.logoColor}
                alt={config.contacts.fullTitle}
                className="h-24 w-auto object-contain mb-4"
              />
              <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                {config.contacts.fullTitle}
              </h1>
            </div>

            <div className="space-y-4 pt-2 border-t border-slate-100">
              <a
                href={config.contacts.mapUrl}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="flex items-start gap-4 group text-slate-700 hover:text-[#402872] transition-colors"
              >
                <span className="w-10 h-10 rounded-lg bg-[#00828F]/10 text-[#00828F] flex items-center justify-center shrink-0 group-hover:bg-[#00828F] group-hover:text-white transition-colors">
                  <MapPin className="w-5 h-5" />
                </span>
                <span className="pt-2 text-base font-medium leading-snug">
                  {config.contacts.address}
                </span>
              </a>

              <a
                href={`tel:${config.contacts.phoneRaw}`}
                className="flex items-center gap-4 group text-slate-700 hover:text-[#402872] transition-colors"
              >
                <span className="w-10 h-10 rounded-lg bg-[#00828F]/10 text-[#00828F] flex items-center justify-center shrink-0 group-hover:bg-[#00828F] group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </span>
                <span className="text-base font-medium">{config.contacts.phone}</span>
              </a>

              <a
                href={`mailto:${config.contacts.email}`}
                className="flex items-center gap-4 group text-slate-700 hover:text-[#402872] transition-colors"
              >
                <span className="w-10 h-10 rounded-lg bg-[#00828F]/10 text-[#00828F] flex items-center justify-center shrink-0 group-hover:bg-[#00828F] group-hover:text-white transition-colors">
                  <AtSign className="w-5 h-5" />
                </span>
                <span className="text-base font-medium">{config.contacts.email}</span>
              </a>
            </div>

            {/* Соцмережі */}
            <div className="flex items-center gap-2.5 pt-2">
              {config.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target={soc.url !== '#' ? '_blank' : undefined}
                  rel="nofollow noopener noreferrer"
                  aria-label={soc.name}
                  className="w-10 h-10 rounded-lg bg-slate-100 text-slate-600 hover:bg-[#402872] hover:text-white flex items-center justify-center transition-colors"
                >
                  <SocialIcon type={soc.id} className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Права колонка: Форма зворотного зв'язку "Ми на зв'язку" */}
          <div className="bg-slate-50/80 p-6 sm:p-8 rounded-2xl border border-slate-200/80">
            <h2 className="text-2xl font-bold text-slate-900 uppercase tracking-wide mb-6">
              Ми на зв'язку
            </h2>

            {status.sent ? (
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#00828F] mx-auto" />
                <h3 className="font-semibold text-slate-900 text-lg">Повідомлення надіслано</h3>
                <p className="text-sm text-slate-600">
                  Дякуємо за звернення до Білоцерківського корпоративного ліцею родини Шрайбер.
                </p>
                <button
                  onClick={() => setStatus({ submitting: false, sent: false, error: '' })}
                  className="mt-2 inline-block text-sm font-medium text-[#402872] underline"
                >
                  Надіслати ще одне повідомлення
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="sr-only">Ім'я</label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Ім'я"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/15 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="sr-only">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/15 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="sr-only">Повідомлення</label>
                  <textarea
                    id="message"
                    rows="5"
                    required
                    placeholder="Повідомлення"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#402872] focus:ring-2 focus:ring-[#402872]/15 transition-all resize-y"
                  />
                </div>

                {status.error && (
                  <p className="text-sm text-red-600">{status.error}</p>
                )}

                <button
                  type="submit"
                  disabled={status.submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#402872] hover:bg-[#2d1b52] text-white font-semibold transition-colors disabled:opacity-60"
                >
                  <span>{status.submitting ? 'Відправка...' : 'Надіслати'}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
