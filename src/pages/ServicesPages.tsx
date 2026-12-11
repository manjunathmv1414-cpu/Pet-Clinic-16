import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import { SERVICES, DOCTORS, VeterinaryService } from '../data/clinicData';
import { ServiceIllustration } from '../components/VetIllustrations';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { AppointmentSection } from '../components/AppointmentSection';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [filter, setFilter] = useState<'all' | 'wellness' | 'clinical'>('all');

  const filteredServices = SERVICES.filter((svc) => {
    if (filter === 'all') return true;
    if (filter === 'wellness') {
      return [
        'general-consultation',
        'preventive-healthcare',
        'vaccination',
        'pet-nutrition',
        'senior-pet-care',
      ].includes(svc.slug);
    }
    return [
      'pet-surgery',
      'diagnostics-laboratory',
      'dental-healthcare',
      'emergency-care',
    ].includes(svc.slug);
  });

  return (
    <div>
      <section className="bg-midnight text-porcelain py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-pistachio">
              Clinical Capabilities
            </p>
            <h1 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-porcelain">
              Veterinary Services for Every{' '}
              <span className="font-serif italic font-normal text-pistachio">
                Chapter of Care.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-porcelain/85 leading-relaxed">
              From puppy vaccinations and clinical nutrition to digital diagnostics, dental
              radiography, and soft-tissue surgery—every discipline lives under one thoughtful roof.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="mt-8 inline-flex p-1 rounded-xl bg-midnight-deep border border-porcelain/15">
            {[
              { key: 'all', label: 'All Services (9)' },
              { key: 'wellness', label: 'Wellness & Preventive' },
              { key: 'clinical', label: 'Surgery, Dental & Diagnostics' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key as 'all' | 'wellness' | 'clinical')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab.key
                    ? 'bg-terracotta text-ink font-semibold'
                    : 'text-porcelain/80 hover:text-porcelain'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-porcelain py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <article
              key={service.slug}
              onClick={() => onNavigate(`/services/${service.slug}`)}
              className="group rounded-2xl bg-white border border-midnight/12 overflow-hidden flex flex-col justify-between cursor-pointer hover:border-midnight/40 transition-colors"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-aqua">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-ink-muted tabular-nums">
                      {service.index} · {service.species} · {service.duration}
                    </span>
                    <ServiceIllustration
                      type={service.illustrationKey}
                      className="w-9 h-9 text-midnight shrink-0"
                    />
                  </div>
                  <h2 className="font-display font-bold text-xl text-midnight group-hover:text-terracotta-dark transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-sm text-ink/80 leading-relaxed">{service.shortSummary}</p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-midnight/10 flex items-center justify-between text-xs font-semibold text-midnight">
                <span>View Service Details</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <AppointmentSection compactTopPadding />
    </div>
  );
}

interface ServiceDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ServiceDetailPage({ slug, onNavigate }: ServiceDetailPageProps) {
  const service: VeterinaryService | undefined = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="bg-porcelain py-24 text-center px-5">
        <h1 className="font-display font-bold text-3xl text-midnight">Service Not Found</h1>
        <p className="text-ink-muted mt-2">
          Explore our complete directory of veterinary care services.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/services')}
          className="mt-6 px-5 py-2.5 rounded-lg bg-midnight text-porcelain text-sm font-semibold cursor-pointer"
        >
          Back to Services
        </button>
      </section>
    );
  }

  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div>
      <section className="bg-midnight text-porcelain py-14 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-pistachio hover:text-porcelain mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Veterinary Services
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-pistachio tabular-nums">
                <span>Service {service.index}</span>
                <span aria-hidden="true">·</span>
                <span>{service.species}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {service.duration}
                </span>
              </div>

              <h1 className="font-display font-bold text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] tracking-tight text-porcelain">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-porcelain/85 leading-relaxed">
                {service.fullDescription}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('book-appointment');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-terracotta text-ink text-sm font-semibold hover:bg-pistachio transition-colors cursor-pointer"
                >
                  Book {service.shortTitle}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-porcelain/15 aspect-[4/3]">
                <ImageWithFallback
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-midnight/12 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-2xl text-midnight">
                What Happens During This Visit
              </h2>
              <ServiceIllustration
                type={service.illustrationKey}
                className="w-11 h-11 text-midnight"
              />
            </div>
            <ul className="space-y-4">
              {service.whatToExpect.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-ink/85">
                  <CheckCircle2
                    className="w-5 h-5 text-terracotta-dark shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-aqua/55 rounded-2xl p-6 sm:p-8 border border-midnight/12 space-y-5">
            <h2 className="font-display font-bold text-2xl text-midnight">
              How to Prepare
            </h2>
            <ul className="space-y-3">
              {service.preparations.map((prep) => (
                <li key={prep} className="text-sm sm:text-base text-ink/85 leading-relaxed">
                  • {prep}
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-midnight/15">
              <p className="text-xs font-medium text-ink-muted mb-2">
                Primary Care Doctors Available
              </p>
              <div className="flex flex-wrap gap-2">
                {DOCTORS.slice(0, 3).map((doc) => (
                  <button
                    key={doc.slug}
                    type="button"
                    onClick={() => onNavigate(`/doctors/${doc.slug}`)}
                    className="px-3 py-1.5 rounded-lg bg-porcelain text-xs font-semibold text-midnight border border-midnight/15 hover:bg-midnight hover:text-porcelain transition-colors cursor-pointer"
                  >
                    {doc.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Services */}
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 mt-16">
          <h3 className="font-display font-bold text-xl text-midnight mb-6">
            Related Veterinary Services
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedServices.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onNavigate(`/services/${rel.slug}`)}
                className="text-left p-5 rounded-2xl bg-porcelain-warm border border-midnight/12 hover:border-midnight/35 transition-colors cursor-pointer"
              >
                <p className="text-xs text-ink-muted tabular-nums">
                  {rel.index} · {rel.duration}
                </p>
                <p className="font-display font-bold text-lg text-midnight mt-1">{rel.title}</p>
                <p className="text-xs text-ink/75 mt-1.5 line-clamp-2">{rel.shortSummary}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <AppointmentSection preselectedService={service.title} compactTopPadding />
    </div>
  );
}
