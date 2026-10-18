import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ReportProvider } from './context/ReportContext';
import Layout from './components/Layout';
import SharedLayout from './components/SharedLayout';

// Pages
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import UploadReport from './pages/UploadReport';
import ReportDetails from './pages/ReportDetails';
import ChatAssistant from './pages/ChatAssistant';
import ShareCenter from './pages/ShareCenter';
import DoctorTimeline from './pages/DoctorTimeline';
import LinkExpired from './pages/LinkExpired';

// Static / Info Pages
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import CookiePolicy from './pages/CookiePolicy';
import Features from './pages/Features';
import Multilingual from './pages/Multilingual';
import Security from './pages/Security';

import './App.css';

// Patient Route Wrapper to inject standard Sidebar layout
const PatientRoute = ({ children }) => {
  return <Layout>{children}</Layout>;
};

// Doctor Route Wrapper to inject standard Topbar layout
const DoctorRoute = ({ children }) => {
  return <SharedLayout>{children}</SharedLayout>;
};

const ScrollToTop = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
};

function App() {
  return (
    <ReportProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Public Landing Page */}
          <Route path="/" element={<Landing />} />

          {/* Patient Portal Pages (with Sidebar layout) */}
          <Route path="/dashboard" element={<PatientRoute><Dashboard /></PatientRoute>} />
          <Route path="/dashboard/reports" element={<PatientRoute><Reports /></PatientRoute>} />
          <Route path="/dashboard/upload" element={<PatientRoute><UploadReport /></PatientRoute>} />
          <Route path="/dashboard/report/:reportId" element={<PatientRoute><ReportDetails /></PatientRoute>} />
          <Route path="/dashboard/chat" element={<PatientRoute><ChatAssistant /></PatientRoute>} />
          <Route path="/dashboard/share" element={<PatientRoute><ShareCenter /></PatientRoute>} />

          {/* Doctor Portal Pages */}
          <Route path="/shared/expired" element={<LinkExpired />} />
          <Route path="/shared/:linkId" element={<DoctorRoute><DoctorTimeline /></DoctorRoute>} />

          {/* Info / Static Pages */}
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/features" element={<Features />} />
          <Route path="/multilingual" element={<Multilingual />} />
          <Route path="/security" element={<Security />} />

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ReportProvider>
  );
}

export default App;
