/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage, ServiceDetailPage } from './pages/ServicesPages';
import { DoctorsPage, DoctorDetailPage } from './pages/DoctorsPages';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { JournalPage, ArticleDetailPage } from './pages/JournalPages';
import {
  BookPage,
  ContactPage,
  FaqsPage,
  LegalPage,
  NotFoundPage,
} from './pages/UtilityPages';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Sync browser back/forward history
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Listen for Google Maps Platform Demo Key quota exhaustion events
  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  // Update document title dynamically per page
  useEffect(() => {
    const base = 'Oakwood Veterinary Hospital';
    if (currentPath === '/') {
      document.title = 'Oakwood Veterinary — Compassionate Pet Healthcare';
    } else if (currentPath === '/about') {
      document.title = `About Our Clinic — ${base}`;
    } else if (currentPath.startsWith('/services')) {
      document.title = `Veterinary Services — ${base}`;
    } else if (currentPath.startsWith('/doctors')) {
      document.title = `Our Veterinarians — ${base}`;
    } else if (currentPath === '/facilities') {
      document.title = `Clinic Facilities — ${base}`;
    } else if (currentPath.startsWith('/journal')) {
      document.title = `Pet Health Journal — ${base}`;
    } else if (currentPath === '/book') {
      document.title = `Book an Appointment — ${base}`;
    } else if (currentPath === '/contact') {
      document.title = `Contact & Directions — ${base}`;
    } else if (currentPath === '/faqs') {
      document.title = `Frequently Asked Questions — ${base}`;
    } else if (currentPath === '/privacy') {
      document.title = `Privacy Policy — ${base}`;
    } else if (currentPath === '/terms') {
      document.title = `Terms and Conditions — ${base}`;
    } else {
      document.title = `Page Not Found — ${base}`;
    }
  }, [currentPath]);

  const navigate = useCallback(
    (path: string) => {
      const normalized = normalizePath(path);
      if (normalized !== currentPath) {
        window.history.pushState({}, '', normalized);
        setCurrentPath(normalized);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPath]
  );

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/services') {
      return <ServicesPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      return <ServiceDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/doctors') {
      return <DoctorsPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/doctors/')) {
      const slug = currentPath.replace('/doctors/', '');
      return <DoctorDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/facilities') {
      return <FacilitiesPage onNavigate={navigate} />;
    }
    if (currentPath === '/journal') {
      return <JournalPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/journal/')) {
      const slug = currentPath.replace('/journal/', '');
      return <ArticleDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/book') {
      return <BookPage />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    if (currentPath === '/faqs') {
      return <FaqsPage onNavigate={navigate} />;
    }
    if (currentPath === '/privacy') {
      return <LegalPage mode="privacy" onNavigate={navigate} />;
    }
    if (currentPath === '/terms') {
      return <LegalPage mode="terms" onNavigate={navigate} />;
    }
    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-porcelain text-ink">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
