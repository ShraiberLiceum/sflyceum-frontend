import React, { useEffect, useState } from 'react';
import { BrowserRouter, HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { lyceumApi } from './services/api';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ContactsPage } from './pages/ContactsPage';
import { CertificationPage } from './pages/CertificationPage';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { TeachingStaffPage } from './pages/TeachingStaffPage';

function Layout({ config }) {
  const location = useLocation();
  // Як і в WordPress-експорті (us_footer_id = 0 на головній сторінці), футер показуємо на всіх внутрішніх сторінках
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
          <Route path="/news" element={<PlaceholderPage slug="news" />} />
          <Route path="/education" element={<PlaceholderPage slug="education" />} />
          <Route path="/teaching-staff" element={<PlaceholderPage slug="staff" />} />
          <Route path="/certification-2026" element={<CertificationPage />} />
          <Route path="/contacts" element={<ContactsPage config={config} />} />
          <Route path="*" element={<PlaceholderPage slug="about" />} />
          <Route path="/teaching-staff" element={<TeachingStaffPage />} />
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

  // HashRouter гарантує 100% роботу на GitHub Pages без 404 при оновленні сторінки.
  // Коли переїдете на власний сервер/Cloudflare/Amplify — можна замінити на BrowserRouter.
  const Router = import.meta.env.VITE_USE_BROWSER_ROUTER === 'true' ? BrowserRouter : HashRouter;

  return (
    <Router>
      <Layout config={config} />
    </Router>
  );
}
