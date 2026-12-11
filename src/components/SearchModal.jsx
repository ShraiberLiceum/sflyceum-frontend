import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { lyceumApi } from '../services/api';

export function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    let active = true;
    lyceumApi.searchSite(query).then((res) => {
      if (active) setResults(res);
    });
    return () => { active = false; };
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/70 backdrop-blur-sm pt-20 px-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-100">
        <div className="flex items-center px-5 py-4 border-b border-slate-100">
          <Search className="w-5 h-5 text-brand-purple mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Пошук по сайту (наприклад: атестація, контакти, іврит)..."
            className="w-full text-base text-slate-800 placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition-colors"
            aria-label="Закрити пошук"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-3">
          {query.trim() === '' ? (
            <p className="text-sm text-slate-400 text-center py-6">
              Введіть запит для пошуку по сторінках та документах ліцею
            </p>
          ) : results.length === 0 ? (
            <p className="text-sm text-slate-500 text-center py-6">
              За запитом «{query}» нічого не знайдено
            </p>
          ) : (
            <ul className="space-y-1">
              {results.map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 group transition-colors"
                  >
                    <div>
                      <div className="font-semibold text-slate-800 group-hover:text-brand-purple transition-colors">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{item.snippet}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-brand-orange transition-colors shrink-0 ml-3" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
