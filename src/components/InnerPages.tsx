import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Minus,
  Phone,
  Search,
} from 'lucide-react';
import {
  CENTRE_INFO,
  DEPARTMENTS,
  DIAGNOSTIC_SERVICES,
  DiagnosticService,
  GENERAL_FAQS,
  HEALTH_ARTICLES,
  HEALTH_PACKAGES,
  HealthArticle,
  IMAGES,
  PACKAGE_COMPARISON_ROWS,
  PATIENT_JOURNEY_STAGES,
  PREPARATION_TOPICS,
  TRUST_PILLARS,
  formatINR,
} from '../data/diagnosticsData';
import { AppointmentEnquiryForm } from './AppointmentEnquiryForm';
import {
  ContinuousEcgWaveform,
  DiagnosticImage,
  MicroscopicBloodGraphic,
  ServiceIcon,
} from './MedicalGraphics';

interface PageCommonProps {
  onNavigate: (path: string) => void;
  onBookService: (serviceName?: string) => void;
}

const Breadcrumbs: React.FC<{
  items: { label: string; path?: string }[];
  onNavigate: (path: string) => void;
  dark?: boolean;
}> = ({ items, onNavigate, dark = false }) => (
  <nav aria-label="Breadcrumb" className="mb-6">
    <ol className="flex flex-wrap items-center gap-1.5 text-xs">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            {idx > 0 && (
              <ChevronRight
                className={`w-3.5 h-3.5 ${dark ? 'text-[#F6EFD9]/40' : 'text-[#737789]'}`}
                aria-hidden="true"
              />
            )}
            {item.path && !isLast ? (
              <button
                type="button"
                onClick={() => onNavigate(item.path!)}
                className={`hover:underline cursor-pointer ${
                  dark ? 'text-[#F6EFD9]/75 hover:text-[#F1D302]' : 'text-[#737789] hover:text-[#2B2D42]'
                }`}
              >
                {item.label}
              </button>
            ) : (
              <span className={dark ? 'text-[#F1D302] font-medium' : 'text-[#2B2D42] font-medium'}>
                {item.label}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);

/* ============================================================================
   INDIVIDUAL DIAGNOSTIC SERVICE PAGE (Blood Labs, Ultrasound, X-Ray, ECG, TMT)
============================================================================ */
export const ServiceDetailPage: React.FC<
  PageCommonProps & { service: DiagnosticService }
> = ({ service, onNavigate, onBookService }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const relatedServices = DIAGNOSTIC_SERVICES.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );
  const isCardiac = service.slug === 'ecg' || service.slug === 'tmt';
  const isBlood = service.slug === 'blood-labs';

  return (
    <div>
      {/* Unique Service Hero */}
      <section className="relative bg-[#2B2D42] text-white overflow-hidden">
        {isBlood && (
          <MicroscopicBloodGraphic className="pointer-events-none absolute -right-24 -bottom-24 w-[420px] h-[420px] opacity-40" />
        )}
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10 py-14 lg:py-20 relative">
          <Breadcrumbs
            dark
            onNavigate={onNavigate}
            items={[
              { label: 'Home', path: '/' },
              { label: 'Services', path: '/services/blood-labs' },
              { label: service.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 bg-[#F1D302] text-[#171923] flex items-center justify-center">
                  <ServiceIcon slug={service.slug} className="w-5 h-5" />
                </span>
                <span className="font-mono text-xs text-[#F1D302]">
                  {service.index}. {service.categoryLabel}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] mb-5">
                {service.name}
              </h1>
              <p className="text-lg text-[#F6EFD9]/90 leading-relaxed mb-6">
                {service.headline}
              </p>
              <p className="text-sm text-[#F6EFD9]/75 leading-relaxed mb-8 max-w-xl">
                {service.overview}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onBookService(service.name)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F1D302] text-[#171923] font-display text-sm font-bold hover:bg-[#e5c800] transition-colors cursor-pointer min-h-[46px]"
                >
                  Enquire for {service.shortName}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="font-mono text-sm text-[#F6EFD9]/85 tabular-nums">
                  Indicative tariffs from {formatINR(service.startingInr)}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden aspect-[4/3] border border-[#F6EFD9]/15 bg-[#171923]">
                <DiagnosticImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
        {isCardiac && (
          <div className="border-t border-[#F6EFD9]/10 bg-[#171923] py-2">
            <ContinuousEcgWaveform />
          </div>
        )}
      </section>

      {/* What It Involves & When Recommended */}
      <section className="bg-[#F6EFD9] py-16 lg:py-24 border-b border-[#2B2D42]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 bg-white border border-[#2B2D42]/12 p-7 sm:p-9">
            <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-2">
              Procedure Overview
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B2D42] mb-6">
              What the {service.shortName} Test Involves
            </h2>
            <ol className="space-y-4">
              {service.whatItInvolves.map((step, idx) => (
                <li key={step} className="flex items-start gap-3.5 text-sm text-[#2B2D42] leading-relaxed">
                  <span className="font-mono text-xs font-bold bg-[#F1D302] text-[#171923] w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#2B2D42]/12 p-7 sm:p-9">
            <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-2">
              Clinical Context
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B2D42] mb-6">
              When {service.shortName} May Be Recommended
            </h2>
            <ul className="space-y-3.5 mb-6">
              {service.whenRecommended.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-[#2B2D42] leading-relaxed">
                  <Check className="w-4 h-4 text-[#EC0B43] shrink-0 mt-1" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#737789] border-t border-[#2B2D42]/10 pt-4">
              Diagnostic investigations are selected in alignment with clinical advice from a
              qualified physician.
            </p>
          </div>
        </div>
      </section>

      {/* Representative Indian Rupee (₹) Tariffs & Preparation Guide */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#2B2D42]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* INR Tariff Schedule */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-2">
              Transparent Centre Tariffs (INR ₹)
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B2D42] mb-6">
              Representative {service.name} Tariff Schedule
            </h2>

            <div className="border border-[#2B2D42]/15 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#2B2D42] text-white text-xs">
                    <th className="py-3.5 px-5 font-display font-bold">Investigation</th>
                    <th className="py-3.5 px-4 font-display font-bold">Method / Sample</th>
                    <th className="py-3.5 px-5 font-display font-bold text-right">Indicative INR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2B2D42]/10 text-sm">
                  {service.tariffs.map((t) => (
                    <tr key={t.name} className="hover:bg-[#F6EFD9]/50">
                      <td className="py-3.5 px-5 font-semibold text-[#2B2D42]">{t.name}</td>
                      <td className="py-3.5 px-4 text-[#737789] text-xs">{t.sampleOrMethod}</td>
                      <td className="py-3.5 px-5 text-right font-mono font-bold text-[#2B2D42] tabular-nums">
                        {formatINR(t.indicativeInr)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#737789] mt-3">
              Tariffs listed in Indian Rupees (₹) are indicative centre charges; final test
              selection and applicable pricing are confirmed prior to registration.
            </p>
          </div>

          {/* Preparation & Patient Guidance */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F6EFD9] p-7 border border-[#2B2D42]/12">
              <h3 className="font-display text-xl font-bold text-[#2B2D42] mb-4">
                Preparation Information
              </h3>
              <ul className="space-y-3 text-sm text-[#2B2D42]/85 leading-relaxed">
                {service.preparationNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#EC0B43] shrink-0 mt-1" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#2B2D42] text-white p-7">
              <p className="font-mono text-xs text-[#F1D302] mb-2">Patient Comfort Note</p>
              <p className="text-sm text-[#F6EFD9]/85 leading-relaxed mb-5">
                {service.patientGuidance}
              </p>
              <button
                type="button"
                onClick={() => onBookService(service.name)}
                className="w-full py-3 bg-[#F1D302] text-[#171923] font-display text-sm font-bold hover:bg-[#e5c800] transition-colors cursor-pointer"
              >
                Request {service.shortName} Appointment
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQs + Related Services */}
      <section className="bg-[#F6EFD9] py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B2D42] mb-6">
              {service.shortName} FAQs
            </h2>
            <div className="border-t border-[#2B2D42]/15 divide-y divide-[#2B2D42]/12">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left font-display text-base font-bold text-[#2B2D42] hover:text-[#EC0B43] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-[#EC0B43]' : 'text-[#737789]'
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-[#2B2D42]/80 leading-relaxed">{faq.answer}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-extrabold text-[#2B2D42] mb-6">
              Related Diagnostic Services
            </h2>
            <div className="space-y-3">
              {relatedServices.map((rel) => (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => onNavigate(rel.route)}
                  className="w-full bg-white border border-[#2B2D42]/12 p-5 text-left hover:border-[#2B2D42] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <span className="font-mono text-xs text-[#EC0B43] block">
                      {rel.index}. {rel.categoryLabel}
                    </span>
                    <span className="font-display text-lg font-bold text-[#2B2D42]">
                      {rel.name}
                    </span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#2B2D42] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   HEALTH PACKAGES PAGE (Filterable INR Showcase + Full Comparison Matrix)
============================================================================ */
export const HealthPackagesPage: React.FC<PageCommonProps> = ({
  onNavigate,
  onBookService,
}) => {
  const categories = ['All', 'Essential', 'Comprehensive', 'Cardiac', 'Women', 'Senior', 'Screening'] as const;
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [compareIds, setCompareIds] = useState<string[]>([
    'basic-checkup',
    'comprehensive-executive',
    'preventive-cardiac',
  ]);

  const filtered =
    selectedCat === 'All'
      ? HEALTH_PACKAGES
      : HEALTH_PACKAGES.filter((p) => p.category === selectedCat);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.length > 2
          ? prev.filter((item) => item !== id)
          : prev
        : prev.length < 4
        ? [...prev, id]
        : [...prev.slice(1), id]
    );
  };

  const comparedPackages = HEALTH_PACKAGES.filter((p) => compareIds.includes(p.id));

  return (
    <div>
      <section className="bg-[#2B2D42] text-white py-14 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <Breadcrumbs
            dark
            onNavigate={onNavigate}
            items={[{ label: 'Home', path: '/' }, { label: 'Health Packages' }]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#F1D302] mb-3">
                Preventive Diagnostics · Indian Rupees (₹)
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] mb-4">
                Preventive Health Packages Built Around Clarity.
              </h1>
              <p className="text-base text-[#F6EFD9]/80 max-w-2xl leading-relaxed">
                Select by life stage or compare up to four panels side by side. Every tariff is
                presented transparently in Indian Rupees (INR) and verified before testing.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <button
                type="button"
                onClick={() => onBookService('Health Packages')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F1D302] text-[#171923] font-display text-sm font-bold hover:bg-[#e5c800] transition-colors cursor-pointer"
              >
                Request Custom Package Advice
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Filter Tabs + Editorial Package List */}
      <section className="bg-[#F6EFD9] py-16 lg:py-24 border-b border-[#2B2D42]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="Package categories">
            {categories.map((cat) => {
              const active = selectedCat === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`px-4 py-2.5 text-xs font-display font-bold border transition-colors cursor-pointer whitespace-nowrap min-h-[42px] ${
                    active
                      ? 'bg-[#2B2D42] text-[#F1D302] border-[#2B2D42]'
                      : 'bg-white text-[#2B2D42] border-[#2B2D42]/15 hover:border-[#2B2D42]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filtered.map((pkg) => {
              const isCompared = compareIds.includes(pkg.id);
              return (
                <div
                  key={pkg.id}
                  className="bg-white border border-[#2B2D42]/15 p-7 sm:p-9 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-[#2B2D42]/10">
                      <div>
                        <span className="font-mono text-xs text-[#EC0B43] font-semibold">
                          {pkg.category} · {pkg.fastingNote}
                        </span>
                        <h2 className="font-display text-2xl font-extrabold text-[#2B2D42] mt-1">
                          {pkg.name}
                        </h2>
                      </div>
                      <div className="bg-[#FFF6C7] px-4 py-2 text-right shrink-0">
                        <span className="block font-mono text-[10px] text-[#737789]">Indicative</span>
                        <span className="font-display text-2xl font-extrabold text-[#2B2D42] tabular-nums">
                          {formatINR(pkg.indicativeInr)}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-[#737789] mb-5">{pkg.tagline}</p>

                    <ul className="space-y-2.5 text-sm text-[#2B2D42] mb-6">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#EC0B43] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-[#2B2D42]/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onBookService(`Health Packages — ${pkg.name}`)}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#2B2D42] text-white font-display text-xs font-bold hover:bg-[#171923] transition-colors cursor-pointer min-h-[42px]"
                    >
                      Enquire Now
                      <ArrowRight className="w-3.5 h-3.5 text-[#F1D302]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCompare(pkg.id)}
                      className={`px-4 py-2.5 text-xs font-mono font-semibold border transition-colors cursor-pointer min-h-[42px] ${
                        isCompared
                          ? 'bg-[#EC0B43] text-white border-[#EC0B43]'
                          : 'text-[#2B2D42] border-[#2B2D42]/20 hover:border-[#2B2D42]'
                      }`}
                    >
                      {isCompared ? 'In Comparison Table' : 'Add to Compare'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Comparison Matrix */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="mb-8">
            <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-2">
              Interactive Comparator (Select 2–4 Packages Above)
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#2B2D42]">
              Side-by-Side Test Matrix
            </h2>
          </div>

          <div className="border border-[#2B2D42]/15 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#2B2D42] text-white text-xs">
                  <th className="py-4 px-5 font-display font-bold">Diagnostic Component</th>
                  {comparedPackages.map((pkg) => (
                    <th key={pkg.id} className="py-4 px-4 text-center font-display font-bold">
                      <span className="block text-sm">{pkg.name}</span>
                      <span className="font-mono text-[#F1D302] tabular-nums">
                        {formatINR(pkg.indicativeInr)}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2B2D42]/10 text-sm">
                {PACKAGE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.key} className="hover:bg-[#F6EFD9]/50">
                    <td className="py-3.5 px-5 font-medium text-[#2B2D42]">{row.label}</td>
                    {comparedPackages.map((pkg) => (
                      <td key={pkg.id} className="py-3.5 px-4 text-center">
                        {pkg.comparison[row.key] ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 bg-[#FFF6C7]">
                            <Check className="w-4 h-4 text-[#EC0B43]" />
                          </span>
                        ) : (
                          <Minus className="w-4 h-4 text-[#737789]/40 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   DEPARTMENTS & DOCTOR CONSULTATION PAGES
============================================================================ */
export const DepartmentsPage: React.FC<
  PageCommonProps & { focusConsult?: boolean }
> = ({ onNavigate, onBookService, focusConsult = false }) => (
  <div>
    <section className="bg-[#2B2D42] text-white py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
        <Breadcrumbs
          dark
          onNavigate={onNavigate}
          items={[
            { label: 'Home', path: '/' },
            { label: focusConsult ? 'Doctor Consultation' : 'Departments' },
          ]}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#F1D302] mb-3">
              Clinical Departments &amp; Report Interpretation
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] mb-5">
              {focusConsult
                ? 'Doctor Consultations Grounded in Clear Diagnostic Data.'
                : 'Six Integrated Clinical Departments Under One Roof.'}
            </h1>
            <p className="text-base text-[#F6EFD9]/80 leading-relaxed max-w-2xl mb-6">
              Whether you need guidance on choosing appropriate diagnostic investigations or want
              an unhurried walkthrough of completed reports, our consultation desk connects you
              with the relevant clinical department. Specialist availability and consultation
              timings are confirmed directly upon enquiry.
            </p>
            <button
              type="button"
              onClick={() => onBookService('Departments & Doctor Consultation')}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F1D302] text-[#171923] font-display text-sm font-bold hover:bg-[#e5c800] transition-colors cursor-pointer"
            >
              Enquire for Consultation Schedule
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden aspect-[4/3] border border-[#F6EFD9]/15">
              <DiagnosticImage
                src={IMAGES.consultation}
                alt="Specialist physician reviewing diagnostic report visuals with patient"
                className="w-full h-full object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-[#F6EFD9] py-16 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10 space-y-8">
        {DEPARTMENTS.map((dept, i) => (
          <div
            key={dept.id}
            className="bg-white border border-[#2B2D42]/12 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
          >
            <div className="lg:col-span-4 aspect-[16/10] lg:aspect-auto bg-[#2B2D42]">
              <DiagnosticImage
                src={dept.image}
                alt={dept.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-8 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-4 mb-3">
                  <span className="font-mono text-xs text-[#EC0B43] font-semibold">
                    Department 0{i + 1}
                  </span>
                  <span className="font-mono text-sm font-bold text-[#2B2D42] tabular-nums">
                    Indicative Consultation: {formatINR(dept.indicativeConsultInr)}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-[#2B2D42] mb-2">
                  {dept.name}
                </h2>
                <p className="text-sm font-medium text-[#2B2D42]/80 mb-3">{dept.focus}</p>
                <p className="text-sm text-[#737789] leading-relaxed mb-5">{dept.description}</p>
              </div>
              <div className="pt-4 border-t border-[#2B2D42]/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#737789]">
                  Connected testing: {dept.linkedServices.join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onBookService(`Departments & Doctor Consultation — ${dept.name}`)
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2B2D42] text-white font-display text-xs font-bold hover:bg-[#171923] cursor-pointer"
                >
                  Request Consultation Enquiry
                  <ArrowRight className="w-3.5 h-3.5 text-[#F1D302]" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

/* ============================================================================
   PATIENT INFORMATION & TEST PREPARATION GUIDE PAGE
============================================================================ */
export const PatientGuidePage: React.FC<PageCommonProps> = ({
  onNavigate,
  onBookService,
}) => {
  const [selectedId, setSelectedId] = useState(PREPARATION_TOPICS[0].id);
  const current = PREPARATION_TOPICS.find((t) => t.id === selectedId) || PREPARATION_TOPICS[0];

  return (
    <div>
      <section className="bg-[#2B2D42] text-white py-14 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <Breadcrumbs
            dark
            onNavigate={onNavigate}
            items={[{ label: 'Home', path: '/' }, { label: 'Patient Guide & Preparation' }]}
          />
          <p className="font-mono text-xs text-[#F1D302] mb-3">Patient Information</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl leading-[1.08] mb-4">
            Know Before You Visit.
          </h1>
          <p className="text-base text-[#F6EFD9]/80 max-w-2xl leading-relaxed">
            Accurate pre-test preparation helps prevent avoidable rescheduling and supports reliable
            diagnostic findings. Never stop prescribed medicines without explicit advice from your
            treating physician.
          </p>
        </div>
      </section>

      <section className="bg-[#F6EFD9] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-2">
            {PREPARATION_TOPICS.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedId(topic.id)}
                className={`w-full text-left px-5 py-4 border transition-colors cursor-pointer ${
                  topic.id === selectedId
                    ? 'bg-[#2B2D42] text-white border-[#2B2D42]'
                    : 'bg-white text-[#2B2D42] border-[#2B2D42]/12 hover:border-[#2B2D42]'
                }`}
              >
                <span
                  className={`block font-mono text-[11px] ${
                    topic.id === selectedId ? 'text-[#F1D302]' : 'text-[#EC0B43]'
                  }`}
                >
                  {topic.category}
                </span>
                <span className="font-display text-base font-bold">{topic.title}</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-white border border-[#2B2D42]/12 p-7 sm:p-10">
            <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-2">
              {current.category} Guidance
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#2B2D42] mb-3">
              {current.title}
            </h2>
            <p className="text-base text-[#737789] mb-8">{current.shortDesc}</p>

            <ul className="space-y-4 mb-8">
              {current.checklist.map((item, idx) => (
                <li key={item} className="flex items-start gap-3.5 text-sm sm:text-base text-[#2B2D42] leading-relaxed">
                  <span className="font-mono text-xs font-bold bg-[#F1D302] text-[#171923] w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-[#FFF6C7] p-5 text-sm text-[#2B2D42] mb-8">
              <strong>Important Note: </strong>
              {current.importantNote}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onBookService()}
                className="px-6 py-3.5 bg-[#2B2D42] text-white font-display text-sm font-bold hover:bg-[#171923] cursor-pointer"
              >
                Ask Care Desk &amp; Book Enquiry
              </button>
              <a
                href={CENTRE_INFO.phoneHref}
                className="text-sm font-mono font-semibold text-[#EC0B43] hover:underline"
              >
                Call {CENTRE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   HEALTH ARTICLES / BLOG PAGE (Search + Category Filter + Reader View)
============================================================================ */
export const ArticlesPage: React.FC<PageCommonProps> = ({ onNavigate, onBookService }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<HealthArticle | null>(null);

  const filtered = useMemo(() => {
    return HEALTH_ARTICLES.filter((art) => {
      const matchCat = category === 'All' || art.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, category]);

  if (activeArticle) {
    return (
      <article className="bg-[#F6EFD9] py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-6">
          <button
            type="button"
            onClick={() => setActiveArticle(null)}
            className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#2B2D42] hover:text-[#EC0B43] mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Health Articles
          </button>

          <p className="text-xs font-mono text-[#EC0B43] mb-3">
            {activeArticle.category} · {activeArticle.publishedDate} · {activeArticle.readTime}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#2B2D42] leading-tight mb-6">
            {activeArticle.title}
          </h1>

          <div className="overflow-hidden aspect-[16/9] mb-8 border border-[#2B2D42]/12">
            <DiagnosticImage
              src={activeArticle.image}
              alt={activeArticle.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-white border border-[#2B2D42]/12 p-7 sm:p-10 space-y-6">
            {activeArticle.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="font-display text-xl font-bold text-[#2B2D42] mb-2">
                  {sec.heading}
                </h2>
                <p className="text-base text-[#2B2D42]/85 leading-relaxed">{sec.body}</p>
              </div>
            ))}
            <div className="pt-6 border-t border-[#2B2D42]/12 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#737789]">
                Educational overview only. Consult a qualified doctor for personal medical advice.
              </p>
              <button
                type="button"
                onClick={() => onBookService()}
                className="px-5 py-3 bg-[#F1D302] text-[#171923] font-display text-xs font-bold cursor-pointer"
              >
                Book Diagnostic Enquiry
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div>
      <section className="bg-[#2B2D42] text-white py-14 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <Breadcrumbs
            dark
            onNavigate={onNavigate}
            items={[{ label: 'Home', path: '/' }, { label: 'Health Articles' }]}
          />
          <p className="font-mono text-xs text-[#F1D302] mb-3">Diagnostic Literacy</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Health Articles &amp; Patient Guides
          </h1>
          <p className="text-base text-[#F6EFD9]/80 max-w-2xl">
            Plain-language explanations of laboratory panels, imaging modalities, cardiac stress
            testing, and thoughtful preventive check-ups.
          </p>
        </div>
      </section>

      <section className="bg-[#F6EFD9] py-16">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {['All', 'Blood Labs', 'Imaging', 'Cardiac Care', 'Preventive Health'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 text-xs font-display font-bold border transition-colors cursor-pointer min-h-[40px] ${
                    category === cat
                      ? 'bg-[#2B2D42] text-[#F1D302] border-[#2B2D42]'
                      : 'bg-white text-[#2B2D42] border-[#2B2D42]/15 hover:border-[#2B2D42]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-[#737789] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search health articles"
                placeholder="Search topics..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#2B2D42]/20 text-sm"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white border border-[#2B2D42]/12 p-10 text-center">
              <p className="text-base font-display font-bold text-[#2B2D42] mb-2">
                No matching articles found
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="text-sm text-[#EC0B43] font-semibold underline cursor-pointer"
              >
                Reset search &amp; filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filtered.map((art) => (
                <div
                  key={art.slug}
                  className="bg-white border border-[#2B2D42]/12 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/9] overflow-hidden bg-[#2B2D42]">
                      <DiagnosticImage
                        src={art.image}
                        alt={art.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-7">
                      <p className="text-xs font-mono text-[#737789] mb-2">
                        <span className="text-[#EC0B43] font-semibold">{art.category}</span>
                        {' · '}
                        {art.publishedDate}
                        {' · '}
                        {art.readTime}
                      </p>
                      <h2 className="font-display text-xl font-extrabold text-[#2B2D42] mb-3 leading-snug">
                        {art.title}
                      </h2>
                      <p className="text-sm text-[#737789] leading-relaxed">{art.excerpt}</p>
                    </div>
                  </div>
                  <div className="px-7 pb-7">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(art)}
                      className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#2B2D42] hover:text-[#EC0B43] cursor-pointer"
                    >
                      Read Article
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   ABOUT US PAGE
============================================================================ */
export const AboutPage: React.FC<PageCommonProps> = ({ onNavigate, onBookService }) => (
  <div>
    <section className="bg-[#2B2D42] text-white py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
        <Breadcrumbs
          dark
          onNavigate={onNavigate}
          items={[{ label: 'Home', path: '/' }, { label: 'About Us' }]}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#F1D302] mb-3">About Sutra Diagnostics</p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] mb-5">
              Precision That Helps You Understand Your Health.
            </h1>
            <p className="text-base text-[#F6EFD9]/85 leading-relaxed mb-6">
              Sutra Diagnostics was conceived to replace fragmented, rushed diagnostic errands with
              a single, calm, architecturally considered clinical centre in Bengaluru. By uniting
              Blood Labs, Ultrasound, Digital X-Ray, ECG, TMT, Preventive Packages, and Specialist
              Consultations, we help patients and physicians arrive at clearer health decisions.
            </p>
            <button
              type="button"
              onClick={() => onBookService()}
              className="px-6 py-3.5 bg-[#F1D302] text-[#171923] font-display text-sm font-bold cursor-pointer"
            >
              Book an Appointment Enquiry
            </button>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden aspect-[16/10] border border-[#F6EFD9]/15">
              <DiagnosticImage
                src={IMAGES.reception}
                alt="Sutra Diagnostics Indiranagar reception and calm waiting area"
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-[#F6EFD9] py-16 lg:py-24 border-b border-[#2B2D42]/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
        <h2 className="font-display text-3xl font-extrabold text-[#2B2D42] mb-10">
          Our Core Commitments
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TRUST_PILLARS.map((p) => (
            <div key={p.index} className="bg-white border border-[#2B2D42]/12 p-7">
              <span className="inline-block px-2 py-0.5 bg-[#F1D302] text-[#171923] font-mono text-xs font-bold mb-4">
                {p.index}
              </span>
              <h3 className="font-display text-lg font-bold text-[#2B2D42] mb-2">{p.title}</h3>
              <p className="text-sm text-[#737789] leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
        <h2 className="font-display text-3xl font-extrabold text-[#2B2D42] mb-10">
          How Every Visit Flows
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PATIENT_JOURNEY_STAGES.map((st) => (
            <div key={st.step} className="border-t-2 border-[#2B2D42] pt-5">
              <span className="font-mono text-xs text-[#EC0B43] font-bold">{st.step}</span>
              <h3 className="font-display text-xl font-bold text-[#2B2D42] mt-1 mb-2">{st.title}</h3>
              <p className="text-sm text-[#737789] leading-relaxed">{st.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

/* ============================================================================
   APPOINTMENT ENQUIRY PAGE & CONTACT US PAGE & FAQS PAGE & LEGAL PAGES
============================================================================ */
export const AppointmentPage: React.FC<
  PageCommonProps & { preselectedService?: string }
> = ({ onNavigate, preselectedService }) => (
  <section className="bg-[#2B2D42] text-white py-14 lg:py-20 min-h-[75vh]">
    <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
      <Breadcrumbs
        dark
        onNavigate={onNavigate}
        items={[{ label: 'Home', path: '/' }, { label: 'Appointment Enquiry' }]}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-[#F1D302] mb-3">Appointment Care Desk</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.08] mb-5">
            Enquire About an Appointment.
          </h1>
          <p className="text-base text-[#F6EFD9]/80 leading-relaxed mb-8">
            Submit your preferred service, date, and time window. Our care desk will call or
            message you to confirm exact slot availability, test preparation steps, and Indian
            Rupee (₹) tariffs.
          </p>
          <div className="space-y-4 text-sm text-[#F6EFD9]/85 border-t border-[#F6EFD9]/15 pt-6">
            <p className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#F1D302]" />
              <a href={CENTRE_INFO.phoneHref} className="font-mono hover:text-[#F1D302]">
                {CENTRE_INFO.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-[#F1D302]" />
              <span>{CENTRE_INFO.hoursWeekday}</span>
            </p>
            <p className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#F1D302] shrink-0 mt-0.5" />
              <span>
                {CENTRE_INFO.addressLine1}, {CENTRE_INFO.addressLine2}
              </span>
            </p>
          </div>
        </div>
        <div className="lg:col-span-7 bg-[#171923] border border-[#F6EFD9]/15 p-6 sm:p-10">
          <AppointmentEnquiryForm preselectedService={preselectedService} variant="dark" />
        </div>
      </div>
    </div>
  </section>
);

export const ContactPage: React.FC<PageCommonProps> = ({ onNavigate }) => (
  <div>
    <section className="bg-[#2B2D42] text-white py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
        <Breadcrumbs
          dark
          onNavigate={onNavigate}
          items={[{ label: 'Home', path: '/' }, { label: 'Contact Us' }]}
        />
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold mb-4">
          Contact &amp; Directions
        </h1>
        <p className="text-base text-[#F6EFD9]/80 max-w-2xl">
          Reach our Indiranagar, Bengaluru diagnostic centre for test enquiries, preparation
          clarifications, and appointment scheduling.
        </p>
      </div>
    </section>

    <section className="bg-[#F6EFD9] py-16 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#2B2D42]/12 p-7 space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#EC0B43] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display font-bold text-[#2B2D42]">Address</h2>
                <p className="text-[#737789] mt-0.5">
                  {CENTRE_INFO.addressLine1}
                  <br />
                  {CENTRE_INFO.addressLine2}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#EC0B43] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display font-bold text-[#2B2D42]">Phone</h2>
                <a href={CENTRE_INFO.phoneHref} className="font-mono text-[#2B2D42] hover:text-[#EC0B43]">
                  {CENTRE_INFO.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#EC0B43] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display font-bold text-[#2B2D42]">Email</h2>
                <a href={`mailto:${CENTRE_INFO.email}`} className="text-[#2B2D42] hover:text-[#EC0B43]">
                  {CENTRE_INFO.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#EC0B43] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display font-bold text-[#2B2D42]">Operating Hours</h2>
                <p className="text-[#737789]">
                  {CENTRE_INFO.hoursWeekday}
                  <br />
                  {CENTRE_INFO.hoursSunday}
                </p>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={CENTRE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2B2D42] text-white font-display text-xs font-bold"
              >
                Google Maps Directions
                <ExternalLink className="w-3.5 h-3.5 text-[#F1D302]" />
              </a>
              <a
                href={CENTRE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F1D302] text-[#171923] font-display text-xs font-bold"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          <div className="overflow-hidden aspect-[16/10] border border-[#2B2D42]/12">
            <DiagnosticImage
              src={IMAGES.reception}
              alt="Sutra Diagnostics Indiranagar reception interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#2B2D42]/12 p-7 sm:p-10">
          <h2 className="font-display text-2xl font-extrabold text-[#2B2D42] mb-2">
            Send an Enquiry to Our Care Desk
          </h2>
          <p className="text-sm text-[#737789] mb-6">
            Have a question about test combinations, INR tariffs, or fasting instructions? Write to
            us below.
          </p>
          <AppointmentEnquiryForm variant="light" />
        </div>
      </div>
    </section>
  </div>
);

export const FaqsPage: React.FC<PageCommonProps> = ({ onNavigate, onBookService }) => {
  const allFaqs = [
    ...GENERAL_FAQS.map((f) => ({ ...f, group: 'General & Appointments' })),
    ...DIAGNOSTIC_SERVICES.flatMap((s) => s.faqs.map((f) => ({ ...f, group: s.shortName }))),
  ];
  const [openKey, setOpenKey] = useState<string | null>(allFaqs[0].question);

  return (
    <section className="bg-[#F6EFD9] py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-6">
        <Breadcrumbs
          onNavigate={onNavigate}
          items={[{ label: 'Home', path: '/' }, { label: 'FAQs' }]}
        />
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#2B2D42] mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-base text-[#737789] mb-10">
          Clear answers across appointments, INR pricing, blood testing, imaging, cardiac studies,
          and reports.
        </p>

        <div className="bg-white border border-[#2B2D42]/12 divide-y divide-[#2B2D42]/10">
          {allFaqs.map((item) => {
            const isOpen = openKey === item.question;
            return (
              <div key={item.question} className="p-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenKey(isOpen ? null : item.question)}
                  className="w-full flex items-start justify-between gap-4 text-left cursor-pointer"
                >
                  <div>
                    <span className="font-mono text-[11px] text-[#EC0B43] font-semibold block mb-1">
                      {item.group}
                    </span>
                    <span className="font-display text-base sm:text-lg font-bold text-[#2B2D42]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 mt-1 transition-transform ${
                      isOpen ? 'rotate-180 text-[#EC0B43]' : 'text-[#737789]'
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-[#2B2D42]/80 leading-relaxed">{item.answer}</p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 bg-[#2B2D42] text-white p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold">Still have a specific question?</h2>
            <p className="text-sm text-[#F6EFD9]/75">
              Speak directly with our care desk for test-specific guidance.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBookService()}
            className="px-6 py-3 bg-[#F1D302] text-[#171923] font-display text-sm font-bold cursor-pointer shrink-0"
          >
            Contact Care Desk
          </button>
        </div>
      </div>
    </section>
  );
};

export const LegalPage: React.FC<
  PageCommonProps & { type: 'privacy' | 'terms' | 'disclaimer' }
> = ({ onNavigate, type }) => {
  const content = {
    privacy: {
      title: 'Privacy Policy',
      paragraphs: [
        'Sutra Diagnostics respects the confidentiality of your personal and health enquiry information. Details submitted through our appointment enquiry forms (including name, mobile number, email, and requested service) are used strictly to coordinate appointments, provide test preparation instructions, and respond to your enquiry.',
        'We do not sell, rent, or trade patient contact information to third-party marketers. Diagnostic reports and clinical records are shared solely with the registered patient or authorised representatives following centre verification protocols.',
      ],
    },
    terms: {
      title: 'Terms & Conditions',
      paragraphs: [
        'Submitting an online enquiry through this website initiates an appointment request and does not constitute a confirmed booking until verified by our patient care desk.',
        'Tariffs listed across this website are indicative prices in Indian Rupees (INR / ₹) and may vary if additional clinician-ordered investigations or specialised views are required. Applicable charges are confirmed prior to registration.',
        'Certain examinations—including obstetric ultrasound scans, digital X-Rays, and Treadmill Stress Tests (TMT)—require a valid referral from a qualified medical practitioner and compliance with applicable Indian healthcare regulations.',
      ],
    },
    disclaimer: {
      title: 'Medical Disclaimer',
      paragraphs: [
        'All service descriptions, preparation summaries, illustrations, decorative waveform visuals, and health articles published on this website are provided strictly for general patient awareness and informational purposes.',
        'Nothing on this website constitutes a medical diagnosis, prescription, or substitute for professional evaluation by a qualified physician. Never discontinue or alter prescribed medications without explicit guidance from your treating doctor.',
        'If you are experiencing an acute medical emergency—such as severe chest pain, sudden breathlessness, loss of consciousness, or major trauma—please go immediately to the nearest hospital emergency department.',
      ],
    },
  }[type];

  return (
    <section className="bg-[#F6EFD9] py-14 lg:py-20 min-h-[65vh]">
      <div className="max-w-3xl mx-auto px-5 sm:px-6">
        <Breadcrumbs
          onNavigate={onNavigate}
          items={[{ label: 'Home', path: '/' }, { label: content.title }]}
        />
        <h1 className="font-display text-4xl font-extrabold text-[#2B2D42] mb-6">
          {content.title}
        </h1>
        <div className="bg-white border border-[#2B2D42]/12 p-7 sm:p-10 space-y-5 text-base text-[#2B2D42]/85 leading-relaxed">
          {content.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

export const NotFoundPage: React.FC<PageCommonProps> = ({ onNavigate }) => (
  <section className="bg-[#2B2D42] text-white py-24 min-h-[65vh] flex items-center">
    <div className="max-w-2xl mx-auto px-5 text-center">
      <p className="font-mono text-sm text-[#F1D302] mb-3">Error 404</p>
      <h1 className="font-display text-4xl sm:text-5xl font-extrabold mb-4">
        Page Not Found
      </h1>
      <p className="text-base text-[#F6EFD9]/80 mb-8">
        The diagnostic page you requested could not be found. Return to our homepage to explore
        Blood Labs, Imaging, Cardiac Diagnostics, and Health Packages.
      </p>
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="px-7 py-3.5 bg-[#F1D302] text-[#171923] font-display text-sm font-bold cursor-pointer"
      >
        Return to Home
      </button>
    </div>
  </section>
);
