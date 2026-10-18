import { Link } from 'react-router-dom';
import { Activity, ArrowLeft, ShieldCheck, Lock, EyeOff, FileKey } from 'lucide-react';

export default function Security() {
  return (
    <div className="min-h-screen bg-brand-light font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/60 backdrop-blur-xl border-b border-white/40 shadow-sm">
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
      <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/15 mb-6">
            <ShieldCheck className="w-3.5 h-3.5" />
            Security & Privacy
          </div>
          <h1 className="font-display font-black text-5xl text-brand-dark mb-4 leading-tight">
            Your medical records, <br />always <span className="text-primary">secure.</span>
          </h1>
          <p className="text-slate-500 text-base max-w-xl mx-auto leading-relaxed">
            Privacy is our priority. We employ banking-grade encryption and adhere to strict industry standards to keep your health data protected.
          </p>
        </div>
      </div>

      {/* Security Features */}
      <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-sm text-brand-dark mb-2">End-to-End Encryption</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              All files are encrypted in transit via SSL/TLS and at rest using advanced AES-256 encryption keys.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
              <EyeOff className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-sm text-brand-dark mb-2">HIPAA-Aware Sharing</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              We design our sharing links with custom expiry timers and passwords to ensure compliance with clinical security.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
              <FileKey className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-sm text-brand-dark mb-2">You Control Your Data</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              We never sell or share your personal health information. You can permanently delete your reports and account at any time.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-br from-primary to-primary-hover py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-display font-black text-3xl text-white mb-3">Safe, secure, and private</h2>
          <p className="text-white/80 text-sm mb-6">Take control of your health data with peace of mind.</p>
          <Link to="/" className="inline-block bg-white text-primary font-bold text-sm py-3 px-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
            Get Started Free
          </Link>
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
