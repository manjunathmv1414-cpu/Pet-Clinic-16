import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  MessageCircle,
  Clock,
  MapPin,
  Mail,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';
import {
  CLINIC_INFO,
  IMAGES,
  SERVICES,
  DOCTORS,
  FACILITIES,
  WHY_CHOOSE_PILLARS,
  CARE_JOURNEY,
  PET_PARENT_STORIES,
  JOURNAL_ARTICLES,
} from '../data/clinicData';
import {
  HeroOrganicCurves,
  CatAnatomyLineArt,
  DogSilhouetteLineArt,
  ServiceIllustration,
} from '../components/VetIllustrations';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { AppointmentSection } from '../components/AppointmentSection';
import { ClinicMap } from '../components/ClinicMap';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeSpeciesArt, setActiveSpeciesArt] = useState<'dog' | 'cat'>('dog');
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  const currentStory = PET_PARENT_STORIES[activeStoryIndex];
  const currentStep = CARE_JOURNEY[activeJourneyStep];

  const handleAnchorScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* SECTION 1: CREATIVE HERO EXPERIENCE */}
      <section className="relative bg-midnight text-porcelain overflow-hidden">
        <div className="absolute -top-16 right-0 w-[680px] h-[560px] pointer-events-none opacity-85">
          <HeroOrganicCurves />
        </div>

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Editorial Typography */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-xs sm:text-sm font-medium text-pistachio tracking-wide">
                {CLINIC_INFO.tagline}
              </p>

              <h1 className="font-display font-bold text-[clamp(2.35rem,4.3vw,3.85rem)] leading-[1.06] tracking-tight text-porcelain max-w-xl">
                Because Every Life Deserves{' '}
                <span className="font-serif italic font-normal text-pistachio">
                  Exceptional Care.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-porcelain/85 leading-relaxed max-w-lg">
                From their first check-up to lifelong wellness, we make every visit a little more
                comfortable and every life a little healthier.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleAnchorScroll('book-appointment')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-terracotta text-ink font-semibold text-sm hover:bg-pistachio transition-colors duration-150 cursor-pointer"
                >
                  Book an Appointment
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/facilities')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-porcelain/30 text-porcelain font-medium text-sm hover:bg-porcelain/10 transition-colors duration-150 cursor-pointer"
                >
                  Explore Our Clinic
                </button>
              </div>

              {/* Clean Clinical Continuity Summary */}
              <div className="pt-6 border-t border-porcelain/15 grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <p className="font-display font-semibold text-xl sm:text-2xl text-pistachio tabular-nums">
                    4 DVMs
                  </p>
                  <p className="text-xs text-porcelain/75 mt-0.5">
                    Primary & surgical doctors
                  </p>
                </div>
                <div>
                  <p className="font-display font-semibold text-xl sm:text-2xl text-pistachio">
                    Cat & Dog
                  </p>
                  <p className="text-xs text-porcelain/75 mt-0.5">
                    Separated calm wings
                  </p>
                </div>
                <div>
                  <p className="font-display font-semibold text-xl sm:text-2xl text-pistachio tabular-nums">
                    7 Days
                  </p>
                  <p className="text-xs text-porcelain/75 mt-0.5">
                    Daily urgent triage slots
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Layered Photography & Floating Medical Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative grid grid-cols-12 gap-4 items-end">
                {/* Main Arch-Top Framed Photograph */}
                <div className="col-span-10 sm:col-span-9 col-start-1 sm:col-start-2">
                  <div className="rounded-t-[140px] rounded-b-2xl overflow-hidden border border-porcelain/15 bg-midnight-deep aspect-[4/3] shadow-2xl">
                    <ImageWithFallback
                      src={IMAGES.heroMain}
                      alt="Calm golden retriever and silver tabby cat inside Oakwood Veterinary Hospital"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Overlapping Secondary Examination Portrait */}
                <div className="hidden sm:block absolute -left-2 lg:-left-6 bottom-6 w-44 md:w-48 rounded-2xl overflow-hidden border-2 border-midnight bg-porcelain shadow-xl aspect-[3/4]">
                  <ImageWithFallback
                    src={IMAGES.heroDetail}
                    alt="Veterinarian gently checking a French bulldog heartbeat"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Medical Information Card */}
                <div className="col-span-12 sm:col-span-7 sm:col-start-6 -mt-6 sm:-mt-12 relative z-20 bg-porcelain text-ink rounded-xl p-4 sm:p-5 border border-midnight/15 shadow-lg">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-ink-muted">
                        Same-Day Diagnostics · North Seattle
                      </p>
                      <p className="font-display font-semibold text-base text-midnight mt-0.5">
                        In-House Lab, Ultrasound & Digital X-Ray
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('/services/diagnostics-laboratory')}
                      aria-label="Learn about Diagnostic and Laboratory Services"
                      className="w-9 h-9 rounded-lg bg-aqua text-midnight flex items-center justify-center shrink-0 hover:bg-terracotta transition-colors cursor-pointer"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCING THE CLINIC */}
      <section className="bg-porcelain py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Asymmetric Photographic Composition */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden border border-midnight/10 aspect-[4/3] bg-aqua">
                <ImageWithFallback
                  src={IMAGES.examRoom}
                  alt="Veterinarian consulting with a Labrador and pet parent in a sunlit birch consultation suite"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-6 bg-aqua text-midnight rounded-xl p-5 border border-midnight/12 max-w-xs">
                <p className="font-serif italic text-lg leading-snug text-midnight">
                  “Medicine grounded in patience, gentle handling, and honest clarity.”
                </p>
                <p className="text-xs font-medium text-ink-muted mt-2">
                  Dr. Sarah Jenkins, DVM · Medical Director
                </p>
              </div>
            </div>

            {/* Editorial Introduction */}
            <div className="lg:col-span-6 lg:pl-6 space-y-6">
              <p className="text-xs sm:text-sm font-medium text-terracotta-dark tracking-wide">
                Our Philosophy of Care
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] tracking-tight text-midnight">
                Healthcare Built Around the Ones You Love.
              </h2>
              <p className="text-base text-ink/85 leading-relaxed">
                At Oakwood Veterinary Hospital, clinical precision and emotional calm live side by
                side. We replaced cold stainless waiting rooms and rushed 15-minute slots with
                warm timber suites, species-separated wings, and diagnostic speed that respects your
                time and your pet’s comfort.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-2 border-t border-midnight/12">
                <div>
                  <h3 className="font-display font-semibold text-base text-midnight">
                    Veterinary Expertise
                  </h3>
                  <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                    Collaborative DVM clinicians across internal medicine, surgery, and feline care.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-base text-midnight">
                    Compassionate Approach
                  </h3>
                  <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                    Low-stress examination techniques paced to each animal’s body language.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-base text-midnight">
                    Modern Facilities
                  </h3>
                  <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                    Digital radiography, ultrasound, and sterile surgical suites under one roof.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-base text-midnight">
                    Lifelong Wellness
                  </h3>
                  <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                    Preventive baselines from puppy and kitten foundations through senior mobility.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-midnight hover:text-terracotta-dark transition-colors cursor-pointer"
                >
                  Read Our Full Clinic Story
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: VETERINARY SERVICES (ASYMMETRIC EDITORIAL GRID) */}
      <section className="bg-porcelain-warm py-20 sm:py-24 border-y border-midnight/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs sm:text-sm font-medium text-terracotta-dark">
                Comprehensive Clinical Disciplines
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] tracking-tight text-midnight">
                Veterinary Medicine Across Every{' '}
                <span className="font-serif italic font-normal">Life Stage.</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-midnight hover:text-terracotta-dark transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View All 9 Services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Asymmetric Bento / Editorial Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* 01. Marquee Feature Card with Photo (Span 6) */}
            {(() => {
              const s = SERVICES[0];
              return (
                <article
                  onClick={() => onNavigate(`/services/${s.slug}`)}
                  className="md:col-span-6 group rounded-2xl bg-porcelain border border-midnight/12 overflow-hidden flex flex-col justify-between cursor-pointer hover:border-midnight/35 transition-colors"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-aqua">
                    <ImageWithFallback
                      src={s.image}
                      alt={s.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex items-start justify-between gap-5">
                    <div className="space-y-2">
                      <p className="text-xs text-ink-muted tabular-nums">
                        {s.index} · {s.species} · {s.duration}
                      </p>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-midnight group-hover:text-terracotta-dark transition-colors">
                        {s.title}
                      </h3>
                      <p className="text-sm text-ink/80 leading-relaxed max-w-md">
                        {s.shortSummary}
                      </p>
                    </div>
                    <ServiceIllustration
                      type={s.illustrationKey}
                      className="w-11 h-11 text-midnight shrink-0"
                    />
                  </div>
                </article>
              );
            })()}

            {/* 02 & 03. Illustration-led Stacked / Side Cards (Span 3 each) */}
            {SERVICES.slice(1, 3).map((s) => (
              <article
                key={s.slug}
                onClick={() => onNavigate(`/services/${s.slug}`)}
                className={`md:col-span-3 group rounded-2xl p-6 border border-midnight/12 flex flex-col justify-between cursor-pointer hover:border-midnight/35 transition-colors ${
                  s.surfaceTone === 'pistachio' ? 'bg-pistachio/65' : 'bg-aqua'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-xs font-medium text-ink-muted tabular-nums">
                    {s.index} · {s.duration}
                  </span>
                  <ServiceIllustration
                    type={s.illustrationKey}
                    className="w-11 h-11 text-midnight"
                  />
                </div>
                <div className="mt-10 space-y-2.5">
                  <p className="text-xs text-ink-muted">{s.species}</p>
                  <h3 className="font-display font-bold text-xl text-midnight group-hover:text-terracotta-dark transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-ink/80 leading-relaxed">{s.shortSummary}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-midnight/12 flex items-center justify-between text-xs font-semibold text-midnight">
                  <span>Explore Service</span>
                  <ArrowUpRight
                    className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>
              </article>
            ))}

            {/* 04. Dark Midnight Teal Surgical Card (Span 5) */}
            {(() => {
              const s = SERVICES[3];
              return (
                <article
                  onClick={() => onNavigate(`/services/${s.slug}`)}
                  className="md:col-span-5 group rounded-2xl bg-midnight text-porcelain p-6 sm:p-7 border border-midnight flex flex-col justify-between cursor-pointer hover:bg-midnight-deep transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-xs text-pistachio tabular-nums">
                        {s.index} · {s.species}
                      </p>
                      <h3 className="font-display font-bold text-2xl text-porcelain">
                        {s.title}
                      </h3>
                    </div>
                    <ServiceIllustration
                      type={s.illustrationKey}
                      className="w-11 h-11 text-pistachio shrink-0"
                    />
                  </div>
                  <p className="mt-4 text-sm text-porcelain/80 leading-relaxed">
                    {s.shortSummary}
                  </p>
                  <div className="mt-6 rounded-xl overflow-hidden aspect-[16/9] border border-porcelain/15">
                    <ImageWithFallback
                      src={s.image}
                      alt={s.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                </article>
              );
            })()}

            {/* 05 & 06. Diagnostics & Dental (Span 7 combined as 2 asymmetric modules) */}
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SERVICES.slice(4, 6).map((s) => (
                <article
                  key={s.slug}
                  onClick={() => onNavigate(`/services/${s.slug}`)}
                  className="group rounded-2xl bg-porcelain p-6 border border-midnight/12 flex flex-col justify-between cursor-pointer hover:border-midnight/35 transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-ink-muted tabular-nums">
                        {s.index} · {s.duration}
                      </span>
                      <ServiceIllustration
                        type={s.illustrationKey}
                        className="w-10 h-10 text-midnight"
                      />
                    </div>
                    <h3 className="font-display font-bold text-xl text-midnight group-hover:text-terracotta-dark transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-sm text-ink/80 leading-relaxed">{s.shortSummary}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-midnight/10 flex items-center justify-between text-xs font-semibold text-midnight">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </article>
              ))}

              {/* 07, 08, 09 Compact Specialty Row inside remaining slot */}
              <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {SERVICES.slice(6, 9).map((s) => (
                  <article
                    key={s.slug}
                    onClick={() => onNavigate(`/services/${s.slug}`)}
                    className={`group rounded-2xl p-5 border border-midnight/12 flex flex-col justify-between cursor-pointer transition-colors ${
                      s.slug === 'emergency-care'
                        ? 'bg-terracotta/25 hover:bg-terracotta/35'
                        : 'bg-aqua/65 hover:bg-aqua'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium text-ink-muted tabular-nums">
                        {s.index}
                      </span>
                      <ServiceIllustration
                        type={s.illustrationKey}
                        className="w-8 h-8 text-midnight"
                      />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-midnight group-hover:text-terracotta-dark transition-colors">
                        {s.shortTitle}
                      </h3>
                      <p className="text-xs text-ink/80 mt-1.5 leading-relaxed line-clamp-3">
                        {s.shortSummary}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: MEET OUR VETERINARY EXPERTS */}
      <section className="bg-porcelain py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-3">
              <p className="text-xs sm:text-sm font-medium text-terracotta-dark">
                Veterinary Clinical Directory
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] tracking-tight text-midnight">
                Expert Minds.{' '}
                <span className="font-serif italic font-normal">Gentle Hands.</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/doctors')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-midnight hover:text-terracotta-dark transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Meet All Clinicians
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {DOCTORS.map((doc) => (
              <article
                key={doc.slug}
                className="group flex flex-col justify-between border-b border-midnight/15 pb-6"
              >
                <div>
                  <div
                    onClick={() => onNavigate(`/doctors/${doc.slug}`)}
                    className="rounded-2xl overflow-hidden aspect-[3/4] bg-aqua border border-midnight/10 cursor-pointer mb-5"
                  >
                    <ImageWithFallback
                      src={doc.portrait}
                      alt={doc.portraitAlt}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>

                  <p className="text-xs font-medium text-ink-muted">
                    {doc.credentials} · {doc.experienceSummary}
                  </p>
                  <h3 className="font-display font-bold text-xl text-midnight mt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/doctors/${doc.slug}`)}
                      className="text-left hover:text-terracotta-dark transition-colors cursor-pointer"
                    >
                      {doc.name}
                    </button>
                  </h3>
                  <p className="text-sm font-medium text-terracotta-dark mt-0.5">
                    {doc.role}
                  </p>
                  <p className="text-sm text-ink/80 mt-3 leading-relaxed line-clamp-3">
                    {doc.bio}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-midnight/10 flex items-center justify-between">
                  <span className="text-xs text-ink-muted">{doc.consultationDays}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/doctors/${doc.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-midnight hover:text-terracotta-dark transition-colors cursor-pointer"
                  >
                    Doctor Profile
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: THE CLINIC & MEDICAL FACILITIES */}
      <section className="bg-midnight text-porcelain py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs sm:text-sm font-medium text-pistachio">
                Hospital Architecture & Equipment
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] tracking-tight text-porcelain">
                Calm by Design.{' '}
                <span className="font-serif italic font-normal text-pistachio">
                  Hospital-Grade Inside.
                </span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/facilities')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-pistachio hover:text-porcelain transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tour All Facilities
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Large Primary Surgical & Diagnostic Photograph */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl overflow-hidden bg-midnight-deep border border-porcelain/15">
              <div className="aspect-[16/9] overflow-hidden">
                <ImageWithFallback
                  src={FACILITIES[1].image}
                  alt={FACILITIES[1].imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-pistachio">{FACILITIES[1].category}</p>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-porcelain mt-1">
                    {FACILITIES[1].title}
                  </h3>
                  <p className="text-sm text-porcelain/80 mt-2 max-w-xl leading-relaxed">
                    {FACILITIES[1].summary}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Layered Facility Modules */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-6">
              {[FACILITIES[0], FACILITIES[2]].map((fac) => (
                <div
                  key={fac.id}
                  className="rounded-2xl overflow-hidden bg-midnight-deep border border-porcelain/15 grid grid-cols-1 sm:grid-cols-12 items-stretch"
                >
                  <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto">
                    <ImageWithFallback
                      src={fac.image}
                      alt={fac.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 p-5 flex flex-col justify-center">
                    <p className="text-xs text-pistachio">{fac.category}</p>
                    <h3 className="font-display font-bold text-lg text-porcelain mt-1">
                      {fac.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-porcelain/75 mt-2 leading-relaxed">
                      {fac.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY PET PARENTS CHOOSE US */}
      <section className="bg-aqua/55 py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Interactive Anatomy / Care Philosophy Visual */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              <p className="text-xs sm:text-sm font-medium text-terracotta-dark">
                The Oakwood Standard
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.1] tracking-tight text-midnight">
                More Than Medicine.{' '}
                <span className="font-serif italic font-normal">A Better Kind of Care.</span>
              </h2>
              <p className="text-base text-ink/85 leading-relaxed">
                Canine and feline bodies—and how they respond to clinical spaces—are fundamentally
                different. We tailor room design, diagnostics, and consultation pacing to each
                species.
              </p>

              {/* Species Interactive Switcher */}
              <div className="bg-porcelain rounded-2xl p-6 border border-midnight/12">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-xs font-semibold text-midnight">
                    Species Care Focus
                  </span>
                  <div className="inline-flex p-1 rounded-lg bg-aqua/70 border border-midnight/10">
                    <button
                      type="button"
                      onClick={() => setActiveSpeciesArt('dog')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        activeSpeciesArt === 'dog'
                          ? 'bg-midnight text-porcelain'
                          : 'text-midnight hover:bg-porcelain/60'
                      }`}
                    >
                      Canine Care
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSpeciesArt('cat')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        activeSpeciesArt === 'cat'
                          ? 'bg-midnight text-porcelain'
                          : 'text-midnight hover:bg-porcelain/60'
                      }`}
                    >
                      Feline Care
                    </button>
                  </div>
                </div>

                <div className="py-2 text-midnight">
                  {activeSpeciesArt === 'dog' ? (
                    <DogSilhouetteLineArt className="w-full h-44" />
                  ) : (
                    <CatAnatomyLineArt className="w-full h-44" />
                  )}
                </div>

                <p className="text-xs sm:text-sm text-ink-muted mt-3 leading-relaxed">
                  {activeSpeciesArt === 'dog'
                    ? 'Orthopedic comfort mats, gentle heart-and-lung auscultation, and unhurried gait assessments without slick metal tables when floor exams feel calmer.'
                    : 'Elevated carrier perches, acoustic isolation from canine areas, feline facial pheromone diffusers, and subtle renal and dental screening.'}
                </p>
              </div>
            </div>

            {/* Right 6 Pillars Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="bg-porcelain rounded-2xl p-6 border border-midnight/12 space-y-3"
                >
                  <span className="font-display font-bold text-sm text-terracotta-dark tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="font-display font-bold text-lg text-midnight">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-ink/80 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: PET CARE JOURNEY (INTERACTIVE VISUAL TIMELINE) */}
      <section className="bg-porcelain py-20 sm:py-24 border-b border-midnight/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs sm:text-sm font-medium text-terracotta-dark">
              Your Visit Experience
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] tracking-tight text-midnight">
              The Oakwood Pet Care Journey
            </h2>
          </div>

          {/* Connected Step Track */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-midnight/15"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-6 h-0.5 bg-terracotta transition-all duration-300"
              style={{
                width: `${(activeJourneyStep / (CARE_JOURNEY.length - 1)) * 92}%`,
              }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {CARE_JOURNEY.map((step, idx) => {
                const isSelected = idx === activeJourneyStep;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    onClick={() => setActiveJourneyStep(idx)}
                    className={`relative text-left p-5 rounded-2xl border transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-midnight text-porcelain border-midnight shadow-lg'
                        : 'bg-porcelain-warm/70 text-ink border-midnight/12 hover:border-midnight/35'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`font-display font-bold text-sm tabular-nums ${
                          isSelected ? 'text-terracotta' : 'text-terracotta-dark'
                        }`}
                      >
                        {step.stepNumber}
                      </span>
                      <span
                        className={`text-xs ${
                          isSelected ? 'text-pistachio' : 'text-ink-muted'
                        }`}
                      >
                        {step.durationHint}
                      </span>
                    </div>
                    <h3
                      className={`font-display font-bold text-base ${
                        isSelected ? 'text-porcelain' : 'text-midnight'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`text-xs mt-1 ${
                        isSelected ? 'text-porcelain/75' : 'text-ink-muted'
                      }`}
                    >
                      {step.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Step Spotlight */}
          <div className="mt-8 bg-pistachio/45 rounded-2xl p-6 sm:p-8 border border-midnight/12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-midnight tabular-nums">
                Step {currentStep.stepNumber} — {currentStep.subtitle}
              </p>
              <h3 className="font-display font-bold text-2xl text-midnight">
                {currentStep.title}
              </h3>
              <p className="text-base text-ink/85 leading-relaxed">
                {currentStep.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleAnchorScroll('book-appointment')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-midnight text-porcelain text-sm font-semibold hover:bg-terracotta hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Step 01
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 8: PET PARENT STORIES */}
      <section className="bg-porcelain-warm py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-medium text-terracotta-dark">
                Community Stories
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] tracking-tight text-midnight">
                Happy Pets.{' '}
                <span className="font-serif italic font-normal">Happier Pet Parents.</span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous pet parent story"
                onClick={() =>
                  setActiveStoryIndex((prev) =>
                    prev === 0 ? PET_PARENT_STORIES.length - 1 : prev - 1
                  )
                }
                className="w-11 h-11 rounded-lg border border-midnight/20 bg-porcelain text-midnight flex items-center justify-center hover:bg-midnight hover:text-porcelain transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next pet parent story"
                onClick={() =>
                  setActiveStoryIndex((prev) => (prev + 1) % PET_PARENT_STORIES.length)
                }
                className="w-11 h-11 rounded-lg border border-midnight/20 bg-porcelain text-midnight flex items-center justify-center hover:bg-midnight hover:text-porcelain transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-porcelain rounded-2xl p-6 sm:p-8 lg:p-10 border border-midnight/12">
            <div className="lg:col-span-5 rounded-xl overflow-hidden aspect-[4/3] bg-aqua">
              <ImageWithFallback
                src={currentStory.image}
                alt={currentStory.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-medium text-ink-muted">
                {currentStory.visitContext} · {currentStory.neighborhood}
              </p>

              <blockquote className="font-serif italic text-xl sm:text-2xl lg:text-[1.7rem] leading-snug text-midnight">
                “{currentStory.story}”
              </blockquote>

              <div className="pt-4 border-t border-midnight/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-base text-midnight">
                    {currentStory.parentName}
                  </p>
                  <p className="text-sm text-ink-muted">
                    Pet parent to {currentStory.petName} ({currentStory.petBreed})
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {PET_PARENT_STORIES.map((story, idx) => (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => setActiveStoryIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        idx === activeStoryIndex
                          ? 'bg-midnight text-porcelain'
                          : 'bg-aqua/60 text-midnight hover:bg-aqua'
                      }`}
                    >
                      {story.petName}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: PET HEALTH JOURNAL */}
      <section className="bg-porcelain py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-3">
              <p className="text-xs sm:text-sm font-medium text-terracotta-dark">
                Veterinary Knowledge Centre
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] tracking-tight text-midnight">
                The Pet Health Journal
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/journal')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-midnight hover:text-terracotta-dark transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Browse All Articles
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Featured Lead Article */}
            {(() => {
              const lead = JOURNAL_ARTICLES[0];
              return (
                <article
                  onClick={() => onNavigate(`/journal/${lead.slug}`)}
                  className="lg:col-span-6 group cursor-pointer flex flex-col justify-between bg-porcelain-warm/60 rounded-2xl border border-midnight/12 overflow-hidden hover:border-midnight/35 transition-colors"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-aqua">
                    <ImageWithFallback
                      src={lead.image}
                      alt={lead.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 sm:p-8 space-y-4">
                    <p className="text-xs text-ink-muted">
                      {lead.category} · {lead.publishedDate} · {lead.readingTime}
                    </p>
                    <h3 className="font-display font-bold text-2xl sm:text-[1.7rem] leading-snug text-midnight group-hover:text-terracotta-dark transition-colors">
                      {lead.title}
                    </h3>
                    <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
                      {lead.excerpt}
                    </p>
                    <div className="pt-4 border-t border-midnight/10 flex items-center justify-between text-xs">
                      <span className="font-medium text-midnight">
                        By {lead.authorName}
                      </span>
                      <span className="font-semibold text-midnight inline-flex items-center gap-1">
                        Explore Article
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })()}

            {/* Three Secondary Magazine Articles */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              {JOURNAL_ARTICLES.slice(1, 4).map((article) => (
                <article
                  key={article.slug}
                  onClick={() => onNavigate(`/journal/${article.slug}`)}
                  className="group cursor-pointer grid grid-cols-1 sm:grid-cols-12 gap-5 p-4 rounded-2xl border border-midnight/12 bg-porcelain hover:border-midnight/35 transition-colors items-center"
                >
                  <div className="sm:col-span-4 rounded-xl overflow-hidden aspect-[4/3] bg-aqua">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="sm:col-span-8 space-y-2">
                    <p className="text-xs text-ink-muted">
                      {article.category} · {article.readingTime}
                    </p>
                    <h3 className="font-display font-bold text-lg leading-snug text-midnight group-hover:text-terracotta-dark transition-colors">
                      {article.title}
                    </h3>
                    <div className="flex items-center justify-between pt-1 text-xs">
                      <span className="text-ink-muted">{article.authorName}</span>
                      <span className="font-semibold text-midnight inline-flex items-center gap-1">
                        Read
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: APPOINTMENT BOOKING */}
      <AppointmentSection />

      {/* SECTION 11: LOCATION & CONTACT */}
      <section className="bg-porcelain py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs sm:text-sm font-medium text-terracotta-dark">
              Visit Oakwood Veterinary Hospital
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] tracking-tight text-midnight">
              Easy Access in North Seattle.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Interactive Google Map */}
            <div className="lg:col-span-7">
              <ClinicMap />
            </div>

            {/* Clinic Exterior Photo + Essential Contact Info */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-midnight/12 bg-aqua/40 overflow-hidden">
              <div className="aspect-[16/9] overflow-hidden">
                <ImageWithFallback
                  src={IMAGES.parentStory}
                  alt="Welcoming timber entrance of Oakwood Veterinary Clinic"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-7 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-terracotta-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-display font-semibold text-base text-midnight">
                        {CLINIC_INFO.legalName}
                      </p>
                      <p className="text-sm text-ink/85">{CLINIC_INFO.fullAddress}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-terracotta-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-sm text-ink/85 space-y-0.5 tabular-nums">
                      {CLINIC_INFO.hours.map((h) => (
                        <p key={h.days}>
                          <span className="font-medium text-midnight">{h.days}:</span> {h.time}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-terracotta-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs sm:text-sm text-ink/80 leading-relaxed">
                      {CLINIC_INFO.emergencyNote}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-midnight/12 flex flex-wrap gap-3">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-midnight text-porcelain text-xs sm:text-sm font-semibold hover:bg-midnight-deep transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-pistachio" aria-hidden="true" />
                    <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={CLINIC_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-pistachio text-midnight text-xs sm:text-sm font-semibold hover:bg-terracotta transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-midnight/20 text-midnight text-xs sm:text-sm font-medium hover:bg-porcelain transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
