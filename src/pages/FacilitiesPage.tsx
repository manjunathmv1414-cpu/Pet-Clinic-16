import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { FACILITIES } from '../data/clinicData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { AppointmentSection } from '../components/AppointmentSection';

interface FacilitiesPageProps {
  onNavigate: (path: string) => void;
}

export function FacilitiesPage({ onNavigate }: FacilitiesPageProps) {
  return (
    <div>
      <section className="bg-midnight text-porcelain py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-pistachio">
              Clinical Architecture & Equipment
            </p>
            <h1 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-porcelain">
              Designed for Quiet Comfort &{' '}
              <span className="font-serif italic font-normal text-pistachio">
                Diagnostic Precision.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-porcelain/85 leading-relaxed">
              From acoustic feline examination suites to our positive-pressure surgical theatre and
              rapid point-of-care laboratory, every corner of Oakwood supports calm, accurate care.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-porcelain py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-12">
          {FACILITIES.map((facility, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div
                key={facility.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-2xl p-5 sm:p-8 border border-midnight/12"
              >
                <div
                  className={`lg:col-span-6 rounded-xl overflow-hidden aspect-[16/10] bg-aqua ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <ImageWithFallback
                    src={facility.image}
                    alt={facility.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className={`lg:col-span-6 space-y-4 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-medium text-terracotta-dark">{facility.category}</p>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-midnight">
                    {facility.title}
                  </h2>
                  <p className="text-base text-ink/85 leading-relaxed">{facility.summary}</p>
                  <ul className="space-y-2.5 pt-2">
                    {facility.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5 text-sm text-ink">
                        <Check
                          className="w-4 h-4 text-terracotta-dark shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('/services')}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-midnight hover:text-terracotta-dark transition-colors cursor-pointer"
                    >
                      See Related Clinical Services
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <AppointmentSection compactTopPadding />
    </div>
  );
}
