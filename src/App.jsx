import React, { useEffect, useState } from 'react';
import { BrowserRouter, HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { lyceumApi } from './services/api';
import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { NewsPage } from './pages/NewsPage';
import { ContactsPage } from './pages/ContactsPage';
import { CertificationPage } from './pages/CertificationPage';
import { TeachingStaffPage } from './pages/TeachingStaffPage';
import { PlaceholderPage } from './pages/PlaceholderPage';

function Layout({ config }) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header config={config} />
      <div className="flex-1 flex flex-col">
        <Routes>
          <Route path="/" element={<HomePage config={config} />} />
          <Route path="/about" element={<PlaceholderPage slug="about" />} />
          <Route path="/news" element={<NewsPage config={config} />} />
          <Route path="/education" element={<PlaceholderPage slug="education" />} />
          <Route path="/teaching-staff" element={<TeachingStaffPage />} />
          <Route path="/certification-2026" element={<CertificationPage />} />
          <Route path="/contacts" element={<ContactsPage config={config} />} />
          <Route path="*" element={<PlaceholderPage slug="about" />} />
        </Routes>
      </div>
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
