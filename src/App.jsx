
import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import './App.css';

const routeTitles = {
  '/': 'Jet Portfolio',
  '/about': 'About Jet | Jet Portfolio',
  '/projects': 'Projects | Jet Portfolio',
};

function RouteLifecycle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const routeKey = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    document.title = routeTitles[routeKey] || 'Page not found | Jet Portfolio';
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    const heading = document.querySelector('[data-route-heading]');
    if (heading instanceof HTMLElement) {
      heading.focus({ preventScroll: true });
    }
  }, [pathname]);

  return null;
}

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-container">
      <Sidebar theme={theme} toggleTheme={toggleTheme} />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <main id="main-content" tabIndex="-1">
        <RouteLifecycle />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <div className="footer-copyright">
          © 2026 | Jet
        </div>
      </main>
    </div>
  );
}

export default App;
