import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Droplets,
  ExternalLink,
  HeartPulse,
  Layers,
  Mail,
  MapPin,
  Maximize2,
  Minus,
  Phone,
  ScanLine,
  ShieldPlus,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  CENTRE_INFO,
  DEPARTMENTS,
  DIAGNOSTIC_SERVICES,
  FACILITY_GALLERY,
  FacilityPhoto,
  GENERAL_FAQS,
  HEALTH_PACKAGES,
  IMAGES,
  PACKAGE_COMPARISON_ROWS,
  PATIENT_JOURNEY_STAGES,
  PREPARATION_TOPICS,
  TRUST_PILLARS,
  formatINR,
} from '../data/diagnosticsData';
import {
  ContinuousEcgWaveform,
  DiagnosticImage,
  MicroscopicBloodGraphic,
  ServiceRadialNavigator,
} from './MedicalGraphics';
import { AppointmentEnquiryForm } from './AppointmentEnquiryForm';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onBookService: (serviceName?: string) => void;
  preselectedService?: string;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onBookService,
  preselectedService,
}) => {
  // Section 07 Health Packages interactive showcase & comparator state
  const [selectedPackageId, setSelectedPackageId] = useState<string>(HEALTH_PACKAGES[1].id);
  const [showCompareTable, setShowCompareTable] = useState<boolean>(false);

  // Section 08 Interactive Department selector state
  const [activeDeptId, setActiveDeptId] = useState<string>(DEPARTMENTS[0].id);

  // Section 11 Facility Lightbox state
  const [lightboxPhoto, setLightboxPhoto] = useState<FacilityPhoto | null>(null);

  // Section 12 Prep topic & FAQ accordion state
  const [activePrepId, setActivePrepId] = useState<string>(PREPARATION_TOPICS[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Section 13 Patient Experience Feedback submission state
  const [feedbackOpen, setFeedbackOpen] = useState<boolean>(false);
  const [feedbackSent, setFeedbackSent] = useState<boolean>(false);
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackVisit, setFeedbackVisit] = useState('Blood Labs');
  const [feedbackNote, setFeedbackNote] = useState('');

  const activePackage =
    HEALTH_PACKAGES.find((p) => p.id === selectedPackageId) || HEALTH_PACKAGES[0];
  const activeDept =
    DEPARTMENTS.find((d) => d.id === activeDeptId) || DEPARTMENTS[0];
  const activePrep =
    PREPARATION_TOPICS.find((t) => t.id === activePrepId) || PREPARATION_TOPICS[0];

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackNote.trim()) return;
    setFeedbackSent(true);
  };

  return (
    <div className="overflow-x-clip">
      {/* =====================================================================
          SECTION 01 – Full-Width Immersive Hero: "See Beyond the Symptoms"
          Dark Midnight Slate asymmetrical composition + scanning beam + 5-item bottom strip
      ====================================================================== */}
      <section className="relative bg-[#2B2D42] text-white bg-swiss-grid-dark overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10 pt-12 pb-10 lg:pt-16 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="font-mono text-xs tracking-widest text-[#F1D302] mb-5">
                Advanced Diagnostic Services · Bengaluru
              </p>

              <h1 className="font-display text-[clamp(2.4rem,4.4vw,4.15rem)] font-extrabold leading-[1.06] tracking-tight text-white mb-6">
                Better Clarity.
                <br />
                <span className="text-[#F1D302]">Better Health</span> Decisions.
              </h1>

              <p className="text-base sm:text-lg text-[#F6EFD9]/85 leading-relaxed max-w-xl mb-8">
                Precision that helps you understand your health. Sutra Diagnostics brings together
                clinical blood laboratories, radiation-free ultrasound, digital X-Ray, cardiac ECG
                &amp; TMT, preventive health packages in Indian Rupees (₹), and attentive physician
                consultations under one calm roof.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('appointment-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    else onBookService();
                  }}
                  className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#F1D302] text-[#171923] font-display text-sm font-bold hover:bg-[#e5c800] transition-colors cursor-pointer whitespace-nowrap min-h-[48px]"
                >
                  Book an Appointment
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('discover-services');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-4 border border-[#F6EFD9]/35 text-white font-display text-sm font-semibold hover:border-[#F1D302] hover:text-[#F1D302] transition-colors cursor-pointer whitespace-nowrap min-h-[48px]"
                >
                  Explore Our Services
                </button>
              </div>

              {/* Clean unboxed trust metadata row (zero pills) */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#F6EFD9]/70 border-t border-[#F6EFD9]/15 pt-5">
                <span>All 7 Core Modalities On-Site</span>
                <span aria-hidden="true">·</span>
                <span>Transparent INR (₹) Tariffs</span>
                <span aria-hidden="true">·</span>
                <span>Early Morning Fasting Slots from 6:30 AM</span>
              </div>
            </div>

            {/* Right Visual Composition: Diagnostic Imaging Suite + Scanning Line + Swiss Reticules */}
            <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[420px] lg:min-h-[480px]">
              <div className="relative w-full h-full overflow-hidden border border-[#F6EFD9]/15 bg-[#171923]">
                <DiagnosticImage
                  src={IMAGES.hero}
                  alt="Modern diagnostic imaging workstation with calibrated monitors inside Sutra Diagnostics"
                  className="w-full h-full object-cover"
                  priority
                />
                {/* Measured scrim for graphic contrast */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#171923]/65 via-transparent to-[#2B2D42]/30 pointer-events-none" />

                {/* Subtle animated scanning line */}
                <div
                  aria-hidden="true"
                  className="animate-scan-beam absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-[#F1D302]/30 to-transparent border-b border-[#F1D302]/80 pointer-events-none"
                />

                {/* Swiss technical corner reticules */}
                <div aria-hidden="true" className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-[#F1D302]" />
                <div aria-hidden="true" className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[#EC0B43]" />
                <div aria-hidden="true" className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-[#EC0B43]" />
                <div aria-hidden="true" className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-[#F1D302]" />

                {/* Clean diagnostic modality interface caption (no fabricated patient measurements) */}
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 bg-[#171923]/88 backdrop-blur-sm border border-[#F6EFD9]/15 px-4 py-3.5">
                  <div>
                    <p className="font-mono text-[11px] text-[#F1D302] mb-0.5">
                      Integrated Clinical Diagnostics
                    </p>
                    <p className="text-xs sm:text-sm text-[#F6EFD9] font-medium">
                      Pathology · Sonography · Digital Radiography · Cardiac ECG &amp; TMT
                    </p>
                  </div>
                  <svg width="64" height="24" viewBox="0 0 64 24" fill="none" aria-hidden="true" className="shrink-0">
                    <path
                      d="M0 14H14L19 10L24 18L29 3L35 21L40 14H64"
                      stroke="#EC0B43"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hero Strip (Full-Width Row Below Hero Split) */}
        <div className="bg-[#171923] border-t border-[#F6EFD9]/12">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#F6EFD9]/12">
              {[
                { label: 'Blood Testing', sub: 'From ₹450', icon: Droplets, route: '/services/blood-labs' },
                { label: 'Imaging Services', sub: 'Ultrasound & X-Ray', icon: ScanLine, route: '/services/ultrasound' },
                { label: 'Cardiac Diagnostics', sub: 'ECG & TMT', icon: HeartPulse, route: '/services/ecg' },
                { label: 'Health Packages', sub: 'From ₹1,499', icon: ShieldPlus, route: '/health-packages' },
                { label: 'Doctor Consultation', sub: 'Clinical Review', icon: Stethoscope, route: '/departments' },
              ].map((item) => {
                const IconComp = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="group flex items-center gap-3.5 py-5 px-4 text-left hover:bg-[#2B2D42]/60 transition-colors cursor-pointer"
                  >
                    <IconComp
                      className="w-5 h-5 text-[#F1D302] group-hover:text-[#EC0B43] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="block font-display text-sm font-bold text-white truncate">
                        {item.label}
                      </span>
                      <span className="block text-xs text-[#F6EFD9]/65 font-mono tabular-nums truncate">
                        {item.sub}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 – Interactive Diagnostic Discovery: "What Do You Need Today?"
          Warm Cream background with Interactive 7-Service Radial Selector
      ====================================================================== */}
      <section id="discover-services" className="bg-[#F6EFD9] py-20 lg:py-28 border-b border-[#2B2D42]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-3">
                02. Interactive Diagnostic Navigator
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#2B2D42] leading-[1.08]">
                What Do You Need Today?
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#2B2D42]/80 leading-relaxed">
                Select any of our seven core diagnostic categories on the dial to inspect test
                scope, indicative tariffs in Indian Rupees (₹), and preparation essentials before
                you visit.
              </p>
            </div>
          </div>

          <ServiceRadialNavigator
            onNavigate={onNavigate}
            onBookService={(name) => onBookService(name)}
          />
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 – Medical Precision Showcase: "Technology Behind Better Diagnostics"
          Three overlapping visual zones with architectural framing & measurement cues
      ====================================================================== */}
      <section className="bg-white py-20 lg:py-28 border-b border-[#2B2D42]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-2">
              <span className="font-display text-6xl sm:text-7xl font-extrabold text-[#F1D302] leading-none block">
                03
              </span>
            </div>
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-2">
                Clinical Environment &amp; Workflow
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#2B2D42] leading-[1.08]">
                Technology Behind Better Diagnostics
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={() => onNavigate('/services/blood-labs')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#2B2D42] text-white font-display text-sm font-bold hover:bg-[#171923] transition-colors cursor-pointer min-h-[46px]"
              >
                Explore Diagnostic Services
                <ArrowRight className="w-4 h-4 text-[#F1D302]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Three Asymmetric Visual Zones */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Zone 1: Modern Laboratory Testing Equipment */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden bg-[#2B2D42] aspect-[4/3]">
                <DiagnosticImage
                  src={IMAGES.bloodLab}
                  alt="Modern clinical laboratory bench with automated hematology analyzer and barcoded blood sample racks"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-[#2B2D42] text-[#F1D302] font-mono text-xs px-3 py-1.5">
                  Zone 01 · Clinical Laboratory
                </div>
              </div>
              <div className="pt-5 pr-4">
                <h3 className="font-display text-xl font-bold text-[#2B2D42] mb-2">
                  Barcoded Sample Integrity
                </h3>
                <p className="text-sm text-[#737789] leading-relaxed">
                  From venous collection to automated bench analysis, structured barcoding and
                  calibrated internal checks help maintain clear traceability for every sample.
                </p>
              </div>
            </div>

            {/* Zone 2: Ultrasound Imaging Scene (offset down on desktop for asymmetric composition) */}
            <div className="lg:col-span-4 lg:mt-14">
              <div className="relative overflow-hidden bg-[#2B2D42] aspect-[4/3] border-t-4 border-[#F1D302]">
                <DiagnosticImage
                  src={IMAGES.ultrasound}
                  alt="Quiet dark-slate ultrasound examination suite with modern transducer workstation"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-[#171923]/90 text-white font-mono text-xs px-3 py-1.5">
                  Zone 02 · Acoustic Sonography
                </div>
              </div>
              <div className="pt-5">
                <h3 className="font-display text-xl font-bold text-[#2B2D42] mb-2">
                  Controlled Contrast Suites
                </h3>
                <p className="text-sm text-[#737789] leading-relaxed">
                  Indirect ambient lighting in our private ultrasound rooms supports crisp screen
                  visualisation while keeping patients relaxed and comfortable.
                </p>
              </div>
            </div>

            {/* Zone 3: Digital X-Ray Workstation */}
            <div className="lg:col-span-3 lg:mt-4">
              <div className="relative overflow-hidden bg-[#F6EFD9] aspect-[3/4] border-b-4 border-[#EC0B43]">
                <DiagnosticImage
                  src={IMAGES.xray}
                  alt="Bright digital X-Ray radiography room with ceiling-mounted gantry and operator bay"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-[#EC0B43] text-white font-mono text-xs px-3 py-1.5">
                  Zone 03 · Digital X-Ray
                </div>
              </div>
              <div className="pt-5">
                <h3 className="font-display text-xl font-bold text-[#2B2D42] mb-2">
                  Digital Radiography Bay
                </h3>
                <p className="text-sm text-[#737789] leading-relaxed">
                  Ceiling-mounted digital capture paired with attentive positioning and radiation
                  shielding protocols.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 – Blood Labs: "The Details Matter"
          Warm Cream background with Crimson microscopic graphic & asymmetrical split
      ====================================================================== */}
      <section className="relative bg-[#F6EFD9] py-20 lg:py-28 overflow-hidden border-b border-[#2B2D42]/10">
        {/* Subtle scientific erythrocyte background graphic */}
        <MicroscopicBloodGraphic className="pointer-events-none absolute -right-24 -top-16 w-[440px] h-[440px] opacity-80 hidden md:block" />

        <div className="relative max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-3">
                04. Clinical Pathology &amp; Blood Labs
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#2B2D42] leading-[1.08] mb-6">
                The Details <span className="text-[#EC0B43]">Matter.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#2B2D42]/85 leading-relaxed mb-6">
                Routine blood markers often surface subtle shifts in metabolic, thyroid, liver, or
                nutritional balance long before noticeable symptoms appear. Our clinical laboratory
                combines sterile single-use sample collection with structured analytical review.
              </p>

              {/* Indicative INR Blood Panel Quick Table */}
              <div className="bg-white border border-[#2B2D42]/12 p-6 mb-8">
                <div className="flex items-baseline justify-between pb-3 mb-3 border-b border-[#2B2D42]/10">
                  <span className="font-display text-sm font-bold text-[#2B2D42]">
                    Common Blood Lab Investigations
                  </span>
                  <span className="font-mono text-xs text-[#737789]">Indicative INR</span>
                </div>
                <div className="divide-y divide-[#2B2D42]/8">
                  {DIAGNOSTIC_SERVICES[0].tariffs.slice(0, 4).map((t) => (
                    <div key={t.name} className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
                      <div>
                        <span className="font-medium text-[#2B2D42]">{t.name}</span>
                        <span className="block text-xs text-[#737789]">{t.sampleOrMethod}</span>
                      </div>
                      <span className="font-mono font-semibold text-[#2B2D42] tabular-nums shrink-0">
                        {formatINR(t.indicativeInr)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/services/blood-labs')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#EC0B43] text-white font-display text-sm font-bold hover:bg-[#cc093a] transition-colors cursor-pointer min-h-[46px]"
                >
                  Explore Blood Lab Services
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onBookService('Blood Labs')}
                  className="text-sm font-display font-bold text-[#2B2D42] underline underline-offset-4 hover:text-[#EC0B43] cursor-pointer"
                >
                  Enquire for Morning Fasting Slot
                </button>
              </div>
            </div>

            {/* Right Asymmetric Layered Photography */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden border border-[#2B2D42]/15 bg-[#2B2D42] aspect-[4/3]">
                  <DiagnosticImage
                    src={IMAGES.bloodLab}
                    alt="Automated blood analyzer and sealed vacutainer sample tubes in Sutra Diagnostics lab"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-left-6 bg-[#2B2D42] text-white p-5 max-w-xs border border-[#F1D302]/30">
                  <p className="font-mono text-xs text-[#F1D302] mb-1">
                    Gentle Phlebotomy Care
                  </p>
                  <p className="text-xs text-[#F6EFD9]/85 leading-relaxed">
                    Sterile single-use collection supplies, calm seating, and clear pre-test
                    fasting guidance tailored to your requisition slip.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 – Diagnostic Imaging Experience: Ultrasound & X-Ray
          Unequal split-screen (58% Dark Ultrasound / 42% Cream X-Ray)
      ====================================================================== */}
      <section className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Panel (58% -> 7 cols): Ultrasound – Dark Midnight Slate + Yellow Accents */}
        <div className="lg:col-span-7 bg-[#2B2D42] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle acoustic wave arc SVG */}
          <svg
            viewBox="0 0 300 300"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 opacity-20"
          >
            <circle cx="150" cy="150" r="60" stroke="#F1D302" strokeWidth="1.5" />
            <circle cx="150" cy="150" r="100" stroke="#F1D302" strokeWidth="1.2" strokeDasharray="6 6" />
            <circle cx="150" cy="150" r="140" stroke="#F1D302" strokeWidth="1" />
          </svg>

          <div>
            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="font-mono text-xs text-[#F1D302]">
                05A. Radiation-Free Sonography
              </span>
              <span className="font-mono text-xs text-[#F6EFD9]/75 tabular-nums">
                Indicative from {formatINR(1200)}
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-5">
              Ultrasound <span className="text-[#F1D302]">&amp; Doppler</span>
            </h2>

            <p className="text-base text-[#F6EFD9]/85 leading-relaxed max-w-xl mb-8">
              High-frequency sound-wave imaging for abdominal organs, pelvic &amp; KUB studies,
              thyroid &amp; small-parts scans, and vascular Colour Doppler—performed in softly lit,
              private suites with zero ionising radiation.
            </p>

            <div className="relative overflow-hidden aspect-[16/10] mb-8 border border-[#F6EFD9]/15">
              <DiagnosticImage
                src={IMAGES.ultrasound}
                alt="Modern dark-slate ultrasound examination suite with ergonomic transducer system"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F6EFD9]/15 pt-6">
            <span className="text-xs text-[#F6EFD9]/70">
              Abdomen · KUB · Pelvic · Thyroid · Colour Doppler
            </span>
            <button
              type="button"
              onClick={() => onNavigate('/services/ultrasound')}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F1D302] text-[#171923] font-display text-sm font-bold hover:bg-[#e5c800] transition-colors cursor-pointer min-h-[46px]"
            >
              Explore Ultrasound
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right Panel (42% -> 5 cols): X-Ray – Warm Cream + Crimson Accents */}
        <div className="lg:col-span-5 bg-[#F6EFD9] text-[#2B2D42] p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative bg-swiss-grid-light border-t lg:border-t-0 lg:border-l border-[#2B2D42]/12">
          <div>
            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="font-mono text-xs text-[#EC0B43] font-semibold">
                05B. Digital Radiography
              </span>
              <span className="font-mono text-xs text-[#737789] tabular-nums">
                Indicative from {formatINR(650)}
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#2B2D42] mb-5">
              Digital <span className="text-[#EC0B43]">X-Ray</span>
            </h2>

            <p className="text-base text-[#2B2D42]/80 leading-relaxed mb-8">
              Crisp digital chest, spine, joint, and skeletal imaging with rapid image verification
              and structured radiation-safety protocols guided by attentive radiographers.
            </p>

            <div className="relative overflow-hidden aspect-[4/3] mb-8 border border-[#2B2D42]/15">
              <DiagnosticImage
                src={IMAGES.xray}
                alt="Digital X-Ray imaging room with ceiling-mounted radiography gantry"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#2B2D42]/15 pt-6">
            <span className="text-xs text-[#737789]">
              Chest PA · Spine · Joints · PNS · KUB
            </span>
            <button
              type="button"
              onClick={() => onNavigate('/services/x-ray')}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#EC0B43] text-white font-display text-sm font-bold hover:bg-[#cc093a] transition-colors cursor-pointer min-h-[46px]"
            >
              Explore X-Ray
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 – Cardiac Diagnostics: ECG & TMT
          Midnight Slate + Continuous Horizontal ECG Waveform Graphic
      ====================================================================== */}
      <section className="bg-[#171923] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-xs text-[#F1D302] mb-3">
                06. Non-Invasive Cardiac Diagnostics
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                Listening Clearly at Rest <span className="text-[#EC0B43]">&amp; In Motion.</span>
              </h2>
            </div>
            <p className="text-sm text-[#F6EFD9]/70 max-w-md">
              Decorative cardiac waveform visual below illustrates rhythm monitoring concepts and
              does not represent patient clinical telemetry.
            </p>
          </div>
        </div>

        {/* Continuous Horizontal SVG ECG Waveform Bridging ECG & TMT */}
        <div className="my-6 border-y border-[#F6EFD9]/10 bg-[#2B2D42]/40 py-2">
          <ContinuousEcgWaveform />
        </div>

        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10 pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* First Part: ECG (Electric Yellow Focus) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-baseline justify-between border-b border-[#F1D302]/35 pb-4">
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F1D302]">
                  ECG
                </h3>
                <span className="font-mono text-xs text-[#F6EFD9]/80 tabular-nums">
                  Resting 12-Lead · From {formatINR(400)}
                </span>
              </div>

              <div className="overflow-hidden aspect-[16/10] border border-[#F6EFD9]/15 bg-[#2B2D42]">
                <DiagnosticImage
                  src={IMAGES.ecg}
                  alt="Resting 12-lead cardiac ECG room with examination bed and precision rhythm console"
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-base text-[#F6EFD9]/85 leading-relaxed">
                A comfortable, radiation-free resting 12-lead Electrocardiogram captures your
                heart’s baseline electrical rhythm in minutes—ideal for preventive check-ups,
                palpitation evaluation, or pre-surgical fitness assessments.
              </p>

              <button
                type="button"
                onClick={() => onNavigate('/services/ecg')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F1D302] text-[#171923] font-display text-sm font-bold hover:bg-[#e5c800] transition-colors cursor-pointer min-h-[46px]"
              >
                Explore ECG
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Second Part: TMT (Medical Crimson Focus, staggered downward slightly) */}
            <div className="lg:col-span-6 lg:mt-12 space-y-6">
              <div className="flex items-baseline justify-between border-b border-[#EC0B43]/50 pb-4">
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#EC0B43]">
                  TMT
                </h3>
                <span className="font-mono text-xs text-[#F6EFD9]/80 tabular-nums">
                  Exercise Stress Test · From {formatINR(1800)}
                </span>
              </div>

              <div className="overflow-hidden aspect-[16/10] border border-[#F6EFD9]/15 bg-[#2B2D42]">
                <DiagnosticImage
                  src={IMAGES.tmt}
                  alt="Sunlit cardiac Treadmill Stress Test room with clinical treadmill and continuous monitoring workstation"
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-base text-[#F6EFD9]/85 leading-relaxed">
                Supervised Treadmill Stress Testing evaluates how your heart rhythm and blood
                pressure respond under graded walking stages—carried out in an airy dedicated suite
                with continuous clinical monitoring through cool-down recovery.
              </p>

              <button
                type="button"
                onClick={() => onNavigate('/services/tmt')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#EC0B43] text-white font-display text-sm font-bold hover:bg-[#cc093a] transition-colors cursor-pointer min-h-[46px]"
              >
                Explore TMT
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 – Health Packages: "A More Complete View of Your Health"
          Editorial campaign composition in Indian Rupees (₹) + Interactive Comparator
      ====================================================================== */}
      <section className="bg-[#F6EFD9] py-20 lg:py-28 border-b border-[#2B2D42]/10 relative">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Editorial Campaign Column */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-3">
                07. Preventive Health Packages (INR ₹)
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#2B2D42] leading-[1.08] mb-5">
                A More Complete View of Your Health.
              </h2>
              <p className="text-base text-[#2B2D42]/80 leading-relaxed mb-8">
                Purpose-built diagnostic panels combining foundational blood chemistry with relevant
                cardiac and imaging studies. All indicative tariffs are stated transparently in
                Indian Rupees (₹) and confirmed when you book.
              </p>

              {/* Package Switcher List (Clean Editorial Directory — No Cloned Pricing Cards) */}
              <div className="border-t border-[#2B2D42]/15 divide-y divide-[#2B2D42]/12 mb-8">
                {HEALTH_PACKAGES.map((pkg) => {
                  const isActive = pkg.id === selectedPackageId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPackageId(pkg.id)}
                      className={`w-full py-4 px-3 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#2B2D42] text-white'
                          : 'hover:bg-white/70 text-[#2B2D42]'
                      }`}
                    >
                      <div className="min-w-0">
                        <span
                          className={`block text-[11px] font-mono ${
                            isActive ? 'text-[#F1D302]' : 'text-[#EC0B43]'
                          }`}
                        >
                          {pkg.category}
                        </span>
                        <span className="font-display text-base font-bold truncate block">
                          {pkg.name}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-base font-bold tabular-nums shrink-0 ${
                          isActive ? 'text-[#F1D302]' : 'text-[#2B2D42]'
                        }`}
                      >
                        {formatINR(pkg.indicativeInr)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/health-packages')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#2B2D42] text-white font-display text-sm font-bold hover:bg-[#171923] transition-colors cursor-pointer min-h-[46px]"
                >
                  Explore Health Packages
                  <ArrowRight className="w-4 h-4 text-[#F1D302]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowCompareTable((prev) => !prev)}
                  className="text-sm font-display font-bold text-[#EC0B43] underline underline-offset-4 hover:text-[#2B2D42] cursor-pointer"
                >
                  {showCompareTable ? 'Hide Comparison Table' : 'Compare All Packages Side by Side'}
                </button>
              </div>
            </div>

            {/* Right Featured Overlapping Editorial Package Showcase */}
            <div className="lg:col-span-7 relative">
              {/* Electric Yellow geometric offset block */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -right-4 w-48 h-48 bg-[#F1D302]"
              />
              <div className="relative bg-white border border-[#2B2D42]/15 p-7 sm:p-10">
                <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[#2B2D42]/12 pb-6 mb-6">
                  <div className="max-w-md">
                    <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-1.5">
                      Featured Panel · {activePackage.category}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B2D42] leading-tight">
                      {activePackage.name}
                    </h3>
                    <p className="text-sm text-[#737789] mt-2 leading-relaxed">
                      {activePackage.tagline}
                    </p>
                  </div>
                  <div className="bg-[#FFF6C7] px-5 py-3.5 border border-[#F1D302]">
                    <span className="block text-[11px] font-mono text-[#2B2D42]/70">
                      Indicative Tariff
                    </span>
                    <span className="font-display text-3xl font-extrabold text-[#2B2D42] tabular-nums">
                      {formatINR(activePackage.indicativeInr)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#2B2D42] mb-3">
                      Key Diagnostic Inclusions
                    </h4>
                    <ul className="space-y-2.5 text-sm text-[#2B2D42]/85">
                      {activePackage.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#EC0B43] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between bg-[#F6EFD9] p-5">
                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="block font-mono text-[11px] text-[#737789]">Ideal For</span>
                        <p className="text-[#2B2D42] font-medium mt-0.5">{activePackage.idealFor}</p>
                      </div>
                      <div>
                        <span className="block font-mono text-[11px] text-[#737789]">
                          Preparation Note
                        </span>
                        <p className="text-[#2B2D42] mt-0.5">{activePackage.fastingNote}</p>
                      </div>
                    </div>
                    <p className="text-[11px] text-[#737789] mt-4 pt-3 border-t border-[#2B2D42]/10">
                      Indicative centre pricing in INR. Final inclusions confirmed at registration.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onBookService(`Health Packages — ${activePackage.name}`)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F1D302] text-[#171923] font-display text-sm font-bold hover:bg-[#e5c800] transition-colors cursor-pointer min-h-[46px]"
                  >
                    Enquire for {activePackage.name}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCompareTable((prev) => !prev)}
                    className="px-4 py-3 text-xs font-mono font-semibold text-[#2B2D42] border border-[#2B2D42]/20 hover:border-[#2B2D42] cursor-pointer min-h-[44px]"
                  >
                    {showCompareTable ? 'Close Comparator' : 'Compare Packages'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Expandable Side-by-Side Package Comparison Matrix */}
          {showCompareTable && (
            <div className="mt-12 bg-white border border-[#2B2D42]/15 overflow-x-auto">
              <div className="p-6 border-b border-[#2B2D42]/10 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#2B2D42]">
                    Side-by-Side Package Comparison (INR ₹)
                  </h3>
                  <p className="text-xs text-[#737789] mt-0.5">
                    Compare diagnostic test categories across all six preventive packages.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCompareTable(false)}
                  aria-label="Close comparison table"
                  className="p-2 text-[#2B2D42] hover:text-[#EC0B43] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-[#2B2D42] text-white text-xs">
                    <th className="py-4 px-5 font-display font-bold">Diagnostic Component</th>
                    {HEALTH_PACKAGES.map((pkg) => (
                      <th key={pkg.id} className="py-4 px-3 font-display font-bold text-center">
                        <span className="block">{pkg.category}</span>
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
                      {HEALTH_PACKAGES.map((pkg) => (
                        <td key={pkg.id} className="py-3.5 px-3 text-center">
                          {pkg.comparison[row.key] ? (
                            <span
                              className="inline-flex items-center justify-center w-6 h-6 bg-[#FFF6C7] text-[#2B2D42]"
                              aria-label="Included"
                            >
                              <Check className="w-4 h-4 text-[#EC0B43]" />
                            </span>
                          ) : (
                            <span className="inline-flex items-center justify-center text-[#737789]/40" aria-label="Not included">
                              <Minus className="w-4 h-4" />
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          SECTION 08 – Departments & Doctor Consultation
          Human-centred Warm Cream layout with editorial physician portrait
      ====================================================================== */}
      <section className="bg-white py-20 lg:py-28 border-b border-[#2B2D42]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Headline + Interactive Department List */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-3">
                08. Departments &amp; Doctor Consultation
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#2B2D42] leading-[1.08] mb-5">
                Expert Guidance. A More Informed Healthcare Journey.
              </h2>
              <p className="text-base text-[#737789] leading-relaxed mb-8">
                Clear diagnostic numbers deserve clear clinical conversation. Explore our clinical
                departments—specialist schedules and consultation availability are confirmed
                directly by our care desk upon enquiry.
              </p>

              <div className="border-t border-[#2B2D42]/15 divide-y divide-[#2B2D42]/10 mb-8">
                {DEPARTMENTS.map((dept, i) => {
                  const isActive = dept.id === activeDeptId;
                  return (
                    <button
                      key={dept.id}
                      type="button"
                      onClick={() => setActiveDeptId(dept.id)}
                      className={`w-full py-4 px-3 text-left transition-colors cursor-pointer ${
                        isActive ? 'bg-[#F6EFD9]' : 'hover:bg-[#F6EFD9]/40'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-display text-base font-bold text-[#2B2D42]">
                          <span className="font-mono text-xs text-[#EC0B43] mr-2.5">
                            0{i + 1}.
                          </span>
                          {dept.name}
                        </span>
                        <span className="font-mono text-xs text-[#737789] tabular-nums shrink-0">
                          {formatINR(dept.indicativeConsultInr)}
                        </span>
                      </div>
                      {isActive && (
                        <div className="mt-3 pl-7 space-y-2">
                          <p className="text-sm text-[#2B2D42]/80 leading-relaxed">
                            {dept.description}
                          </p>
                          <p className="text-xs text-[#737789]">
                            Linked modalities: {dept.linkedServices.join(' · ')}
                          </p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/departments')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#2B2D42] text-white font-display text-sm font-bold hover:bg-[#171923] transition-colors cursor-pointer min-h-[46px]"
                >
                  Explore Departments
                  <ArrowRight className="w-4 h-4 text-[#F1D302]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onBookService(`Departments & Doctor Consultation — ${activeDept.name}`)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#F1D302] text-[#171923] font-display text-sm font-bold hover:bg-[#e5c800] transition-colors cursor-pointer min-h-[46px]"
                >
                  Consultation Enquiry
                </button>
              </div>
            </div>

            {/* Right: Editorial Physician Consultation Portrait + Geometric Frame */}
            <div className="lg:col-span-6">
              <div className="relative pl-4 pb-4 sm:pl-8 sm:pb-8">
                {/* Geometric midnight frame offset */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 bottom-0 w-3/4 h-3/4 bg-[#F6EFD9] border border-[#2B2D42]/15"
                />
                <div className="relative overflow-hidden aspect-[4/5] bg-[#2B2D42]">
                  <DiagnosticImage
                    src={IMAGES.consultation}
                    alt="Specialist physician explaining diagnostic report visuals on a tablet to a patient in a sunlit consultation room"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171923]/85 via-[#171923]/30 to-transparent p-6 text-white">
                    <p className="font-mono text-xs text-[#F1D302] mb-1">
                      Selected Department
                    </p>
                    <p className="font-display text-xl font-bold">{activeDept.name}</p>
                    <p className="text-xs text-[#F6EFD9]/80 mt-1">{activeDept.focus}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09 – Patient Journey: "From Appointment to Report"
          Continuous horizontal visual pathway (01 Book -> 02 Visit -> 03 Test -> 04 Report)
      ====================================================================== */}
      <section className="bg-[#F6EFD9] py-20 lg:py-28 border-b border-[#2B2D42]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-3">
              09. Patient Experience
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#2B2D42] leading-[1.08] mb-4">
              From Appointment to Report.
            </h2>
            <p className="text-base text-[#2B2D42]/80">
              A clear, predictable pathway designed around comfort, minimal wait times, and
              honest communication at every touchpoint.
            </p>
          </div>

          {/* Continuous Pathway Track */}
          <div className="relative">
            {/* Horizontal connecting line on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-0 right-0 h-[2px] bg-[#2B2D42]/15"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
              {PATIENT_JOURNEY_STAGES.map((stage) => (
                <div key={stage.step} className="relative">
                  <div className="flex items-center gap-4 mb-6">
                    <span
                      className={`relative z-10 inline-flex items-center justify-center w-20 h-20 font-display text-3xl font-extrabold tabular-nums ${
                        stage.accent === 'yellow'
                          ? 'bg-[#F1D302] text-[#171923]'
                          : 'bg-[#EC0B43] text-white'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span className="font-mono text-xs text-[#737789] uppercase tracking-wider lg:hidden">
                      Stage {stage.step}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-[#2B2D42] mb-1">
                    {stage.title}
                  </h3>
                  <p className="text-xs font-mono text-[#EC0B43] font-semibold mb-3">
                    {stage.subtitle}
                  </p>
                  <p className="text-sm text-[#2B2D42]/80 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 – Why Patients Choose Our Diagnostics Centre
          Dark Midnight Slate editorial grid + staggered trust indicators
      ====================================================================== */}
      <section className="bg-[#2B2D42] text-white py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Anchor Column */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#F1D302] mb-3">
                10. Clinical Standards &amp; Care
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] mb-5">
                Why Patients Choose Sutra Diagnostics.
              </h2>
              <p className="text-base text-[#F6EFD9]/80 leading-relaxed mb-8">
                We focus on what patients actually experience—unhurried staff, clean clinical
                suites, honest INR tariff guidance, and reports that are explained with care.
              </p>
              <div className="overflow-hidden aspect-[16/10] border border-[#F6EFD9]/15">
                <DiagnosticImage
                  src={IMAGES.reception}
                  alt="Calm sunlit reception and waiting lounge at Sutra Diagnostics"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Staggered Typographic Trust Pillars */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 lg:pt-4">
              {TRUST_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.index}
                  className={`border-t border-[#F6EFD9]/20 pt-5 ${
                    idx % 2 === 1 ? 'sm:mt-6' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-block px-2 py-0.5 bg-[#F1D302] text-[#171923] font-mono text-xs font-bold">
                      {pillar.index}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#F6EFD9]/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11 – Diagnostic Centre Photo Experience
          Asymmetrical Masonry-Style Gallery with Click-to-Enlarge Lightbox
      ====================================================================== */}
      <section className="bg-white py-20 lg:py-28 border-b border-[#2B2D42]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-2">
                11. Inside Our Clinical Environment
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#2B2D42] leading-[1.08]">
                Diagnostic Centre Photo Experience
              </h2>
            </div>
            <p className="text-sm text-[#737789] max-w-md">
              Select any photograph to inspect our reception lounge, clinical pathology lab,
              ultrasound and X-Ray suites, cardiac rooms, and consultation wing up close.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[230px]">
            {FACILITY_GALLERY.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                className={`group relative overflow-hidden bg-[#2B2D42] text-left cursor-pointer ${photo.spanClass}`}
              >
                <DiagnosticImage
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171923]/85 via-[#171923]/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-3 right-3 w-8 h-8 bg-[#171923]/70 text-[#F1D302] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="block font-mono text-[11px] text-[#F1D302]">
                    {photo.zone}
                  </span>
                  <span className="font-display text-base font-bold">{photo.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Accessible Lightbox Modal */}
        {lightboxPhoto && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.title}
            className="fixed inset-0 z-50 bg-[#171923]/92 flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxPhoto(null)}
          >
            <div
              className="relative bg-[#2B2D42] max-w-4xl w-full overflow-hidden border border-[#F6EFD9]/20"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photograph view"
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#171923] text-white hover:text-[#F1D302] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-[16/10] bg-[#171923]">
                <DiagnosticImage
                  src={lightboxPhoto.image}
                  alt={lightboxPhoto.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 text-white">
                <p className="font-mono text-xs text-[#F1D302] mb-1">{lightboxPhoto.zone}</p>
                <h3 className="font-display text-xl font-bold mb-1.5">{lightboxPhoto.title}</h3>
                <p className="text-sm text-[#F6EFD9]/80">{lightboxPhoto.caption}</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* =====================================================================
          SECTION 12 – Patient Information & Test Preparation: "Know Before You Visit."
          Editorial Magazine Layout + Interactive Preparation Selector + FAQ Accordion
      ====================================================================== */}
      <section className="bg-[#F6EFD9] py-20 lg:py-28 border-b border-[#2B2D42]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-2">
                12. Patient Information &amp; Preparation
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#2B2D42] leading-[1.08]">
                Know Before You Visit.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/patient-guide')}
              className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#2B2D42] underline underline-offset-4 hover:text-[#EC0B43] cursor-pointer"
            >
              Open Full Patient Preparation Guide
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Magazine Directory of 7 Prep Categories */}
            <div className="lg:col-span-4 space-y-2">
              {PREPARATION_TOPICS.map((topic) => {
                const isSelected = topic.id === activePrepId;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setActivePrepId(topic.id)}
                    className={`w-full text-left px-4 py-3.5 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#2B2D42] text-white border-[#2B2D42]'
                        : 'bg-white text-[#2B2D42] border-[#2B2D42]/12 hover:border-[#2B2D42]/40'
                    }`}
                  >
                    <span
                      className={`block font-mono text-[11px] ${
                        isSelected ? 'text-[#F1D302]' : 'text-[#EC0B43]'
                      }`}
                    >
                      {topic.category}
                    </span>
                    <span className="font-display text-sm font-bold">{topic.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Featured Preparation Guide + Integrated FAQ Accordion */}
            <div className="lg:col-span-8 space-y-10">
              <div className="bg-white border border-[#2B2D42]/12 p-7 sm:p-9">
                <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-2">
                  Preparation Checklist · {activePrep.category}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B2D42] mb-2">
                  {activePrep.title}
                </h3>
                <p className="text-sm text-[#737789] mb-6">{activePrep.shortDesc}</p>

                <ul className="space-y-3.5 mb-6">
                  {activePrep.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#2B2D42] leading-relaxed">
                      <Check className="w-4 h-4 text-[#EC0B43] shrink-0 mt-1" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-[#FFF6C7] p-4 text-xs text-[#2B2D42] leading-relaxed">
                  <strong className="font-semibold">Clinical Guidance: </strong>
                  {activePrep.importantNote}
                </div>
              </div>

              {/* Integrated General FAQ Accordion */}
              <div>
                <h3 className="font-display text-xl font-bold text-[#2B2D42] mb-4">
                  Frequently Asked Questions
                </h3>
                <div className="border-t border-[#2B2D42]/15 divide-y divide-[#2B2D42]/12">
                  {GENERAL_FAQS.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.question} className="py-4">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="w-full flex items-center justify-between gap-4 text-left font-display text-base font-bold text-[#2B2D42] hover:text-[#EC0B43] transition-colors cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`w-5 h-5 shrink-0 transition-transform duration-150 ${
                              isOpen ? 'rotate-180 text-[#EC0B43]' : 'text-[#737789]'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <p className="mt-3 text-sm text-[#2B2D42]/80 leading-relaxed pr-8">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 13 – Patient Reviews & Experiences Charter
          Honest, human-centred patient experience section (zero fictional testimonials)
      ====================================================================== */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#2B2D42]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-3">
                13. Patient Experiences &amp; Feedback
              </p>
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="font-display text-7xl sm:text-8xl leading-none text-[#F1D302] font-extrabold select-none -mt-3"
                >
                  “
                </span>
                <div>
                  <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#2B2D42] leading-snug mb-4">
                    We publish only verified patient feedback—never fabricated reviews or invented
                    ratings.
                  </h2>
                  <p className="text-base text-[#737789] leading-relaxed max-w-2xl">
                    Every visit to Sutra Diagnostics is followed by a direct patient feedback
                    invitation so our phlebotomy, imaging, cardiac, and front-desk teams continuously
                    refine wait times, comfort, and communication clarity.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F6EFD9] p-7 sm:p-8 border border-[#2B2D42]/12">
              {!feedbackOpen ? (
                <div>
                  <h3 className="font-display text-xl font-bold text-[#2B2D42] mb-2">
                    Visited Sutra Diagnostics recently?
                  </h3>
                  <p className="text-sm text-[#2B2D42]/80 leading-relaxed mb-6">
                    Share your experience with our patient care team. Verified patient reflections
                    guide our ongoing service improvements.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFeedbackOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#2B2D42] text-white font-display text-sm font-bold hover:bg-[#171923] transition-colors cursor-pointer min-h-[44px]"
                  >
                    Share Patient Feedback
                    <ArrowRight className="w-4 h-4 text-[#F1D302]" aria-hidden="true" />
                  </button>
                </div>
              ) : feedbackSent ? (
                <div role="status" aria-live="polite">
                  <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-1">
                    Feedback Logged
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#2B2D42] mb-2">
                    Thank you for sharing your experience
                  </h3>
                  <p className="text-sm text-[#2B2D42]/80 mb-4">
                    Our quality care coordinator reviews all patient notes directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFeedbackSent(false);
                      setFeedbackOpen(false);
                      setFeedbackName('');
                      setFeedbackNote('');
                    }}
                    className="text-xs font-mono font-semibold text-[#2B2D42] underline cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFeedbackSubmit} className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-[#2B2D42]">
                      Patient Feedback Form
                    </h3>
                    <button
                      type="button"
                      onClick={() => setFeedbackOpen(false)}
                      aria-label="Close feedback form"
                      className="text-[#737789] hover:text-[#2B2D42] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Your Name (Optional)"
                    value={feedbackName}
                    onChange={(e) => setFeedbackName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#2B2D42]/20 text-sm"
                  />
                  <select
                    value={feedbackVisit}
                    onChange={(e) => setFeedbackVisit(e.target.value)}
                    aria-label="Service visited"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#2B2D42]/20 text-sm"
                  >
                    {DIAGNOSTIC_SERVICES.map((s) => (
                      <option key={s.slug} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <textarea
                    rows={3}
                    required
                    placeholder="Share how your visit, staff support, or report guidance went..."
                    value={feedbackNote}
                    onChange={(e) => setFeedbackNote(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#2B2D42]/20 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#EC0B43] text-white font-display text-sm font-bold hover:bg-[#cc093a] transition-colors cursor-pointer"
                  >
                    Submit Feedback
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 14 – Appointment Conversion Section
          Full-Width Midnight Slate + Bold Electric Yellow Geometric Shape + Crimson Highlights
      ====================================================================== */}
      <section
        id="appointment-section"
        className="relative bg-[#2B2D42] text-white py-20 lg:py-28 overflow-hidden"
      >
        {/* Bold Electric Yellow Architectural Accent Block */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 right-0 w-1/3 h-40 bg-[#F1D302]"
        />

        <div className="relative max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#F1D302] mb-3">
                14. Appointment Enquiry Desk
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] mb-5">
                Your Health Questions Deserve{' '}
                <span className="text-[#F1D302]">Clearer Answers.</span>
              </h2>
              <p className="text-base text-[#F6EFD9]/85 leading-relaxed mb-8">
                Connect with our team to enquire about diagnostic services, available appointment
                slots, indicative Indian Rupee (₹) tariffs, and patient test preparation.
              </p>

              <div className="space-y-4 border-t border-[#F6EFD9]/15 pt-6 text-sm text-[#F6EFD9]/85">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#F1D302] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-[#F6EFD9]/65">Direct Care Desk</span>
                    <a
                      href={CENTRE_INFO.phoneHref}
                      className="font-mono font-semibold text-white hover:text-[#F1D302]"
                    >
                      {CENTRE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#F1D302] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-[#F6EFD9]/65">Operating Hours</span>
                    <span>
                      {CENTRE_INFO.hoursWeekday} · {CENTRE_INFO.hoursSunday}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#171923] border border-[#F6EFD9]/15 p-6 sm:p-10 shadow-xl">
              <AppointmentEnquiryForm preselectedService={preselectedService} variant="dark" />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 15 – Location, Contact & Accessibility
          Warm Cream split with Bengaluru address, reception visual & schematic map
      ====================================================================== */}
      <section className="bg-[#F6EFD9] py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Contact Details */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#2B2D42]/12 p-7 sm:p-10">
              <div>
                <p className="font-mono text-xs text-[#EC0B43] font-semibold mb-2">
                  15. Visit Our Diagnostic Centre
                </p>
                <h2 className="font-display text-3xl font-extrabold text-[#2B2D42] mb-6">
                  Indiranagar, Bengaluru
                </h2>

                <div className="space-y-5 text-sm text-[#2B2D42]">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#EC0B43] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="block font-display font-bold mb-0.5">Centre Address</span>
                      <p className="text-[#737789]">
                        {CENTRE_INFO.addressLine1}
                        <br />
                        {CENTRE_INFO.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#EC0B43] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="block font-display font-bold mb-0.5">Phone &amp; WhatsApp</span>
                      <a
                        href={CENTRE_INFO.phoneHref}
                        className="font-mono text-[#2B2D42] hover:text-[#EC0B43] font-medium"
                      >
                        {CENTRE_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#EC0B43] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="block font-display font-bold mb-0.5">Email Desk</span>
                      <a
                        href={`mailto:${CENTRE_INFO.email}`}
                        className="text-[#2B2D42] hover:text-[#EC0B43]"
                      >
                        {CENTRE_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#EC0B43] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="block font-display font-bold mb-0.5">Operating Hours</span>
                      <p className="text-[#737789]">
                        {CENTRE_INFO.hoursWeekday}
                        <br />
                        {CENTRE_INFO.hoursSunday}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-[#2B2D42]/10 flex flex-wrap gap-3">
                <a
                  href={CENTRE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#2B2D42] text-white font-display text-sm font-bold hover:bg-[#171923] transition-colors min-h-[44px]"
                >
                  Open Directions
                  <ExternalLink className="w-4 h-4 text-[#F1D302]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#F1D302] text-[#171923] font-display text-sm font-bold hover:bg-[#e5c800] transition-colors cursor-pointer min-h-[44px]"
                >
                  Contact Page
                </button>
              </div>
            </div>

            {/* Right Architectural Map Graphic + Reception Location Preview */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
              {/* Crisp Architectural Street Map Vector of Indiranagar 100 Feet Road */}
              <div className="sm:col-span-7 bg-[#2B2D42] text-white p-6 flex flex-col justify-between relative overflow-hidden min-h-[300px]">
                <svg
                  viewBox="0 0 400 300"
                  fill="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full opacity-85"
                >
                  <rect width="400" height="300" fill="#2B2D42" />
                  {/* Grid roads */}
                  <line x1="0" y1="80" x2="400" y2="80" stroke="#F6EFD9" strokeOpacity="0.16" strokeWidth="10" />
                  <line x1="0" y1="210" x2="400" y2="210" stroke="#F6EFD9" strokeOpacity="0.12" strokeWidth="8" />
                  <line x1="110" y1="0" x2="110" y2="300" stroke="#F6EFD9" strokeOpacity="0.12" strokeWidth="8" />
                  {/* 100 Feet Road Arterial */}
                  <line x1="235" y1="0" x2="235" y2="300" stroke="#F1D302" strokeOpacity="0.45" strokeWidth="16" />
                  {/* Metro corridor */}
                  <line x1="0" y1="150" x2="400" y2="150" stroke="#EC0B43" strokeOpacity="0.55" strokeWidth="3" strokeDasharray="8 6" />
                  {/* Centre Location Marker */}
                  <circle cx="235" cy="128" r="24" fill="#EC0B43" fillOpacity="0.22" />
                  <circle cx="235" cy="128" r="9" fill="#EC0B43" stroke="#FFFFFF" strokeWidth="2.5" />
                  <text x="252" y="132" fill="#FFFFFF" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
                    Sutra Diagnostics
                  </text>
                  <text x="148" y="68" fill="#F6EFD9" fillOpacity="0.65" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                    12th Main Rd
                  </text>
                  <text x="248" y="255" fill="#F1D302" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                    100 Feet Road
                  </text>
                  <text x="16" y="142" fill="#F6EFD9" fillOpacity="0.7" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                    Indiranagar Metro Corridor
                  </text>
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-[11px] bg-[#171923] text-[#F1D302] px-2.5 py-1">
                    Bengaluru 560038
                  </span>
                </div>

                <div className="relative z-10 bg-[#171923]/90 border border-[#F6EFD9]/15 p-4">
                  <p className="text-xs font-semibold text-white">
                    Step-free ground floor entrance &amp; calm waiting lounge
                  </p>
                  <p className="text-[11px] text-[#F6EFD9]/70 mt-1">
                    Located on 100 Feet Road, near Indiranagar Metro Station. Call our desk if you
                    require mobility assistance upon arrival.
                  </p>
                </div>
              </div>

              {/* Location Photograph */}
              <div className="sm:col-span-5 overflow-hidden bg-[#2B2D42] min-h-[260px]">
                <DiagnosticImage
                  src={IMAGES.reception}
                  alt="Interior view of Sutra Diagnostics Indiranagar reception desk"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
