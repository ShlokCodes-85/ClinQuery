import { Link } from 'react-router-dom';
import { Activity, ArrowLeft, Sparkles, Shield, Heart, Zap, FileText } from 'lucide-react';

export default function Features() {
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
            <Sparkles className="w-3.5 h-3.5" />
            Product Features
          </div>
          <h1 className="font-display font-black text-5xl text-brand-dark mb-4 leading-tight">
            Powerful tools for <span className="text-primary">health clarity.</span>
          </h1>
          <p className="text-slate-500 text-base max-w-xl mx-auto leading-relaxed">
            ClinQuery translates clinical complexity into plain language. Discover how our features help you understand your reports.
          </p>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-brand-dark mb-3">AI Interpretation</h3>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Our advanced algorithms parse complex medical jargon and break it down into easy-to-understand explanations. No more searching medical definitions line-by-line.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-brand-dark mb-3">Biomarker Flagging</h3>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Instantly recognize high, low, or abnormal lab test results. ClinQuery presents clear visual indicators with reference ranges for context.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-brand-dark mb-3">Secure Sharing</h3>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Generate password-protected, encrypted links with custom expiration dates to securely share summaries with your healthcare provider.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-brand-dark mb-3">Centralized History</h3>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Store, search, and manage all your family's lab reports, clinical findings, and history in a centralized, HIPAA-aware dashboard.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-br from-primary to-primary-hover py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-display font-black text-3xl text-white mb-3">Ready to experience clarity?</h2>
          <p className="text-white/80 text-sm mb-6">Create a free account and upload your first medical report today.</p>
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
