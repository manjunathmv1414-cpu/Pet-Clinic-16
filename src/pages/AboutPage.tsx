import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  CLINIC_INFO,
  IMAGES,
  WHY_CHOOSE_PILLARS,
  DOCTORS,
} from '../data/clinicData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CatAnatomyLineArt, DogSilhouetteLineArt } from '../components/VetIllustrations';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Editorial Hero */}
      <section className="bg-midnight text-porcelain py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm font-medium text-pistachio">
                About {CLINIC_INFO.legalName}
              </p>
              <h1 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-porcelain">
                A Calmer Standard for{' '}
                <span className="font-serif italic font-normal text-pistachio">
                  Companion Medicine.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-porcelain/85 leading-relaxed max-w-xl">
                Founded in North Seattle by primary care and surgical veterinarians, Oakwood was
                designed from the floor plan up to reduce patient anxiety while delivering
                hospital-grade diagnostics and surgical precision.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/book')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-terracotta text-ink text-sm font-semibold hover:bg-pistachio transition-colors cursor-pointer"
                >
                  Schedule a First Visit
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/doctors')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-porcelain/30 text-porcelain text-sm font-medium hover:bg-porcelain/10 transition-colors cursor-pointer"
                >
                  Meet Our Veterinarians
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-porcelain/15 aspect-[4/3]">
                <ImageWithFallback
                  src={IMAGES.examRoom}
                  alt="Veterinarian speaking with pet parent and Labrador inside Oakwood consultation room"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Philosophy & Anatomy Art */}
      <section className="bg-porcelain py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium text-terracotta-dark">
                How We Practice
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-midnight leading-tight">
                Listening First. Testing Thoughtfully.
              </h2>
              <p className="text-base text-ink/85 leading-relaxed">
                Every visit begins without a clock hovering over the door. Our consultation
                appointments allow 30 to 45 minutes so we can observe how your dog or cat settles,
                understand subtle changes at home, and explain diagnostic options transparently.
              </p>
              <ul className="space-y-3 pt-2">
                {[
                  'Dedicated feline wing isolated from canine scent and sound',
                  'Written, itemized estimates reviewed before every test or procedure',
                  'Same-day in-house hematology, digital radiography, and ultrasound',
                  'Direct post-visit medical summaries emailed to your household',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink">
                    <Check className="w-4 h-4 text-terracotta-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-aqua/55 border border-midnight/12 p-6 space-y-4">
                <p className="text-xs font-semibold text-midnight">Canine Medicine</p>
                <DogSilhouetteLineArt className="w-full h-40 text-midnight" />
                <p className="text-sm text-ink/80">
                  Floor-level non-slip exam mats, quiet side-entry access for reactive dogs, and
                  evidence-based orthopedic and cardiac screening.
                </p>
              </div>
              <div className="rounded-2xl bg-pistachio/50 border border-midnight/12 p-6 space-y-4">
                <p className="text-xs font-semibold text-midnight">Feline Medicine</p>
                <CatAnatomyLineArt className="w-full h-40 text-midnight" />
                <p className="text-sm text-ink/80">
                  Warm pheromone-diffused rooms, elevated carrier benches, and specialized care for
                  feline kidney, thyroid, and dental wellness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Six Pillars */}
      <section className="bg-porcelain-warm py-20 border-t border-midnight/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-12 space-y-2">
            <p className="text-xs font-medium text-terracotta-dark">Core Commitments</p>
            <h2 className="font-display font-bold text-3xl text-midnight">
              Built for Medical Trust & Everyday Warmth
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-porcelain rounded-2xl p-6 border border-midnight/12 space-y-2.5"
              >
                <span className="font-display font-bold text-sm text-terracotta-dark tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="font-display font-bold text-lg text-midnight">{pillar.title}</h3>
                <p className="text-sm text-ink/80 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-midnight text-porcelain p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-2xl">
                {DOCTORS.length} Veterinarians Collaborating Under One Roof
              </h3>
              <p className="text-sm text-porcelain/80 mt-1">
                Explore each doctor’s education, clinical focus, and consultation schedule.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/doctors')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-terracotta text-ink text-sm font-semibold hover:bg-pistachio transition-colors shrink-0 cursor-pointer"
            >
              View Veterinary Directory
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
