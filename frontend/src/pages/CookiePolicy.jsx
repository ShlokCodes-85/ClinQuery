import { Link } from 'react-router-dom';
import { Activity, ArrowLeft, Cookie } from 'lucide-react';

const Section = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="font-display font-bold text-lg text-brand-dark mb-3 pb-2 border-b border-slate-100">{title}</h2>
    <div className="text-sm text-slate-600 leading-relaxed space-y-3">{children}</div>
  </div>
);

const CookieRow = ({ name, type, purpose, duration }) => (
  <tr className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
    <td className="py-3 px-4 text-xs font-mono font-semibold text-brand-dark">{name}</td>
    <td className="py-3 px-4">
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
        type === 'Essential' ? 'bg-emerald-100 text-emerald-700' :
        type === 'Analytics' ? 'bg-blue-100 text-blue-700' :
        'bg-amber-100 text-amber-700'
      }`}>{type}</span>
    </td>
    <td className="py-3 px-4 text-xs text-slate-600">{purpose}</td>
    <td className="py-3 px-4 text-xs text-slate-500 font-medium">{duration}</td>
  </tr>
);

export default function CookiePolicy() {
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
            <Cookie className="w-7 h-7" />
          </div>
          <h1 className="font-display font-black text-4xl text-brand-dark mb-3">Cookie Policy</h1>
          <p className="text-slate-500 text-sm">Last updated: June 1, 2026 · Effective immediately</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-14">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 md:p-12">

          <Section title="1. What Are Cookies?">
            <p>Cookies are small text files that are placed on your device when you visit a website. They help websites function efficiently, remember your preferences, and provide information to site owners.</p>
            <p>ClinQuery uses cookies and similar tracking technologies (such as local storage and session storage) to ensure our platform works correctly and to improve your experience.</p>
          </Section>

          <Section title="2. Types of Cookies We Use">
            <p>We categorize our cookies into three types:</p>

            <div className="space-y-4 mt-3">
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
                <p className="text-xs font-extrabold text-emerald-700 uppercase tracking-wider mb-1">✅ Essential Cookies</p>
                <p className="text-xs text-emerald-800 leading-relaxed">Required for the platform to function. These cannot be disabled. They handle authentication, security tokens, and core session management.</p>
              </div>
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                <p className="text-xs font-extrabold text-blue-700 uppercase tracking-wider mb-1">📊 Analytics Cookies</p>
                <p className="text-xs text-blue-800 leading-relaxed">Help us understand how users interact with ClinQuery so we can improve the experience. All data is anonymized and aggregated.</p>
              </div>
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                <p className="text-xs font-extrabold text-amber-700 uppercase tracking-wider mb-1">⚙️ Preference Cookies</p>
                <p className="text-xs text-amber-800 leading-relaxed">Remember your settings such as language preferences, display options, and interface customizations.</p>
              </div>
            </div>
          </Section>

          <Section title="3. Cookies We Use">
            <div className="overflow-x-auto mt-2 rounded-xl border border-slate-100">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="bg-slate-50 text-left">
                    <th className="py-3 px-4 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Cookie Name</th>
                    <th className="py-3 px-4 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Type</th>
                    <th className="py-3 px-4 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Purpose</th>
                    <th className="py-3 px-4 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <CookieRow name="cq_auth_token" type="Essential" purpose="Authenticates your session and keeps you logged in" duration="30 days" />
                  <CookieRow name="cq_csrf" type="Essential" purpose="Protects against cross-site request forgery attacks" duration="Session" />
                  <CookieRow name="cq_lang_pref" type="Preference" purpose="Remembers your language and locale preferences" duration="1 year" />
                  <CookieRow name="cq_theme" type="Preference" purpose="Stores your UI theme preference (light/dark)" duration="1 year" />
                  <CookieRow name="_cq_analytics" type="Analytics" purpose="Tracks anonymized usage patterns to improve features" duration="6 months" />
                  <CookieRow name="_cq_perf" type="Analytics" purpose="Monitors page load performance and error rates" duration="30 days" />
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="4. Third-Party Cookies">
            <p>We use a limited number of trusted third-party services that may set their own cookies:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong className="text-brand-dark">Google Analytics:</strong> Anonymized traffic analysis (opt-out available via browser extensions)</li>
              <li><strong className="text-brand-dark">Stripe:</strong> Payment processing security tokens (only on billing pages)</li>
            </ul>
            <p>We do not use advertising cookies or allow third-party advertising networks to track you on our platform.</p>
          </Section>

          <Section title="5. Managing Cookies">
            <p>You can control and manage cookies in your browser settings. Most browsers allow you to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>View cookies stored on your device</li>
              <li>Delete existing cookies</li>
              <li>Block cookies from specific or all websites</li>
            </ul>
            <p>Note: Disabling essential cookies will prevent ClinQuery from functioning properly. You will not be able to log in or use core features.</p>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 mt-3">
              <p className="text-xs font-semibold text-slate-600">Browser cookie management guides:</p>
              <div className="flex flex-wrap gap-3 mt-2">
                {['Chrome', 'Firefox', 'Safari', 'Edge'].map(b => (
                  <span key={b} className="text-xs font-medium text-primary bg-primary/5 border border-primary/15 py-1 px-3 rounded-lg">{b}</span>
                ))}
              </div>
            </div>
          </Section>

          <Section title="6. Updates to This Policy">
            <p>We may update this Cookie Policy to reflect changes in technology, law, or our practices. We will post any changes on this page with an updated revision date. We encourage you to review this policy periodically.</p>
          </Section>

          <Section title="7. Contact Us">
            <p>For questions about our use of cookies, please contact:</p>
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
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
