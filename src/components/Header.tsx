import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS = [
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Doctors', path: '/doctors' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Journal', path: '/journal' },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-midnight text-porcelain border-b border-porcelain/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display font-semibold text-lg sm:text-xl tracking-tight text-porcelain whitespace-nowrap shrink-0 hover:text-pistachio transition-colors"
        >
          Oakwood Veterinary
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-porcelain/85"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentPath === item.path || currentPath.startsWith(`${item.path}/`);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-porcelain ${
                  isActive ? 'text-porcelain' : ''
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-terracotta rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('/book')}
            className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-terracotta text-ink hover:bg-pistachio hover:text-midnight transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-porcelain hover:bg-porcelain/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-midnight-deep border-t border-porcelain/12 px-5 py-6">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {[
              { label: 'Home', path: '/' },
              ...NAV_ITEMS,
              { label: 'Contact Us', path: '/contact' },
              { label: 'FAQs', path: '/faqs' },
            ].map((item) => {
              const isActive =
                item.path === '/'
                  ? currentPath === '/'
                  : currentPath === item.path || currentPath.startsWith(`${item.path}/`);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-midnight text-pistachio'
                      : 'text-porcelain/90 hover:bg-midnight/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-6 pt-5 border-t border-porcelain/12 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-porcelain/25 text-porcelain text-sm font-medium hover:bg-porcelain/10"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {CLINIC_INFO.phoneDisplay}
            </a>
            <a
              href={CLINIC_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-pistachio text-midnight text-sm font-semibold hover:bg-aqua"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp Clinic
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
