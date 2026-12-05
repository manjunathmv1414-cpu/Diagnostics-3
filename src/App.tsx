import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './components/HomePage';
import {
  AboutPage,
  AppointmentPage,
  ArticlesPage,
  ContactPage,
  DepartmentsPage,
  FaqsPage,
  HealthPackagesPage,
  LegalPage,
  NotFoundPage,
  PatientGuidePage,
  ServiceDetailPage,
} from './components/InnerPages';
import { DIAGNOSTIC_SERVICES } from './data/diagnosticsData';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Sutra Diagnostics — Precision Diagnostic Centre & Medical Testing Services',
  '/about': 'About Us — Sutra Diagnostics Bengaluru',
  '/services/blood-labs': 'Blood Labs & Clinical Pathology (INR) — Sutra Diagnostics',
  '/services/ultrasound': 'Ultrasound & Colour Doppler — Sutra Diagnostics',
  '/services/x-ray': 'Digital X-Ray Radiography — Sutra Diagnostics',
  '/services/ecg': 'Resting 12-Lead ECG — Sutra Diagnostics',
  '/services/tmt': 'Treadmill Stress Test (TMT) — Sutra Diagnostics',
  '/health-packages': 'Preventive Health Packages in Indian Rupees (₹) — Sutra Diagnostics',
  '/departments': 'Clinical Departments — Sutra Diagnostics',
  '/doctors': 'Doctor Consultation & Report Review — Sutra Diagnostics',
  '/patient-guide': 'Patient Information & Test Preparation Guide — Sutra Diagnostics',
  '/articles': 'Health Articles & Diagnostic Guides — Sutra Diagnostics',
  '/appointment': 'Book Appointment Enquiry — Sutra Diagnostics',
  '/contact': 'Contact & Directions — Sutra Diagnostics Indiranagar',
  '/faqs': 'Frequently Asked Questions — Sutra Diagnostics',
  '/privacy-policy': 'Privacy Policy — Sutra Diagnostics',
  '/terms': 'Terms & Conditions — Sutra Diagnostics',
  '/medical-disclaimer': 'Medical Disclaimer — Sutra Diagnostics',
};

function getInitialPath(): string {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash && hash.startsWith('/')) return hash;
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(getInitialPath);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPath(getInitialPath());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title =
      PAGE_TITLES[currentPath] || 'Sutra Diagnostics — Precision Medical Diagnostics';
  }, [currentPath]);

  const navigate = (path: string) => {
    if (path !== currentPath) {
      window.location.hash = path;
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAppointment = (serviceName?: string) => {
    if (serviceName) {
      setPreselectedService(serviceName);
    }
    if (currentPath === '/') {
      const target = document.getElementById('appointment-section');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/appointment');
  };

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return (
        <HomePage
          onNavigate={navigate}
          onBookService={handleOpenAppointment}
          preselectedService={preselectedService}
        />
      );
    }

    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} onBookService={handleOpenAppointment} />;
    }

    if (currentPath === '/health-packages') {
      return <HealthPackagesPage onNavigate={navigate} onBookService={handleOpenAppointment} />;
    }

    if (currentPath === '/departments') {
      return <DepartmentsPage onNavigate={navigate} onBookService={handleOpenAppointment} />;
    }

    if (currentPath === '/doctors') {
      return (
        <DepartmentsPage
          onNavigate={navigate}
          onBookService={handleOpenAppointment}
          focusConsult
        />
      );
    }

    if (currentPath === '/patient-guide') {
      return <PatientGuidePage onNavigate={navigate} onBookService={handleOpenAppointment} />;
    }

    if (currentPath === '/articles') {
      return <ArticlesPage onNavigate={navigate} onBookService={handleOpenAppointment} />;
    }

    if (currentPath === '/appointment') {
      return (
        <AppointmentPage
          onNavigate={navigate}
          onBookService={handleOpenAppointment}
          preselectedService={preselectedService}
        />
      );
    }

    if (currentPath === '/contact') {
      return <ContactPage onNavigate={navigate} onBookService={handleOpenAppointment} />;
    }

    if (currentPath === '/faqs') {
      return <FaqsPage onNavigate={navigate} onBookService={handleOpenAppointment} />;
    }

    if (currentPath === '/privacy-policy') {
      return (
        <LegalPage onNavigate={navigate} onBookService={handleOpenAppointment} type="privacy" />
      );
    }

    if (currentPath === '/terms') {
      return (
        <LegalPage onNavigate={navigate} onBookService={handleOpenAppointment} type="terms" />
      );
    }

    if (currentPath === '/medical-disclaimer') {
      return (
        <LegalPage
          onNavigate={navigate}
          onBookService={handleOpenAppointment}
          type="disclaimer"
        />
      );
    }

    const matchedService = DIAGNOSTIC_SERVICES.find((s) => s.route === currentPath);
    if (matchedService) {
      return (
        <ServiceDetailPage
          service={matchedService}
          onNavigate={navigate}
          onBookService={handleOpenAppointment}
        />
      );
    }

    return <NotFoundPage onNavigate={navigate} onBookService={handleOpenAppointment} />;
  };

  return (
    <Layout
      currentPath={currentPath}
      onNavigate={navigate}
      onOpenAppointment={handleOpenAppointment}
    >
      {renderPage()}
    </Layout>
  );
}
