import React from 'react';
import { ArrowLeft, ArrowRight, Calendar, GraduationCap, Check } from 'lucide-react';
import { DOCTORS, VeterinaryDoctor } from '../data/clinicData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { AppointmentSection } from '../components/AppointmentSection';

interface DoctorsPageProps {
  onNavigate: (path: string) => void;
}

export function DoctorsPage({ onNavigate }: DoctorsPageProps) {
  return (
    <div>
      <section className="bg-midnight text-porcelain py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-pistachio">
              Clinical Team Directory
            </p>
            <h1 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-porcelain">
              Expert Minds.{' '}
              <span className="font-serif italic font-normal text-pistachio">
                Gentle Hands.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-porcelain/85 leading-relaxed">
              Meet the licensed doctors of veterinary medicine leading diagnostics, surgery, feline
              care, and lifelong preventive wellness at Oakwood Veterinary Hospital.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-porcelain py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {DOCTORS.map((doc) => (
            <article
              key={doc.slug}
              className="bg-white rounded-2xl border border-midnight/12 overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch"
            >
              <div
                onClick={() => onNavigate(`/doctors/${doc.slug}`)}
                className="sm:col-span-5 aspect-[3/4] sm:aspect-auto bg-aqua cursor-pointer overflow-hidden"
              >
                <ImageWithFallback
                  src={doc.portrait}
                  alt={doc.portraitAlt}
                  className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-300"
                />
              </div>

              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <p className="text-xs text-ink-muted">
                    {doc.credentials} · {doc.experienceSummary}
                  </p>
                  <h2 className="font-display font-bold text-2xl text-midnight">
                    {doc.name}
                  </h2>
                  <p className="text-sm font-semibold text-terracotta-dark">{doc.role}</p>
                  <p className="text-sm text-ink/80 leading-relaxed">{doc.bio}</p>
                </div>

                <div className="pt-4 border-t border-midnight/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-ink-muted">Hours: {doc.consultationDays}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/doctors/${doc.slug}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-midnight hover:text-terracotta-dark transition-colors cursor-pointer"
                  >
                    Full Profile
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

interface DoctorDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function DoctorDetailPage({ slug, onNavigate }: DoctorDetailPageProps) {
  const doctor: VeterinaryDoctor | undefined = DOCTORS.find((d) => d.slug === slug);

  if (!doctor) {
    return (
      <section className="bg-porcelain py-24 text-center px-5">
        <h1 className="font-display font-bold text-3xl text-midnight">Doctor Profile Not Found</h1>
        <button
          type="button"
          onClick={() => onNavigate('/doctors')}
          className="mt-6 px-5 py-2.5 rounded-lg bg-midnight text-porcelain text-sm font-semibold cursor-pointer"
        >
          View All Veterinarians
        </button>
      </section>
    );
  }

  return (
    <div>
      <section className="bg-midnight text-porcelain py-14 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/doctors')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-pistachio hover:text-porcelain mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Veterinarians
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <div className="rounded-2xl overflow-hidden aspect-[3/4] border border-porcelain/15 bg-midnight-deep">
                <ImageWithFallback
                  src={doctor.portrait}
                  alt={doctor.portraitAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs sm:text-sm text-pistachio">
                {doctor.credentials} · {doctor.experienceSummary}
              </p>
              <h1 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-porcelain">
                {doctor.name}, <span className="text-pistachio">{doctor.credentials}</span>
              </h1>
              <p className="text-lg font-medium text-terracotta">{doctor.role}</p>
              <p className="text-base text-porcelain/85 leading-relaxed max-w-2xl">
                {doctor.bio}
              </p>

              <blockquote className="font-serif italic text-xl text-pistachio pt-2">
                “{doctor.quote}”
              </blockquote>

              <div className="pt-4 flex flex-wrap items-center gap-6 text-sm text-porcelain/80 border-t border-porcelain/15">
                <span className="inline-flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-pistachio" aria-hidden="true" />
                  {doctor.education}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-pistachio" aria-hidden="true" />
                  Consultations: {doctor.consultationDays}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-midnight/12 space-y-4">
            <h2 className="font-display font-bold text-2xl text-midnight">
              Clinical Focus & Specializations
            </h2>
            <p className="text-sm text-ink-muted">{doctor.specialization}</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {doctor.clinicalFocus.map((focus) => (
                <li
                  key={focus}
                  className="flex items-start gap-2.5 text-sm text-ink bg-aqua/40 rounded-xl p-3.5"
                >
                  <Check className="w-4 h-4 text-terracotta-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{focus}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 bg-pistachio/50 rounded-2xl p-6 sm:p-8 border border-midnight/12 space-y-4">
            <h2 className="font-display font-bold text-xl text-midnight">
              Colleagues in Care
            </h2>
            <div className="space-y-3">
              {DOCTORS.filter((d) => d.slug !== doctor.slug).map((peer) => (
                <button
                  key={peer.slug}
                  type="button"
                  onClick={() => onNavigate(`/doctors/${peer.slug}`)}
                  className="w-full text-left p-3.5 rounded-xl bg-porcelain border border-midnight/10 hover:border-midnight/35 flex items-center justify-between gap-3 cursor-pointer transition-colors"
                >
                  <div>
                    <p className="font-display font-semibold text-sm text-midnight">
                      {peer.name}, {peer.credentials}
                    </p>
                    <p className="text-xs text-ink-muted">{peer.role}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-midnight shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AppointmentSection compactTopPadding />
    </div>
  );
}
