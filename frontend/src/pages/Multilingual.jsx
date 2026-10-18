import { Link } from 'react-router-dom';
import { Activity, ArrowLeft, Globe, Languages, Sparkles } from 'lucide-react';

export default function Multilingual() {
  const languages = [
    { name: 'Spanish', native: 'Español' },
    { name: 'French', native: 'Français' },
    { name: 'German', native: 'Deutsch' },
    { name: 'Mandarin', native: '中文' },
    { name: 'Arabic', native: 'العربية' },
    { name: 'Japanese', native: '日本語' },
    { name: 'Portuguese', native: 'Português' },
    { name: 'Hindi', native: 'हिन्दी' },
    { name: 'Italian', native: 'Italiano' },
    { name: 'Russian', native: 'Русский' },
    { name: 'Vietnamese', native: 'Tiếng Việt' },
    { name: 'Korean', native: '한국어' }
  ];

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
            <Languages className="w-3.5 h-3.5" />
            Multilingual AI Translation
          </div>
          <h1 className="font-display font-black text-5xl text-brand-dark mb-4 leading-tight">
            Supporting over <span className="text-primary">25+ Languages.</span>
          </h1>
          <p className="text-slate-500 text-base max-w-xl mx-auto leading-relaxed">
            Upload your medical reports in almost any language. ClinQuery automatically translates terminology into your preferred native tongue.
          </p>
        </div>
      </div>

      {/* Language Grid */}
      <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
        <div className="text-center max-w-lg mx-auto">
          <h2 className="font-display font-bold text-2xl text-brand-dark mb-3">Popular Supported Languages</h2>
          <p className="text-slate-500 text-xs sm:text-sm">We provide instant, context-aware translations for lab results, clinical summaries, and doctor notes.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {languages.map((lang) => (
            <div key={lang.name} className="bg-white rounded-2xl border border-slate-100 p-5 text-center shadow-sm hover:shadow-md transition-all">
              <p className="font-display font-bold text-sm text-brand-dark">{lang.name}</p>
              <p className="text-xs text-primary font-semibold mt-1">{lang.native}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-br from-primary to-primary-hover py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-display font-black text-3xl text-white mb-3">Break language barriers today</h2>
          <p className="text-white/80 text-sm mb-6">Access your medical reports in the language you speak at home.</p>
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
