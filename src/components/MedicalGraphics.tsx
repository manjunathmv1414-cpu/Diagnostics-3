import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Droplets,
  HeartPulse,
  Layers,
  ScanLine,
  ShieldPlus,
  Stethoscope,
} from 'lucide-react';
import {
  DIAGNOSTIC_SERVICES,
  DiagnosticService,
  ServiceSlug,
  formatINR,
} from '../data/diagnosticsData';

/**
 * Custom Swiss-precision Sutra Diagnostics geometric brand mark
 */
export const BrandLogo: React.FC<{ darkText?: boolean }> = ({ darkText = false }) => (
  <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="2" width="28" height="28" rx="4" fill={darkText ? '#2B2D42' : '#F1D302'} />
      <path
        d="M8 16H12.2L14.6 10.5L17.4 21.5L19.8 16H24"
        stroke={darkText ? '#F1D302' : '#171923'}
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect x="23" y="7" width="3.5" height="3.5" fill="#EC0B43" />
    </svg>
    <span
      className={`font-display text-lg font-extrabold tracking-tight ${
        darkText ? 'text-[#2B2D42]' : 'text-white'
      }`}
    >
      Sutra Diagnostics
    </span>
  </span>
);

/**
 * Resilient Diagnostic Image enforcing Zero-Broken-Image policy
 */
export const DiagnosticImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}> = ({ src, alt, className = '', priority = false }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#2B2D42] text-[#F6EFD9] p-6 text-center ${className}`}
      >
        <Activity className="w-8 h-8 text-[#F1D302] mb-2" aria-hidden="true" />
        <span className="text-sm font-medium max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const ServiceIcon: React.FC<{ slug: ServiceSlug; className?: string }> = ({
  slug,
  className = 'w-5 h-5',
}) => {
  switch (slug) {
    case 'blood-labs':
      return <Droplets className={className} aria-hidden="true" />;
    case 'ultrasound':
      return <Layers className={className} aria-hidden="true" />;
    case 'x-ray':
      return <ScanLine className={className} aria-hidden="true" />;
    case 'ecg':
      return <Activity className={className} aria-hidden="true" />;
    case 'tmt':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'health-packages':
      return <ShieldPlus className={className} aria-hidden="true" />;
    case 'departments':
      return <Stethoscope className={className} aria-hidden="true" />;
  }
};

/**
 * Custom scientific microscopic blood-cell graphic (Section 04)
 */
export const MicroscopicBloodGraphic: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 420 420"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="210" cy="210" r="185" stroke="#EC0B43" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="4 8" />
    <circle cx="210" cy="210" r="136" stroke="#2B2D42" strokeOpacity="0.14" strokeWidth="1" />
    <circle cx="210" cy="210" r="84" stroke="#EC0B43" strokeOpacity="0.24" strokeWidth="1.2" />
    <line x1="210" y1="10" x2="210" y2="410" stroke="#2B2D42" strokeOpacity="0.09" strokeWidth="1" />
    <line x1="10" y1="210" x2="410" y2="210" stroke="#2B2D42" strokeOpacity="0.09" strokeWidth="1" />
    {/* Stylized erythrocytes (non-graphic scientific geometry) */}
    <g transform="translate(115 95)">
      <ellipse cx="32" cy="26" rx="30" ry="22" fill="#EC0B43" fillOpacity="0.12" stroke="#EC0B43" strokeWidth="1.6" />
      <ellipse cx="32" cy="26" rx="14" ry="9" stroke="#EC0B43" strokeOpacity="0.55" strokeWidth="1.2" />
    </g>
    <g transform="translate(245 255)">
      <ellipse cx="40" cy="30" rx="38" ry="26" fill="#EC0B43" fillOpacity="0.15" stroke="#EC0B43" strokeWidth="1.6" />
      <ellipse cx="40" cy="30" rx="17" ry="11" stroke="#EC0B43" strokeOpacity="0.55" strokeWidth="1.2" />
    </g>
    <g transform="translate(275 110)">
      <circle cx="20" cy="20" r="18" fill="#F1D302" fillOpacity="0.28" stroke="#2B2D42" strokeOpacity="0.35" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="7" fill="#2B2D42" fillOpacity="0.22" />
    </g>
    <circle cx="105" cy="285" r="11" fill="#EC0B43" fillOpacity="0.25" />
    <circle cx="145" cy="312" r="5" fill="#2B2D42" fillOpacity="0.35" />
    <circle cx="315" cy="205" r="6" fill="#EC0B43" fillOpacity="0.55" />
  </svg>
);

/**
 * Continuous decorative ECG rhythm waveform across Section 06
 * Explicitly decorative visual motif (not clinical patient telemetry)
 */
export const ContinuousEcgWaveform: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1200 110"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`w-full h-20 md:h-24 ${className}`}
  >
    {/* Subtle baseline calibration rule */}
    <line x1="0" y1="62" x2="1200" y2="62" stroke="#F6EFD9" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="3 6" />
    {/* Static muted shadow trace */}
    <path
      d="M0 62 H120 L134 62 L144 48 L154 62 H178 L188 74 L204 14 L218 92 L230 62 H260 L274 44 L290 62 H420 L434 62 L444 49 L454 62 H478 L488 73 L504 16 L518 90 L530 62 H560 L574 44 L590 62 H740 L754 62 L764 48 L774 62 H798 L808 75 L824 12 L838 94 L850 62 H880 L894 43 L910 62 H1050 L1064 62 L1074 49 L1084 62 H1108 L1118 72 L1134 18 L1148 88 L1160 62 H1200"
      stroke="#F6EFD9"
      strokeOpacity="0.16"
      strokeWidth="1.5"
    />
    {/* Animated luminous Electric Yellow & Crimson trace */}
    <path
      d="M0 62 H120 L134 62 L144 48 L154 62 H178 L188 74 L204 14 L218 92 L230 62 H260 L274 44 L290 62 H420 L434 62 L444 49 L454 62 H478 L488 73 L504 16 L518 90 L530 62 H560 L574 44 L590 62 H740 L754 62 L764 48 L774 62 H798 L808 75 L824 12 L838 94 L850 62 H880 L894 43 L910 62 H1050 L1064 62 L1074 49 L1084 62 H1108 L1118 72 L1134 18 L1148 88 L1160 62 H1200"
      stroke="url(#ecgGradient)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="animate-ecg-trace"
    />
    <defs>
      <linearGradient id="ecgGradient" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F1D302" />
        <stop offset="50%" stopColor="#F1D302" />
        <stop offset="55%" stopColor="#EC0B43" />
        <stop offset="100%" stopColor="#EC0B43" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * Interactive 7-Service Radial Diagnostic Navigator (Section 02)
 * Circular/radial compass selector on desktop, accessible touch strip on mobile/tablet
 */
export const ServiceRadialNavigator: React.FC<{
  onNavigate: (path: string) => void;
  onBookService: (serviceName: string) => void;
}> = ({ onNavigate, onBookService }) => {
  const [activeSlug, setActiveSlug] = useState<ServiceSlug>('blood-labs');
  const activeService: DiagnosticService =
    DIAGNOSTIC_SERVICES.find((s) => s.slug === activeSlug) || DIAGNOSTIC_SERVICES[0];

  // Calculate 7 evenly spaced positions around a 176px radius circle (center 220, 220)
  const radius = 172;
  const center = 220;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      {/* Left: Radial Dial (Desktop) & Clean Accessible Selector (Mobile/Tablet) */}
      <div className="lg:col-span-6">
        {/* Mobile & Tablet Accessible Selector */}
        <div className="lg:hidden mb-6">
          <p className="text-xs font-mono tracking-wider text-[#737789] mb-3">
            Select a diagnostic service (01 – 07)
          </p>
          <div
            role="tablist"
            aria-label="Diagnostic services"
            className="grid grid-cols-2 sm:grid-cols-3 gap-2"
          >
            {DIAGNOSTIC_SERVICES.map((svc) => {
              const isSelected = svc.slug === activeSlug;
              return (
                <button
                  key={svc.slug}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSlug(svc.slug)}
                  className={`flex items-center gap-2 px-3 py-3 text-left text-sm font-medium border transition-colors whitespace-nowrap truncate min-h-[44px] ${
                    isSelected
                      ? 'bg-[#2B2D42] text-white border-[#2B2D42]'
                      : 'bg-white text-[#2B2D42] border-[#2B2D42]/15 hover:border-[#2B2D42]/40'
                  }`}
                >
                  <span
                    className={`font-mono text-xs shrink-0 ${
                      isSelected ? 'text-[#F1D302]' : 'text-[#EC0B43]'
                    }`}
                  >
                    {svc.index}
                  </span>
                  <span className="truncate">{svc.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Interactive Radial Navigation Ring */}
        <div className="hidden lg:flex justify-center">
          <div className="relative w-[440px] h-[440px]" role="tablist" aria-label="Interactive diagnostic service selector">
            {/* Precision geometric rings SVG */}
            <svg
              viewBox="0 0 440 440"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <circle cx="220" cy="220" r="172" stroke="#2B2D42" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="5 6" fill="none" />
              <circle cx="220" cy="220" r="118" stroke="#2B2D42" strokeOpacity="0.1" strokeWidth="1" fill="none" />
              {/* Connector lines from center to active node */}
              {DIAGNOSTIC_SERVICES.map((svc, idx) => {
                const angle = ((idx * 360) / 7 - 90) * (Math.PI / 180);
                const x = center + radius * Math.cos(angle);
                const y = center + radius * Math.sin(angle);
                const isSelected = svc.slug === activeSlug;
                return (
                  <line
                    key={svc.slug}
                    x1={center}
                    y1={center}
                    x2={x}
                    y2={y}
                    stroke={isSelected ? '#EC0B43' : '#2B2D42'}
                    strokeOpacity={isSelected ? 0.9 : 0.12}
                    strokeWidth={isSelected ? 2 : 1}
                  />
                );
              })}
            </svg>

            {/* Central Diagnostic Hub Symbol */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-[#2B2D42] text-white flex flex-col items-center justify-center text-center p-4 shadow-md border-4 border-[#F6EFD9]">
              <div className="w-10 h-10 rounded-full bg-[#F1D302] text-[#171923] flex items-center justify-center mb-2 transition-transform duration-200">
                <ServiceIcon slug={activeService.slug} className="w-5 h-5" />
              </div>
              <span className="font-mono text-xs text-[#F1D302] tabular-nums">
                {activeService.index} / 07
              </span>
              <span className="font-display text-sm font-bold leading-tight mt-0.5">
                {activeService.shortName}
              </span>
            </div>

            {/* 7 Radial Interactive Service Nodes */}
            {DIAGNOSTIC_SERVICES.map((svc, idx) => {
              const angle = ((idx * 360) / 7 - 90) * (Math.PI / 180);
              const x = center + radius * Math.cos(angle);
              const y = center + radius * Math.sin(angle);
              const isSelected = svc.slug === activeSlug;

              return (
                <button
                  key={svc.slug}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSlug(svc.slug)}
                  style={{
                    left: `${x}px`,
                    top: `${y}px`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer border ${
                    isSelected
                      ? 'bg-[#EC0B43] text-white border-[#EC0B43] scale-105 shadow-md z-20'
                      : 'bg-white text-[#2B2D42] border-[#2B2D42]/20 hover:border-[#2B2D42] hover:bg-[#FFF6C7] z-10'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] ${
                      isSelected ? 'text-[#F1D302]' : 'text-[#EC0B43]'
                    }`}
                  >
                    {svc.index}
                  </span>
                  <span>{svc.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Live Selected Service Editorial Preview */}
      <div
        role="tabpanel"
        aria-label={activeService.name}
        className="lg:col-span-6 bg-white border border-[#2B2D42]/12 overflow-hidden"
      >
        <div className="relative h-64 sm:h-72 overflow-hidden bg-[#2B2D42]">
          <DiagnosticImage
            src={activeService.image}
            alt={activeService.imageAlt}
            className="w-full h-full object-cover transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171923]/80 via-[#171923]/20 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-white">
            <div>
              <p className="text-xs font-mono text-[#F1D302] mb-1">
                {activeService.index}. {activeService.categoryLabel}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                {activeService.name}
              </h3>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[11px] text-[#F6EFD9]/80">Indicative from</p>
              <p className="font-mono text-lg font-semibold text-[#F1D302] tabular-nums">
                {formatINR(activeService.startingInr)}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-base text-[#2B2D42] leading-relaxed mb-5">
            {activeService.summary}
          </p>

          <div className="border-t border-[#2B2D42]/10 pt-5 mb-6">
            <p className="text-xs font-medium text-[#737789] mb-3">
              Representative investigations (indicative INR)
            </p>
            <div className="space-y-2.5">
              {activeService.tariffs.slice(0, 3).map((item) => (
                <div
                  key={item.name}
                  className="flex items-baseline justify-between gap-4 text-sm"
                >
                  <span className="text-[#2B2D42] font-medium">{item.name}</span>
                  <span className="font-mono text-[#2B2D42] font-semibold tabular-nums shrink-0">
                    {formatINR(item.indicativeInr)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate(activeService.route)}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#2B2D42] text-white text-sm font-semibold hover:bg-[#171923] transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
            >
              View Service
              <ArrowRight className="w-4 h-4 text-[#F1D302]" aria-hidden="true" />
            </button>
            <button
              onClick={() => onBookService(activeService.name)}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#F1D302] text-[#171923] text-sm font-semibold hover:bg-[#e5c800] transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
            >
              Enquire for {activeService.shortName}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
