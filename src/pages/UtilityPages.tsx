import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ShieldAlert,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { CLINIC_INFO, FAQS, IMAGES } from '../data/clinicData';
import { AppointmentSection } from '../components/AppointmentSection';
import { ClinicMap } from '../components/ClinicMap';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CatAnatomyLineArt } from '../components/VetIllustrations';

export function BookPage() {
  return (
    <div>
      <section className="bg-midnight text-porcelain py-12 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 max-w-2xl space-y-3">
          <p className="text-xs sm:text-sm font-medium text-pistachio">
            Online Scheduling & Triage
          </p>
          <h1 className="font-display font-bold text-[clamp(2.25rem,4vw,3.3rem)] leading-[1.08] tracking-tight text-porcelain">
            Book an Appointment
          </h1>
          <p className="text-base text-porcelain/85 leading-relaxed">
            Reserve a calm routine examination, dental check, or same-day urgent evaluation for your
            dog or cat.
          </p>
        </div>
      </section>
      <AppointmentSection />
    </div>
  );
}

export function ContactPage() {
  return (
    <div>
      <section className="bg-midnight text-porcelain py-14 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-pistachio">
              Location, Hours & Triage
            </p>
            <h1 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-porcelain">
              Contact Oakwood{' '}
              <span className="font-serif italic font-normal text-pistachio">
                Veterinary Hospital.
              </span>
            </h1>
            <p className="text-base text-porcelain/85 leading-relaxed">
              Reach our hospital reception by phone, message our care coordinators on WhatsApp, or
              plan your drive with step-free parking behind our north garden entrance.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-porcelain py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7">
            <ClinicMap />
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-midnight/12 overflow-hidden flex flex-col justify-between">
            <div className="aspect-[16/9] overflow-hidden bg-aqua">
              <ImageWithFallback
                src={IMAGES.parentStory}
                alt="Oakwood Veterinary Clinic entrance and timber bench"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-terracotta-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-midnight">{CLINIC_INFO.legalName}</p>
                    <p className="text-ink-muted">{CLINIC_INFO.fullAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-terracotta-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-0.5 tabular-nums">
                    {CLINIC_INFO.hours.map((item) => (
                      <p key={item.days}>
                        <span className="font-semibold text-midnight">{item.days}:</span>{' '}
                        <span className="text-ink/85">{item.time}</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldAlert
                    className="w-5 h-5 text-terracotta-dark shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-ink/80 leading-relaxed">{CLINIC_INFO.emergencyNote}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-midnight/12 flex flex-wrap gap-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-midnight text-porcelain text-xs sm:text-sm font-semibold tabular-nums"
                >
                  <Phone className="w-4 h-4 text-pistachio" aria-hidden="true" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-pistachio text-midnight text-xs sm:text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-midnight/20 text-midnight text-xs sm:text-sm font-medium"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AppointmentSection compactTopPadding />
    </div>
  );
}

interface FaqsPageProps {
  onNavigate: (path: string) => void;
}

export function FaqsPage({ onNavigate }: FaqsPageProps) {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);
  const [category, setCategory] = useState<string>('All');

  const categories = ['All', 'Appointments', 'Medical Care', 'Surgery & Dental', 'Urgent Care'];
  const visibleFaqs = FAQS.filter((item) => category === 'All' || item.category === category);

  return (
    <div>
      <section className="bg-midnight text-porcelain py-14 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-pistachio">Pet Parent Guide</p>
            <h1 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-porcelain">
              Frequently Asked Questions
            </h1>
            <p className="text-base text-porcelain/85 leading-relaxed">
              Clear answers about check-in, feline-only rooms, diagnostic turnaround, surgical
              monitoring, and same-day urgent care.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-porcelain py-16 sm:py-20">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-midnight text-porcelain'
                    : 'bg-white border border-midnight/15 text-midnight hover:bg-aqua/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {visibleFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-midnight/12 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      <p className="text-xs text-ink-muted mb-1">{faq.category}</p>
                      <h2 className="font-display font-semibold text-lg text-midnight">
                        {faq.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-midnight shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-base text-ink/85 leading-relaxed border-t border-midnight/8">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl bg-pistachio/60 p-6 sm:p-8 border border-midnight/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-xl text-midnight">
                Have a question specific to your pet?
              </h3>
              <p className="text-sm text-ink/80 mt-1">
                Call reception or send a quick note and our veterinary team will guide you.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-midnight text-porcelain text-sm font-semibold shrink-0 cursor-pointer"
            >
              Contact Clinic
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  onNavigate: (path: string) => void;
}

export function LegalPage({ mode, onNavigate }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <section className="bg-porcelain py-16 sm:py-20">
      <div className="max-w-[840px] mx-auto px-5 sm:px-8 space-y-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-midnight hover:text-terracotta-dark cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Homepage
        </button>

        <div className="space-y-2 border-b border-midnight/15 pb-6">
          <p className="text-xs text-ink-muted">Legal & Patient Records · {CLINIC_INFO.legalName}</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-midnight">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>
          <p className="text-sm text-ink-muted">Effective November 2026</p>
        </div>

        {isPrivacy ? (
          <div className="space-y-6 text-base text-ink/85 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-midnight">
                1. Information We Collect
              </h2>
              <p>
                When you request an appointment or contact {CLINIC_INFO.legalName}, we collect your
                name, phone number, email address, and details regarding your companion animal’s
                medical needs solely to coordinate veterinary care and hospital communications.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-midnight">
                2. Veterinary Medical Records Confidentiality
              </h2>
              <p>
                Patient charts, diagnostic imaging, and laboratory reports are maintained strictly
                for clinical care and shared only with your authorization (for example, with a
                referred specialist or boarding facility you designate).
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-midnight">
                3. Location Services & Third-Party Tools
              </h2>
              <p>
                Our location page embeds Google Maps to help you navigate to our hospital. Use of
                embedded maps is subject to Google Maps End User Terms and Google’s Privacy Policy.
              </p>
            </section>
          </div>
        ) : (
          <div className="space-y-6 text-base text-ink/85 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-midnight">
                1. Appointment Scheduling & Cancellations
              </h2>
              <p>
                Submitting an online appointment request initiates scheduling with our hospital team
                and is confirmed once our coordinators reply with your room time. We kindly request
                24 hours notice for routine rescheduling so urgent patients can utilize open slots.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-midnight">
                2. Estimates & Clinical Consent
              </h2>
              <p>
                Prior to diagnostics, anesthesia, or surgical procedures, your veterinarian provides
                an itemized written treatment plan for your review and authorization.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-midnight">
                3. Informational Content Disclaimer
              </h2>
              <p>
                Articles published in The Pet Health Journal provide general educational guidance and
                do not replace an in-person physical examination by a licensed veterinarian. If your
                pet shows urgent symptoms, call {CLINIC_INFO.phoneDisplay} immediately.
              </p>
            </section>
          </div>
        )}
      </div>
    </section>
  );
}

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <section className="bg-porcelain py-20 sm:py-28">
      <div className="max-w-[760px] mx-auto px-5 sm:px-8 text-center space-y-6">
        <div className="max-w-xs mx-auto text-midnight">
          <CatAnatomyLineArt className="w-full h-40" />
        </div>
        <p className="text-sm font-semibold text-terracotta-dark tabular-nums">404 · Page Not Found</p>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-midnight tracking-tight">
          Looks Like Someone Wandered Off the Trail.
        </h1>
        <p className="text-base text-ink/80 max-w-md mx-auto">
          The page you’re looking for may have moved. You can head back home, explore our veterinary
          services, or request a clinic visit directly.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="px-6 py-3 rounded-lg bg-midnight text-porcelain text-sm font-semibold hover:bg-midnight-deep transition-colors cursor-pointer"
          >
            Return Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="px-6 py-3 rounded-lg border border-midnight/20 text-midnight text-sm font-medium hover:bg-aqua/40 transition-colors cursor-pointer"
          >
            Browse Services
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/book')}
            className="px-6 py-3 rounded-lg bg-terracotta text-ink text-sm font-semibold hover:bg-pistachio transition-colors cursor-pointer"
          >
            Book a Visit
          </button>
        </div>
      </div>
    </section>
  );
}
