import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  CENTRE_INFO,
  DIAGNOSTIC_SERVICES,
  formatINR,
} from '../data/diagnosticsData';
import { BrandLogo, ServiceIcon } from './MedicalGraphics';

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenAppointment: (serviceName?: string) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  currentPath,
  onNavigate,
  onOpenAppointment,
  children,
}) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleLinkClick = (path: string) => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const isServiceActive = currentPath.startsWith('/services/');

  return (
    <div className="min-h-screen flex flex-col bg-[#F6EFD9] text-[#2B2D42]">
      {/* Compact Desktop Utility Strip */}
      <div className="hidden lg:block bg-[#171923] text-[#F6EFD9]/80 border-b border-[#F6EFD9]/10">
        <div className="max-w-[1360px] mx-auto px-6 xl:px-10 py-2 flex items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#F1D302]" aria-hidden="true" />
              {CENTRE_INFO.addressLine1}, Bengaluru
            </span>
            <span aria-hidden="true" className="text-[#F6EFD9]/25">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#F1D302]" aria-hidden="true" />
              {CENTRE_INFO.hoursWeekday}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <button
              onClick={() => handleLinkClick('/about')}
              className="hover:text-[#F1D302] transition-colors cursor-pointer"
            >
              About Centre
            </button>
            <span aria-hidden="true" className="text-[#F6EFD9]/25">·</span>
            <button
              onClick={() => handleLinkClick('/articles')}
              className="hover:text-[#F1D302] transition-colors cursor-pointer"
            >
              Health Articles
            </button>
            <span aria-hidden="true" className="text-[#F6EFD9]/25">·</span>
            <a
              href={CENTRE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono text-[#F1D302] font-medium hover:underline"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              {CENTRE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Primary Sticky Header (Strict 3-Zone Top Bar Contract) */}
      <header className="sticky top-0 z-40 bg-[#2B2D42] text-white border-b border-[#F6EFD9]/12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 xl:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className="text-left focus-visible:outline-2 focus-visible:outline-[#F1D302] cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Sutra Diagnostics Home"
          >
            <BrandLogo />
          </button>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#F6EFD9]/90"
          >
            {/* Services Mega-Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  isServiceActive || servicesOpen
                    ? 'text-[#F1D302] border-[#F1D302]'
                    : 'border-transparent hover:text-white'
                }`}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 top-full mt-3 w-[640px] bg-white text-[#2B2D42] shadow-2xl border border-[#2B2D42]/15 p-6 z-50">
                  <div className="flex items-baseline justify-between border-b border-[#2B2D42]/10 pb-3 mb-4">
                    <span className="font-display text-sm font-bold text-[#2B2D42]">
                      Seven Core Diagnostic Services
                    </span>
                    <span className="text-xs text-[#737789]">
                      Indicative tariffs in INR (₹)
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {DIAGNOSTIC_SERVICES.map((svc) => (
                      <button
                        key={svc.slug}
                        type="button"
                        onClick={() => handleLinkClick(svc.route)}
                        className="group flex items-start gap-3 p-3 text-left hover:bg-[#F6EFD9] transition-colors cursor-pointer"
                      >
                        <div className="w-9 h-9 bg-[#2B2D42] text-[#F1D302] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#EC0B43] group-hover:text-white transition-colors">
                          <ServiceIcon slug={svc.slug} className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm font-bold text-[#2B2D42] truncate">
                              {svc.shortName}
                            </span>
                            <span className="font-mono text-xs text-[#737789] tabular-nums shrink-0">
                              from {formatINR(svc.startingInr)}
                            </span>
                          </div>
                          <p className="text-xs text-[#737789] line-clamp-1 mt-0.5">
                            {svc.categoryLabel}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('/health-packages')}
              className={`py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                currentPath === '/health-packages'
                  ? 'text-[#F1D302] border-[#F1D302]'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Health Packages
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/departments')}
              className={`py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                currentPath === '/departments' || currentPath === '/doctors'
                  ? 'text-[#F1D302] border-[#F1D302]'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Departments
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/patient-guide')}
              className={`py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                currentPath === '/patient-guide'
                  ? 'text-[#F1D302] border-[#F1D302]'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Patient Guide
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className={`py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                currentPath === '/contact'
                  ? 'text-[#F1D302] border-[#F1D302]'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenAppointment()}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#F1D302] text-[#171923] font-display text-sm font-bold hover:bg-[#e5c800] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
            >
              Book Appointment
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#F1D302] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#171923] border-t border-[#F6EFD9]/15 px-5 py-6 max-h-[80vh] overflow-y-auto">
            <div className="space-y-1 mb-6">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Health Packages (₹)', path: '/health-packages' },
                { label: 'Departments', path: '/departments' },
                { label: 'Doctor Consultation', path: '/doctors' },
                { label: 'Patient Guide & Prep', path: '/patient-guide' },
                { label: 'Health Articles', path: '/articles' },
                { label: 'FAQs', path: '/faqs' },
                { label: 'Contact & Location', path: '/contact' },
              ].map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleLinkClick(item.path)}
                  className={`block w-full text-left py-2.5 px-2 text-base font-medium transition-colors cursor-pointer ${
                    currentPath === item.path
                      ? 'text-[#F1D302]'
                      : 'text-[#F6EFD9] hover:text-[#F1D302]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="border-t border-[#F6EFD9]/15 pt-5 mb-6">
              <p className="text-xs font-mono text-[#F1D302] mb-3">
                Diagnostic Testing Services
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DIAGNOSTIC_SERVICES.slice(0, 5).map((svc) => (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => handleLinkClick(svc.route)}
                    className="flex items-center justify-between py-2.5 px-3 bg-[#2B2D42] text-white text-sm font-medium cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ServiceIcon slug={svc.slug} className="w-4 h-4 text-[#F1D302]" />
                      {svc.name}
                    </span>
                    <span className="font-mono text-xs text-[#F1D302] tabular-nums">
                      {formatINR(svc.startingInr)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAppointment();
                }}
                className="w-full py-3.5 bg-[#F1D302] text-[#171923] font-display text-sm font-bold cursor-pointer"
              >
                Book an Appointment Enquiry
              </button>
              <a
                href={CENTRE_INFO.phoneHref}
                className="w-full py-3 border border-[#F6EFD9]/25 text-center text-sm font-mono text-[#F6EFD9]"
              >
                Call {CENTRE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* SECTION 16 – Premium Architectural Dark Footer */}
      <footer className="bg-[#2B2D42] text-[#F6EFD9] border-t border-[#F6EFD9]/10 pb-16 sm:pb-0">
        {/* Final Conversion Banner Strip */}
        <div className="bg-[#171923] border-b border-[#F6EFD9]/10">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10 py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono text-[#F1D302] mb-2">
                {CENTRE_INFO.hoursWeekday} · {CENTRE_INFO.hoursSunday}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Need guidance on which test or package fits your check-up?
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenAppointment()}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F1D302] text-[#171923] font-display text-sm font-bold hover:bg-[#e5c800] transition-colors cursor-pointer whitespace-nowrap min-h-[46px]"
              >
                Book Appointment Enquiry
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={CENTRE_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#F6EFD9]/25 text-white text-sm font-mono hover:border-[#F1D302] hover:text-[#F1D302] transition-colors whitespace-nowrap min-h-[46px]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {CENTRE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* 4-Column Footer Directory */}
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-10 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Column 1: Brand & Contact */}
            <div className="lg:col-span-4 space-y-4">
              <BrandLogo />
              <p className="text-sm text-[#F6EFD9]/75 leading-relaxed max-w-sm">
                {CENTRE_INFO.tagline} Integrated clinical pathology, radiation-free ultrasound,
                digital radiography, cardiac diagnostics, preventive packages in INR, and
                attentive physician consultations in Bengaluru.
              </p>
              <div className="space-y-2 text-xs text-[#F6EFD9]/75 pt-2">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#F1D302] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {CENTRE_INFO.addressLine1}, {CENTRE_INFO.addressLine2}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#F1D302] shrink-0" aria-hidden="true" />
                  <a href={`mailto:${CENTRE_INFO.email}`} className="hover:text-[#F1D302]">
                    {CENTRE_INFO.email}
                  </a>
                </p>
              </div>
            </div>

            {/* Column 2: Centre */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold text-white mb-4">Centre</h3>
              <ul className="space-y-2.5 text-sm text-[#F6EFD9]/75">
                {[
                  { label: 'Home', path: '/' },
                  { label: 'About Us', path: '/about' },
                  { label: 'Patient Guide', path: '/patient-guide' },
                  { label: 'Health Articles', path: '/articles' },
                  { label: 'Contact Us', path: '/contact' },
                ].map((item) => (
                  <li key={item.path}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(item.path)}
                      className="hover:text-[#F1D302] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Diagnostic Modalities */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-white mb-4">
                Diagnostic Services
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F6EFD9]/75">
                {[
                  { label: 'Blood Labs', path: '/services/blood-labs' },
                  { label: 'Ultrasound & Doppler', path: '/services/ultrasound' },
                  { label: 'Digital X-Ray', path: '/services/x-ray' },
                  { label: 'Resting 12-Lead ECG', path: '/services/ecg' },
                  { label: 'Treadmill Stress Test (TMT)', path: '/services/tmt' },
                ].map((item) => (
                  <li key={item.path}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(item.path)}
                      className="hover:text-[#F1D302] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Preventive & Guidance */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-white mb-4">
                Packages &amp; Care
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F6EFD9]/75">
                {[
                  { label: 'Health Packages (INR ₹)', path: '/health-packages' },
                  { label: 'Clinical Departments', path: '/departments' },
                  { label: 'Doctor Consultation', path: '/doctors' },
                  { label: 'Test Preparation Guide', path: '/patient-guide' },
                  { label: 'Frequently Asked Questions', path: '/faqs' },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(item.path)}
                      className="hover:text-[#F1D302] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-12 pt-6 border-t border-[#F6EFD9]/15 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#F6EFD9]/65">
            <p>© {new Date().getFullYear()} {CENTRE_INFO.name}. All rights reserved. Tariffs displayed in Indian Rupees (INR).</p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => handleLinkClick('/privacy-policy')}
                className="hover:text-[#F1D302] cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('/terms')}
                className="hover:text-[#F1D302] cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('/medical-disclaimer')}
                className="hover:text-[#F1D302] cursor-pointer"
              >
                Medical Disclaimer
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Slim Mobile Quick Action Bar (keeps combined mobile sticky height <= 14%) */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-[#171923] border-t border-[#F6EFD9]/15 grid grid-cols-2 h-12">
        <a
          href={CENTRE_INFO.phoneHref}
          className="flex items-center justify-center gap-2 text-xs font-mono text-[#F6EFD9] border-r border-[#F6EFD9]/15"
        >
          <Phone className="w-3.5 h-3.5 text-[#F1D302]" aria-hidden="true" />
          Call Desk
        </a>
        <button
          type="button"
          onClick={() => onOpenAppointment()}
          className="flex items-center justify-center gap-1.5 bg-[#F1D302] text-[#171923] text-xs font-display font-bold cursor-pointer"
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};
