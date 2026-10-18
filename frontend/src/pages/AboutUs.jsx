import { Link } from 'react-router-dom';
import { Activity, ArrowLeft, Users, Sparkles, Globe, ShieldCheck, Heart } from 'lucide-react';

const StatCard = ({ value, label }) => (
  <div className="bg-white rounded-2xl border border-slate-100 p-6 text-center shadow-sm">
    <p className="font-display font-black text-3xl text-primary mb-1">{value}</p>
    <p className="text-xs font-semibold text-slate-500">{label}</p>
  </div>
);

const TeamCard = ({ name, role, emoji }) => (
  <div className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-3xl mb-4 border border-primary/20">{emoji}</div>
    <p className="font-display font-bold text-sm text-brand-dark">{name}</p>
    <p className="text-xs text-slate-500 mt-1">{role}</p>
  </div>
);

export default function AboutUs() {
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
      <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/15 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            Our Story
          </div>
          <h1 className="font-display font-black text-5xl text-brand-dark mb-4 leading-tight">
            Health clarity<br />for <span className="text-primary">everyone.</span>
          </h1>
          <p className="text-slate-500 text-base max-w-xl mx-auto leading-relaxed">
            ClinQuery was born from a simple belief: every person deserves to understand their own health data — in their own language, in plain words.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard value="5,000+" label="Reports Analyzed" />
          <StatCard value="25+" label="Languages Supported" />
          <StatCard value="99.9%" label="Uptime Reliability" />
          <StatCard value="AES-256" label="Encryption Standard" />
        </div>
      </div>

      {/* Mission */}
      <div className="max-w-4xl mx-auto px-6 pb-10">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-[10px] font-extrabold tracking-wider text-primary uppercase border border-primary/20 py-1 px-3 rounded-full bg-primary/5">Our Mission</span>
              <h2 className="font-display font-black text-3xl text-brand-dark mt-4 mb-4 leading-tight">
                Democratizing medical literacy
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                We started ClinQuery because too many people leave doctor appointments confused about what their lab results actually mean. Medical reports are written for clinicians — not patients.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our AI bridges that gap. We translate complex clinical findings into language anyone can understand, flag what matters most, and help patients walk into their next appointment prepared and confident.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { icon: Sparkles, title: 'AI-First Approach', desc: 'Medical-grade AI trained on clinical datasets to interpret findings accurately.' },
                { icon: Globe, title: 'Global by Design', desc: 'Built from day one to serve patients in every language, every country.' },
                { icon: ShieldCheck, title: 'Privacy as Default', desc: 'Your health data is yours. HIPAA-aware, end-to-end encrypted, always.' },
                { icon: Heart, title: 'Patient-Centered', desc: 'Every feature is built with the patient experience at the center.' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/15">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-brand-dark">{title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="max-w-4xl mx-auto px-6 pb-16">
        <div className="text-center mb-8">
          <h2 className="font-display font-bold text-2xl text-brand-dark mb-2">Meet the Team</h2>
          <p className="text-slate-500 text-sm">A multidisciplinary team of engineers, clinicians, and designers.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <TeamCard name="Dr. Priya Sharma" role="Chief Medical Officer" emoji="👩‍⚕️" />
          <TeamCard name="James Okonkwo" role="AI Research Lead" emoji="🧠" />
          <TeamCard name="Sofia Reyes" role="Head of Design" emoji="🎨" />
          <TeamCard name="Liam Chen" role="Engineering Lead" emoji="⚙️" />
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-br from-primary to-primary-hover py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-display font-black text-3xl text-white mb-3">Join us on the mission</h2>
          <p className="text-white/80 text-sm mb-6">Help us build the future of patient health literacy.</p>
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
