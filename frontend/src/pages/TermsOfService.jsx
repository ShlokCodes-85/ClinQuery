import { Link } from 'react-router-dom';
import { Activity, ArrowLeft, FileText } from 'lucide-react';

const Section = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="font-display font-bold text-lg text-brand-dark mb-3 pb-2 border-b border-slate-100">{title}</h2>
    <div className="text-sm text-slate-600 leading-relaxed space-y-3">{children}</div>
  </div>
);

export default function TermsOfService() {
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
            <FileText className="w-7 h-7" />
          </div>
          <h1 className="font-display font-black text-4xl text-brand-dark mb-3">Terms of Service</h1>
          <p className="text-slate-500 text-sm">Last updated: June 1, 2026 · Effective immediately</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-14">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 md:p-12">

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8">
            <p className="text-sm text-amber-800 font-semibold">
              ⚠️ <strong>Medical Disclaimer:</strong> ClinQuery provides AI-powered interpretation of medical reports for informational purposes only. Our service does not constitute medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional for medical decisions.
            </p>
          </div>

          <Section title="1. Acceptance of Terms">
            <p>By accessing or using ClinQuery ("Service"), operated by ClinQuery Inc. ("Company", "we", "us"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree, you may not use our Service.</p>
            <p>You must be at least 18 years old to use ClinQuery. By using the Service, you represent that you meet this age requirement.</p>
          </Section>

          <Section title="2. Description of Service">
            <p>ClinQuery is an AI-powered platform that:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Analyzes uploaded medical reports, lab results, and clinical documents</li>
              <li>Provides plain-language summaries and interpretations</li>
              <li>Supports multilingual translation of medical content</li>
              <li>Enables secure sharing of report summaries with healthcare providers</li>
            </ul>
          </Section>

          <Section title="3. User Accounts">
            <p>You are responsible for maintaining the confidentiality of your account credentials. You agree to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Provide accurate and complete registration information</li>
              <li>Immediately notify us of any unauthorized account access</li>
              <li>Not share your account with others</li>
              <li>Not create accounts for automated or fraudulent purposes</li>
            </ul>
          </Section>

          <Section title="4. Acceptable Use">
            <p>You agree not to use ClinQuery to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Upload reports belonging to others without explicit authorization</li>
              <li>Attempt to reverse engineer, hack, or disrupt our systems</li>
              <li>Submit false or misleading medical information</li>
              <li>Use the Service for any illegal or unauthorized purpose</li>
              <li>Circumvent security measures or access controls</li>
            </ul>
          </Section>

          <Section title="5. Medical Information Disclaimer">
            <p>ClinQuery's AI interpretations are provided for <strong className="text-brand-dark">informational purposes only</strong> and are not a substitute for professional medical advice. We expressly disclaim any responsibility for:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Clinical decisions made based on our AI interpretations</li>
              <li>Inaccuracies in AI-generated summaries or translations</li>
              <li>Delays in seeking proper medical care</li>
            </ul>
            <p>Always consult a licensed healthcare professional before making health-related decisions.</p>
          </Section>

          <Section title="6. Intellectual Property">
            <p>The ClinQuery platform, including its AI models, interface, and content, is protected by copyright and intellectual property laws. You retain ownership of medical documents you upload. By uploading, you grant us a limited license to process your documents solely to provide the Service.</p>
          </Section>

          <Section title="7. Payment & Subscriptions">
            <p>ClinQuery offers a free tier and paid subscription plans. For paid plans:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Billing is processed monthly or annually in advance</li>
              <li>You may cancel your subscription at any time; access continues until period end</li>
              <li>Refunds are available within 14 days of initial purchase if you are unsatisfied</li>
              <li>Prices may change with 30 days' notice to subscribers</li>
            </ul>
          </Section>

          <Section title="8. Limitation of Liability">
            <p>To the maximum extent permitted by law, ClinQuery Inc. shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the Service, including but not limited to medical decisions made based on AI-generated content.</p>
          </Section>

          <Section title="9. Termination">
            <p>We reserve the right to suspend or terminate your account for violations of these Terms, fraudulent activity, or as required by law. You may terminate your account at any time by contacting support. Upon termination, we will delete your data in accordance with our Privacy Policy.</p>
          </Section>

          <Section title="10. Governing Law">
            <p>These Terms are governed by the laws of the State of California, United States. Any disputes shall be resolved through binding arbitration in San Francisco, California, except where prohibited by law.</p>
          </Section>

          <Section title="11. Changes to Terms">
            <p>We may revise these Terms at any time. Material changes will be communicated via email or in-app notification at least 14 days before taking effect. Continued use after the effective date constitutes acceptance.</p>
          </Section>

          <Section title="12. Contact">
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 mt-2 space-y-1">
              <p><strong className="text-brand-dark">Legal inquiries:</strong> legal@clinquery.ai</p>
              <p><strong className="text-brand-dark">General support:</strong> support@clinquery.ai</p>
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
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/cookie-policy" className="hover:text-primary transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
