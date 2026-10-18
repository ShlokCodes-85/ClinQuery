import { Link } from 'react-router-dom';
import { Activity, ArrowLeft, ShieldCheck } from 'lucide-react';

const Section = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="font-display font-bold text-lg text-brand-dark mb-3 pb-2 border-b border-slate-100">{title}</h2>
    <div className="text-sm text-slate-600 leading-relaxed space-y-3">{children}</div>
  </div>
);

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-brand-light font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white shadow-md shadow-primary/20">
              <Activity className="w-4 h-4" />
            </div>
            <span className="font-display font-extrabold text-xl tracking-tight text-brand-dark">
              Clin<span className="text-primary">Query</span>
            </span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-6 py-14 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary mb-5">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="font-display font-black text-4xl text-brand-dark mb-3">Privacy Policy</h1>
          <p className="text-slate-500 text-sm">Last updated: June 1, 2026 · Effective immediately</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-14">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 md:p-12">
          <Section title="1. Introduction">
            <p>Welcome to ClinQuery ("we", "our", or "us"). We are committed to protecting your personal and health information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our AI-powered medical report analysis platform.</p>
            <p>Please read this policy carefully. By using ClinQuery, you agree to the practices described here. If you disagree, please discontinue use of our services.</p>
          </Section>

          <Section title="2. Information We Collect">
            <p><strong className="text-brand-dark">Health & Medical Data:</strong> Medical reports, lab results, imaging reports, and clinical notes you upload for analysis.</p>
            <p><strong className="text-brand-dark">Account Information:</strong> Name, email address, and password when you create an account.</p>
            <p><strong className="text-brand-dark">Usage Data:</strong> How you interact with our platform, including pages visited, features used, and analysis history.</p>
            <p><strong className="text-brand-dark">Technical Data:</strong> IP address, browser type, device identifiers, and log data for security and performance purposes.</p>
          </Section>

          <Section title="3. How We Use Your Information">
            <p>We use collected information to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Provide AI-powered analysis and interpretation of your medical reports</li>
              <li>Translate medical documents into your preferred language</li>
              <li>Enable secure sharing of reports with healthcare professionals</li>
              <li>Improve our AI models and service quality (using anonymized data only)</li>
              <li>Send important service notifications and updates</li>
              <li>Detect and prevent fraud and unauthorized access</li>
            </ul>
          </Section>

          <Section title="4. HIPAA Compliance & Health Data">
            <p>ClinQuery is designed with HIPAA-awareness at its core. We implement administrative, physical, and technical safeguards to protect Protected Health Information (PHI). Your medical data is:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Encrypted at rest using AES-256 encryption</li>
              <li>Transmitted over TLS 1.3 secure connections</li>
              <li>Never sold to third parties or used for advertising</li>
              <li>Accessible only to you and providers you explicitly authorize</li>
              <li>Deleted upon request within 30 days</li>
            </ul>
          </Section>

          <Section title="5. Data Sharing">
            <p>We do not sell, trade, or rent your personal information. We may share data with:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong className="text-brand-dark">Healthcare Providers:</strong> Only when you generate and share an explicit secure link</li>
              <li><strong className="text-brand-dark">Service Providers:</strong> Cloud infrastructure partners under strict data processing agreements</li>
              <li><strong className="text-brand-dark">Legal Requirements:</strong> When required by law, court order, or government authority</li>
            </ul>
          </Section>

          <Section title="6. Data Retention">
            <p>We retain your account data for as long as your account is active. Medical reports are retained for 7 years by default (in line with standard medical record retention practices) or until you request deletion. You may delete individual reports at any time from your dashboard.</p>
          </Section>

          <Section title="7. Your Rights">
            <p>Depending on your jurisdiction, you have rights including:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Access to your personal data</li>
              <li>Correction of inaccurate data</li>
              <li>Deletion of your data ("right to be forgotten")</li>
              <li>Data portability</li>
              <li>Objection to certain processing activities</li>
            </ul>
            <p>To exercise these rights, contact us at <span className="text-primary font-semibold">privacy@clinquery.ai</span>.</p>
          </Section>

          <Section title="8. Cookies">
            <p>We use essential cookies for authentication and security, and optional analytics cookies to improve our service. See our <Link to="/cookie-policy" className="text-primary font-semibold hover:underline">Cookie Policy</Link> for full details.</p>
          </Section>

          <Section title="9. Changes to This Policy">
            <p>We may update this Privacy Policy periodically. We will notify you of significant changes via email or prominent notice on our platform. Continued use after changes constitutes acceptance of the updated policy.</p>
          </Section>

          <Section title="10. Contact Us">
            <p>For privacy-related questions or concerns, please reach out:</p>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 mt-2 space-y-1">
              <p><strong className="text-brand-dark">Email:</strong> privacy@clinquery.ai</p>
              <p><strong className="text-brand-dark">Address:</strong> ClinQuery Inc., 100 Health Innovation Drive, San Francisco, CA 94105</p>
            </div>
          </Section>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>© {new Date().getFullYear()} ClinQuery. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link to="/cookie-policy" className="hover:text-primary transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
