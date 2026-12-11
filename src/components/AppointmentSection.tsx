import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, CheckCircle2, Calendar, AlertCircle } from 'lucide-react';
import { CLINIC_INFO, SERVICES } from '../data/clinicData';

interface AppointmentSectionProps {
  preselectedService?: string;
  compactTopPadding?: boolean;
}

interface BookingFormState {
  parentName: string;
  phone: string;
  email: string;
  petName: string;
  petType: string;
  preferredDate: string;
  preferredTime: string;
  service: string;
  message: string;
}

const INITIAL_FORM: BookingFormState = {
  parentName: '',
  phone: '',
  email: '',
  petName: '',
  petType: 'Dog',
  preferredDate: '',
  preferredTime: 'Morning (8:30 AM – 11:30 AM)',
  service: SERVICES[0].title,
  message: '',
};

export function AppointmentSection({
  preselectedService,
  compactTopPadding = false,
}: AppointmentSectionProps) {
  const [form, setForm] = useState<BookingFormState>({
    ...INITIAL_FORM,
    service: preselectedService || SERVICES[0].title,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const todayIso = new Date().toISOString().split('T')[0];

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};
    if (!form.parentName.trim()) nextErrors.parentName = 'Please enter your name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.petName.trim()) nextErrors.petName = 'Please share your pet’s name.';
    if (!form.preferredDate) nextErrors.preferredDate = 'Please select a preferred date.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const reference = `OW-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(reference);
  };

  const handleReset = () => {
    setForm({
      ...INITIAL_FORM,
      service: preselectedService || SERVICES[0].title,
    });
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <section
      id="book-appointment"
      className={`bg-pistachio text-ink ${compactTopPadding ? 'py-14 sm:py-20' : 'py-20 sm:py-24'}`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Narrative & Direct Contact Column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs sm:text-sm font-medium text-midnight tracking-wide">
              Appointments & Same-Day Triage
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-midnight">
              Let’s Make Their Next Visit a{' '}
              <span className="font-serif italic font-normal">Happy One.</span>
            </h2>
            <p className="text-base text-ink/85 leading-relaxed max-w-md">
              Request your preferred appointment window below. Our care coordinators confirm room
              availability and share preparation tips within 20 minutes during hospital hours.
            </p>

            {/* Direct Conversion Options */}
            <div className="pt-2 space-y-3">
              <p className="text-xs font-semibold text-midnight uppercase tracking-wider">
                Prefer Immediate Assistance?
              </p>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-between gap-4 px-5 py-3.5 rounded-xl bg-porcelain text-midnight border border-midnight/12 hover:border-midnight/35 transition-colors"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold">
                    <Phone className="w-4 h-4 text-terracotta-dark" aria-hidden="true" />
                    Call Hospital Reception
                  </span>
                  <span className="text-sm font-medium tabular-nums">
                    {CLINIC_INFO.phoneDisplay}
                  </span>
                </a>

                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-4 px-5 py-3.5 rounded-xl bg-midnight text-porcelain hover:bg-midnight-deep transition-colors"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold">
                    <MessageCircle className="w-4 h-4 text-pistachio" aria-hidden="true" />
                    Message via WhatsApp
                  </span>
                  <span className="text-xs text-pistachio">Fast Reply</span>
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-midnight/15 text-sm text-ink/80 space-y-1.5">
              <p className="font-semibold text-midnight">Calm Arrival Promise</p>
              <p>
                Let us know in the notes if your dog prefers quiet side-entrance entry or if your
                cat feels more comfortable staying inside their carrier until inside the feline suite.
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-porcelain rounded-2xl p-6 sm:p-8 lg:p-10 border border-midnight/12">
            {submittedRef ? (
              <div className="py-6 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-aqua flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-midnight" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-ink-muted tabular-nums">
                      Request Reference · {submittedRef}
                    </p>
                    <h3 className="font-display font-bold text-2xl text-midnight mt-1">
                      Appointment Request Received for {form.petName}
                    </h3>
                    <p className="text-sm text-ink-muted mt-1">
                      We have sent a confirmation summary to {form.email} and will confirm your exact
                      clinician room shortly.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-aqua/45 border border-midnight/10 text-sm">
                  <div>
                    <dt className="text-ink-muted text-xs">Pet Parent</dt>
                    <dd className="font-semibold text-midnight">{form.parentName}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted text-xs">Patient</dt>
                    <dd className="font-semibold text-midnight">
                      {form.petName} ({form.petType})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted text-xs">Requested Service</dt>
                    <dd className="font-semibold text-midnight">{form.service}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted text-xs">Preferred Window</dt>
                    <dd className="font-semibold text-midnight tabular-nums">
                      {form.preferredDate} · {form.preferredTime}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-lg bg-terracotta text-ink text-sm font-semibold hover:bg-midnight hover:text-porcelain transition-colors cursor-pointer"
                  >
                    Book Another Visit
                  </button>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="px-5 py-2.5 rounded-lg border border-midnight/20 text-midnight text-sm font-medium hover:bg-aqua/40 transition-colors"
                  >
                    Need Urgent Help? Call {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="parentName"
                      className="block text-sm font-medium text-midnight mb-1.5"
                    >
                      Pet Parent Name <span className="text-terracotta-dark">*</span>
                    </label>
                    <input
                      id="parentName"
                      type="text"
                      value={form.parentName}
                      onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                      placeholder="e.g. Jordan Mercer"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-midnight/20 text-ink text-sm focus:border-midnight focus:outline-none"
                    />
                    {errors.parentName && (
                      <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.parentName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-midnight mb-1.5"
                    >
                      Phone Number <span className="text-terracotta-dark">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="(206) 555-0192"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-midnight/20 text-ink text-sm focus:border-midnight focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-midnight mb-1.5"
                    >
                      Email <span className="text-terracotta-dark">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-midnight/20 text-ink text-sm focus:border-midnight focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="petName"
                      className="block text-sm font-medium text-midnight mb-1.5"
                    >
                      Pet Name <span className="text-terracotta-dark">*</span>
                    </label>
                    <input
                      id="petName"
                      type="text"
                      value={form.petName}
                      onChange={(e) => setForm({ ...form, petName: e.target.value })}
                      placeholder="e.g. Milo"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-midnight/20 text-ink text-sm focus:border-midnight focus:outline-none"
                    />
                    {errors.petName && (
                      <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.petName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="petType"
                      className="block text-sm font-medium text-midnight mb-1.5"
                    >
                      Pet Type
                    </label>
                    <select
                      id="petType"
                      value={form.petType}
                      onChange={(e) => setForm({ ...form, petType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-midnight/20 text-ink text-sm focus:border-midnight focus:outline-none"
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Rabbit / Small Mammal">Rabbit / Small Mammal</option>
                      <option value="Other Companion Pet">Other Companion Pet</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block text-sm font-medium text-midnight mb-1.5"
                    >
                      Preferred Date <span className="text-terracotta-dark">*</span>
                    </label>
                    <input
                      id="preferredDate"
                      type="date"
                      min={todayIso}
                      value={form.preferredDate}
                      onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-midnight/20 text-ink text-sm focus:border-midnight focus:outline-none"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="preferredTime"
                      className="block text-sm font-medium text-midnight mb-1.5"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="preferredTime"
                      value={form.preferredTime}
                      onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-midnight/20 text-ink text-sm focus:border-midnight focus:outline-none"
                    >
                      <option>Morning (8:30 AM – 11:30 AM)</option>
                      <option>Midday (12:00 PM – 3:00 PM)</option>
                      <option>Afternoon (3:30 PM – 6:30 PM)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="requiredService"
                      className="block text-sm font-medium text-midnight mb-1.5"
                    >
                      Required Service
                    </label>
                    <select
                      id="requiredService"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-midnight/20 text-ink text-sm focus:border-midnight focus:outline-none"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.slug} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="additionalMessage"
                    className="block text-sm font-medium text-midnight mb-1.5"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="additionalMessage"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share symptoms, vaccine history, or comfort preferences for your pet..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-midnight/20 text-ink text-sm focus:border-midnight focus:outline-none resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-terracotta text-ink font-semibold text-sm hover:bg-midnight hover:text-porcelain transition-colors duration-150 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    Book Your Appointment
                  </button>
                  <p className="text-xs text-ink-muted">
                    No payment required to request a visit.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
