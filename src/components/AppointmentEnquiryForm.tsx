import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Calendar, Clock } from 'lucide-react';
import { CENTRE_INFO } from '../data/diagnosticsData';

const SERVICE_OPTIONS = [
  'Blood Labs',
  'Ultrasound',
  'X-Ray',
  'ECG',
  'TMT',
  'Health Packages',
  'Departments & Doctor Consultation',
];

const TIME_SLOTS = [
  'Early Morning (6:30 AM – 9:00 AM)',
  'Mid Morning (9:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
];

interface FormValues {
  fullName: string;
  mobile: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  consent: boolean;
}

interface AppointmentEnquiryFormProps {
  preselectedService?: string;
  variant?: 'dark' | 'light';
}

export const AppointmentEnquiryForm: React.FC<AppointmentEnquiryFormProps> = ({
  preselectedService,
  variant = 'dark',
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    mobile: '',
    email: '',
    service: preselectedService || 'Blood Labs',
    preferredDate: '',
    preferredTime: TIME_SLOTS[0],
    message: '',
    consent: true,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      const matched =
        SERVICE_OPTIONS.find(
          (opt) =>
            opt.toLowerCase() === preselectedService.toLowerCase() ||
            preselectedService.toLowerCase().includes(opt.toLowerCase())
        ) || 'Health Packages';
      setValues((prev) => ({ ...prev, service: matched }));
    }
  }, [preselectedService]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter the patient’s full name.';
    }
    const cleanPhone = values.mobile.replace(/[\s\-+]/g, '');
    if (!/^(91)?[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.service) {
      nextErrors.service = 'Please select a diagnostic service.';
    }
    if (!values.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred enquiry date.';
    }
    if (!values.consent) {
      nextErrors.consent = 'Please confirm consent so our care desk may reach out.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refNumber = `SD-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refNumber);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setValues((prev) => ({
      ...prev,
      fullName: '',
      mobile: '',
      email: '',
      preferredDate: '',
      message: '',
    }));
    setErrors({});
  };

  const isDark = variant === 'dark';

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`p-8 border ${
          isDark
            ? 'bg-[#171923] border-[#F1D302]/40 text-white'
            : 'bg-white border-[#2B2D42]/15 text-[#2B2D42]'
        }`}
      >
        <div className="flex items-start gap-4 mb-6">
          <CheckCircle2 className="w-7 h-7 text-[#F1D302] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-mono text-xs text-[#F1D302] mb-1">
              Enquiry Reference: {submittedRef}
            </p>
            <h3 className="font-display text-2xl font-bold mb-2">
              Your appointment enquiry has been received
            </h3>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-[#F6EFD9]/80' : 'text-[#737789]'}`}>
              Thank you, {values.fullName}. Our patient care desk will contact you on{' '}
              <span className="font-mono font-medium">{values.mobile}</span> to confirm exact slot
              availability, test preparation guidance, and applicable INR tariffs. Please note that
              appointments are confirmed only once our desk reaches out.
            </p>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 px-5 mb-6 text-sm ${
            isDark ? 'bg-[#2B2D42]/70' : 'bg-[#F6EFD9]'
          }`}
        >
          <div>
            <span className={`block text-xs ${isDark ? 'text-[#F6EFD9]/70' : 'text-[#737789]'}`}>
              Requested Service
            </span>
            <span className="font-semibold">{values.service}</span>
          </div>
          <div>
            <span className={`block text-xs ${isDark ? 'text-[#F6EFD9]/70' : 'text-[#737789]'}`}>
              Preferred Date
            </span>
            <span className="font-mono tabular-nums font-semibold">{values.preferredDate}</span>
          </div>
          <div>
            <span className={`block text-xs ${isDark ? 'text-[#F6EFD9]/70' : 'text-[#737789]'}`}>
              Preferred Window
            </span>
            <span className="font-semibold">{values.preferredTime}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-3 bg-[#F1D302] text-[#171923] text-sm font-semibold hover:bg-[#e5c800] transition-colors cursor-pointer min-h-[44px]"
          >
            Submit Another Enquiry
          </button>
          <a
            href={CENTRE_INFO.phoneHref}
            className={`text-sm font-medium underline underline-offset-4 ${
              isDark ? 'text-[#F6EFD9] hover:text-[#F1D302]' : 'text-[#2B2D42] hover:text-[#EC0B43]'
            }`}
          >
            Need immediate help? Call {CENTRE_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    );
  }

  const labelClass = `block text-xs font-semibold mb-1.5 ${
    isDark ? 'text-[#F6EFD9]' : 'text-[#2B2D42]'
  }`;
  const inputClass = (hasError?: boolean) =>
    `w-full px-4 py-3 text-sm transition-colors border focus:outline-none focus:ring-2 focus:ring-[#F1D302] min-h-[46px] ${
      isDark
        ? 'bg-[#171923] text-white placeholder-[#737789] border-[#F6EFD9]/20 focus:border-[#F1D302]'
        : 'bg-white text-[#2B2D42] placeholder-[#737789] border-[#2B2D42]/20 focus:border-[#2B2D42]'
    } ${hasError ? 'border-[#EC0B43] ring-1 ring-[#EC0B43]' : ''}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`fullName-${variant}`} className={labelClass}>
            Full Name *
          </label>
          <input
            id={`fullName-${variant}`}
            type="text"
            autoComplete="name"
            placeholder="e.g. Ananya Deshmukh"
            value={values.fullName}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            aria-invalid={Boolean(errors.fullName)}
            className={inputClass(Boolean(errors.fullName))}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-[#EC0B43] flex items-center gap-1" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`mobile-${variant}`} className={labelClass}>
            Mobile Number (India) *
          </label>
          <input
            id={`mobile-${variant}`}
            type="tel"
            autoComplete="tel"
            placeholder="+91 98450 00000"
            value={values.mobile}
            onChange={(e) => setValues({ ...values, mobile: e.target.value })}
            aria-invalid={Boolean(errors.mobile)}
            className={inputClass(Boolean(errors.mobile))}
          />
          {errors.mobile && (
            <p className="mt-1.5 text-xs text-[#EC0B43] flex items-center gap-1" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.mobile}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`email-${variant}`} className={labelClass}>
            Email Address *
          </label>
          <input
            id={`email-${variant}`}
            type="email"
            autoComplete="email"
            placeholder="you@example.in"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            className={inputClass(Boolean(errors.email))}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[#EC0B43] flex items-center gap-1" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`service-${variant}`} className={labelClass}>
            Select Service *
          </label>
          <select
            id={`service-${variant}`}
            value={values.service}
            onChange={(e) => setValues({ ...values, service: e.target.value })}
            className={inputClass(Boolean(errors.service))}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="text-[#2B2D42] bg-white">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`date-${variant}`} className={labelClass}>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#F1D302]" aria-hidden="true" />
              Preferred Date *
            </span>
          </label>
          <input
            id={`date-${variant}`}
            type="date"
            min={todayStr}
            value={values.preferredDate}
            onChange={(e) => setValues({ ...values, preferredDate: e.target.value })}
            aria-invalid={Boolean(errors.preferredDate)}
            className={`${inputClass(Boolean(errors.preferredDate))} font-mono tabular-nums`}
          />
          {errors.preferredDate && (
            <p className="mt-1.5 text-xs text-[#EC0B43] flex items-center gap-1" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.preferredDate}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`time-${variant}`} className={labelClass}>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#F1D302]" aria-hidden="true" />
              Preferred Time Window
            </span>
          </label>
          <select
            id={`time-${variant}`}
            value={values.preferredTime}
            onChange={(e) => setValues({ ...values, preferredTime: e.target.value })}
            className={inputClass()}
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot} className="text-[#2B2D42] bg-white">
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`message-${variant}`} className={labelClass}>
          Specific Tests, Package Name, or Questions (Optional)
        </label>
        <textarea
          id={`message-${variant}`}
          rows={3}
          placeholder="Mention doctor referral tests, health package name, or preparation questions..."
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          className={inputClass()}
        />
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => setValues({ ...values, consent: e.target.checked })}
            className="mt-1 h-4 w-4 accent-[#EC0B43]"
          />
          <span className={`text-xs leading-relaxed ${isDark ? 'text-[#F6EFD9]/75' : 'text-[#737789]'}`}>
            I consent to Sutra Diagnostics contacting me regarding this appointment enquiry.
            Submitting this form requests a callback; appointment slots are confirmed only after
            our care desk verifies availability.
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1.5 text-xs text-[#EC0B43]" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          className="px-7 py-3.5 bg-[#F1D302] text-[#171923] font-display text-sm font-bold tracking-tight hover:bg-[#e5c800] transition-colors cursor-pointer whitespace-nowrap min-h-[48px]"
        >
          Submit Appointment Enquiry
        </button>
        <p className={`text-xs ${isDark ? 'text-[#F6EFD9]/65' : 'text-[#737789]'}`}>
          Your information is used strictly for appointment coordination.
        </p>
      </div>
    </form>
  );
};
