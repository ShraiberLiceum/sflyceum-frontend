import React, { useEffect, useState } from 'react';
import { BrowserRouter, HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { lyceumApi } from './services/api';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { NewsPage } from './pages/NewsPage';
import { ContactsPage } from './pages/ContactsPage';
import { CertificationPage } from './pages/CertificationPage';
import { TeachingStaffPage } from './pages/TeachingStaffPage';
import { EducationPage } from './pages/EducationPage';
import { AdminPage } from './pages/AdminPage';
import { TeacherOnboardingPage } from './pages/TeacherOnboardingPage';
import { PlaceholderPage } from './pages/PlaceholderPage';

function Layout({ config }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isAdminOrOnboarding = location.pathname.startsWith('/admin') || location.pathname.startsWith('/teacher-onboarding');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Якщо ми на сторінках адмінки або онбордингу, гарантуємо напрямок ltr та мову uk для документу
  useEffect(() => {
    if (isAdminOrOnboarding) {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = 'uk';
    }
  }, [isAdminOrOnboarding]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header config={config} />
      <main className="flex-1 flex flex-col">
        <Routes>
          <Route path="/" element={<HomePage config={config} />} />
          <Route path="/about" element={<PlaceholderPage slug="about" />} />
          <Route path="/news" element={<NewsPage config={config} />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/teaching-staff" element={<TeachingStaffPage />} />
          <Route path="/certification-2026" element={<CertificationPage />} />
          <Route path="/contacts" element={<ContactsPage config={config} />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/teacher-onboarding" element={<TeacherOnboardingPage />} />
          <Route path="*" element={<PlaceholderPage slug="about" />} />
        </Routes>
      </main>
      {!isHome && <Footer config={config} />}
    </div>
  );
}

export default function App() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    lyceumApi.getSiteConfig().then(setConfig);
  }, []);

  if (!config) return null;

  const Router = import.meta.env.VITE_USE_BROWSER_ROUTER === 'true' ? BrowserRouter : HashRouter;

  return (
    <LanguageProvider>
      <Router>
        <Layout config={config} />
      </Router>
    </LanguageProvider>
  );
}
