import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { CLINIC_INFO, SERVICES } from '../data/clinicData';
import { BrandMark, FooterAbstractBotanical } from './VetIllustrations';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="relative bg-midnight text-porcelain overflow-hidden">
      <div className="absolute right-0 bottom-0 w-80 h-56 pointer-events-none">
        <FooterAbstractBotanical />
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 pt-16 pb-10">
        {/* Top Editorial Banner Row */}
        <div className="pb-12 border-b border-porcelain/15 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <BrandMark className="w-8 h-8 text-pistachio" />
              <span className="font-display font-semibold text-2xl tracking-tight text-porcelain">
                {CLINIC_INFO.legalName}
              </span>
            </div>
            <p className="text-porcelain/80 text-base leading-relaxed">
              Modern veterinary medicine guided by genuine compassion, calm architecture,
              and transparent partnership with pet parents across Seattle.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-porcelain/25 text-sm font-medium text-porcelain hover:bg-porcelain/10 transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-pistachio" aria-hidden="true" />
              <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
            </a>
            <a
              href={CLINIC_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-pistachio text-midnight text-sm font-semibold hover:bg-aqua transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp Desk
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/book')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-terracotta text-ink text-sm font-semibold hover:bg-porcelain transition-colors whitespace-nowrap cursor-pointer"
            >
              Book Visit
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Navigation & Directory Columns */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Clinic Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-pistachio">
              Explore Clinic
            </h2>
            <ul className="space-y-2.5 text-sm text-porcelain/80">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Our Clinic', path: '/about' },
                { label: 'Our Veterinarians', path: '/doctors' },
                { label: 'Clinic Facilities', path: '/facilities' },
                { label: 'Pet Health Journal', path: '/journal' },
                { label: 'Book an Appointment', path: '/book' },
                { label: 'Contact & Directions', path: '/contact' },
                { label: 'FAQs', path: '/faqs' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleLink(e, link.path)}
                    className="hover:text-pistachio transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Veterinary Services */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-pistachio">
              Veterinary Services
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-porcelain/80">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => handleLink(e, `/services/${service.slug}`)}
                    className="hover:text-pistachio transition-colors"
                  >
                    {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Opening Hours */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="font-display text-sm font-semibold tracking-wide text-pistachio">
                Hospital Hours
              </h2>
              <dl className="space-y-2.5 text-sm">
                {CLINIC_INFO.hours.map((item) => (
                  <div key={item.days}>
                    <dt className="text-porcelain/65">{item.days}</dt>
                    <dd className="text-porcelain font-medium tabular-nums">{item.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-sm font-semibold tracking-wide text-pistachio">
                Visit & Connect
              </h2>
              <div className="space-y-3 text-sm text-porcelain/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {CLINIC_INFO.addressLine1}
                    <br />
                    {CLINIC_INFO.addressLine2}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
                  <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-pistachio">
                    {CLINIC_INFO.email}
                  </a>
                </p>
                <div className="pt-2 flex items-center gap-4 text-xs text-porcelain/75">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-pistachio underline underline-offset-4"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-pistachio underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-pistachio underline underline-offset-4"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 border-t border-porcelain/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-porcelain/65">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/privacy"
              onClick={(e) => handleLink(e, '/privacy')}
              className="hover:text-porcelain transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLink(e, '/terms')}
              className="hover:text-porcelain transition-colors"
            >
              Terms and Conditions
            </a>
            <a
              href="/faqs"
              onClick={(e) => handleLink(e, '/faqs')}
              className="hover:text-porcelain transition-colors"
            >
              Patient FAQs
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
