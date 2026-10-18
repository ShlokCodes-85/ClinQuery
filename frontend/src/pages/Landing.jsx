import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthModal from '../components/AuthModal';
import {
  Activity,
  ArrowRight,
  ArrowLeft,
  Check,
  Globe,
  ShieldCheck,
  Sparkles,
  FileText,
  ChevronUp,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';

/* ── Translation content for hero mockup auto-animation ─────────────
   original = raw report text in source language
   translated = AI-generated English summary
──────────────────────────────────────────────────────────────────── */
const TAB_CONTENT = {
  es: {
    file: 'BloodWork_Report_v2.pdf',
    original: {
      langBadge: '🇪🇸 ES',
      sectionLabel: 'Report Excerpt',
      text: 'LDL-C: 165 mg/dL (H ↑). Ref: <130 mg/dL. HDL-C: 42 mg/dL. TG: 210 mg/dL (H). Nota: Considerar evaluación de riesgo cardiovascular e inicio de terapia hipolipemiante.',
      m1: { label: 'Colesterol LDL', value: '165 mg/dL (Alto)', rose: true },
      m2: { label: 'Glucosa (Ayunas)', value: '88 mg/dL (Normal)', rose: false },
      steps: [
        'Programa perfil lipídico en 3 meses.',
        'Incorpora 30 min de cardio diariamente.',
        'Considera dieta baja en grasas saturadas.',
      ],
    },
    translated: {
      langBadge: '🇺🇸 EN',
      sectionLabel: 'AI Summary',
      text: 'Your LDL ("bad") cholesterol is elevated at 165 mg/dL, above the safe limit of 130. Combined with high triglycerides, this raises your cardiovascular risk and warrants medical review.',
      m1: { label: 'LDL Cholesterol', value: '165 mg/dL (High)', rose: true },
      m2: { label: 'Glucose (Fasting)', value: '88 mg/dL (Normal)', rose: false },
      steps: [
        'Schedule a follow-up lipid profile in 3 months.',
        'Incorporate 30 mins of cardio exercises daily.',
        'Consider a low-saturated fat nutrition diet.',
      ],
    },
  },
  fr: {
    file: 'Derm_Report_Jul.jpg',
    original: {
      langBadge: '🇫🇷 FR',
      sectionLabel: 'Extrait du Rapport',
      text: 'Dermite atopique localisée, stade léger (IGA 2). Kératinocytes: aspect normal. Absence d\'infiltrat malin. CRP: 2.3 mg/L. Recomm.: corticostéroïde topique + émollient.',
      m1: { label: 'Structures Cellulaires', value: 'Normales ✓', rose: false },
      m2: { label: 'Eczéma Localisé', value: 'Traitement requis', rose: true },
      steps: [
        'Appliquer crème hydratante 2×/jour.',
        'Éviter savons agressifs et parfums.',
        'Consulter dermatologue si persistant.',
      ],
    },
    translated: {
      langBadge: '🇺🇸 EN',
      sectionLabel: 'AI Summary',
      text: 'You have mild localized eczema (atopic dermatitis) with normal underlying cell structures and no signs of malignancy. A topical steroid cream combined with daily moisturizer is recommended.',
      m1: { label: 'Cell Structures', value: 'Normal ✓', rose: false },
      m2: { label: 'Localized Eczema', value: 'Treatment recommended', rose: true },
      steps: [
        'Apply moisturizing cream twice daily.',
        'Avoid harsh soaps and fragrances.',
        'Consult a dermatologist if symptoms persist.',
      ],
    },
  },
};

/* ── How It Works steps ──────────────────────────────────────────── */
const HOW_STEPS = [
  {
    num: 1,
    title: 'Upload Report',
    shortLabel: 'Upload',
    detail: 'Drag-and-drop any PDF, JPG, or PNG medical document. End-to-end encrypted — your data never leaves our secure servers.',
    img: '/step1.png',
  },
  {
    num: 2,
    title: 'Select Language',
    shortLabel: 'Language',
    detail: 'Pick your preferred output language from 25+ supported options. ClinQuery automatically detects the source language of your report.',
    img: '/step2.png',
  },
  {
    num: 3,
    title: 'AI Analysis',
    shortLabel: 'Analysis',
    detail: 'Our medical-grade AI extracts clinical findings, flags abnormal values, and translates terminology into plain language in seconds.',
    img: '/step3.png',
  },
  {
    num: 4,
    title: 'Action Items',
    shortLabel: 'Insights',
    detail: 'Receive a personalised checklist of follow-up questions for your doctor, lifestyle suggestions, and a shareable summary.',
    img: '/step4.png',
  },
];

const TABS = ['es', 'fr'];

const Landing = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('es');
  const [authOpen, setAuthOpen] = useState(false);
  const [authPanel, setAuthPanel] = useState('login'); // 'login' | 'signup'
  const [showTranslated, setShowTranslated] = useState(false);
  const [fading, setFading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* Helper: open modal with specific panel */
  const openAuth = (panel = 'login') => { setAuthPanel(panel); setAuthOpen(true); };

  /* Navbar scroll listener — adds background once user scrolls */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Auto-cycle: each tab runs 2 full original↔translated cycles, then switches tab, loops */
  const cycleCountRef = useRef(0);
  const tabIndexRef = useRef(0);

  /* Auto-cycle: switches between Spanish (original) and English (translated) every 3 seconds */
  useEffect(() => {
    setShowTranslated(false);
    setFading(false);

    const advance = () => {
      setFading(true);
      setTimeout(() => {
        setShowTranslated(prev => !prev);
        setFading(false);
      }, 300);
    };

    const timer = setInterval(advance, 3000);
    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: Sparkles,
      title: 'AI Interpretation',
      desc: "Our AI breaks down complex medical terminology into plain language, highlighting what's clinically significant for you.",
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      desc: 'Upload reports in Spanish, Mandarin, Arabic, and more. Get explanations in the language you\'re most comfortable with.',
    },
    {
      icon: ShieldCheck,
      title: 'Secure Doctor Sharing',
      desc: 'Generate a physician-ready summary or share your full history via encrypted, expiring links — fully HIPAA-aware.',
    },
    {
      icon: FileText,
      title: 'Report Central',
      desc: 'All your medical history in one place. Search past results, track health trends, and compare reports over time.',
    },
  ];

  const tab = TAB_CONTENT[activeTab];
  const content = tab[showTranslated ? 'translated' : 'original'];

  const fadeStyle = {
    opacity: fading ? 0 : 1,
    transform: fading ? 'translateY(5px)' : 'translateY(0)',
    transition: 'opacity 0.37s ease, transform 0.37s ease',
  };

  const stepUp = () => setActiveStep(p => Math.max(0, p - 1));
  const stepDown = () => setActiveStep(p => Math.min(HOW_STEPS.length - 1, p + 1));

  return (
    <div className="bg-brand-light min-h-screen font-sans overflow-x-hidden selection:bg-primary/20 selection:text-primary-hover">

      {/* ── Top Navbar — sticky + transparent with scroll blur ─── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-white/60 backdrop-blur-xl shadow-md border-b border-white/40'
          : 'bg-white/20 backdrop-blur-md border-b border-white/10'
        }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white shadow-md shadow-primary/20">
              <Activity className="w-5 h-5 animate-pulse-subtle" />
            </div>
            <span className="font-display font-extrabold text-2xl tracking-tight text-brand-dark">
              Clin<span className="text-primary">Query</span>
            </span>
          </div>

          {/* Desktop Nav Links (kept in center on laptop mode) */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How it works</a>
            <a href="#doctors" className="hover:text-primary transition-colors">For Doctors</a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => openAuth('signup')}
              className="bg-primary hover:bg-primary-hover text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-primary/10 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              Get started
            </button>

            {/* Hamburger Menu Button (only visible in mobile responsive mode) */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2.5 rounded-xl border border-slate-200 bg-white/40 hover:bg-white/80 transition-all cursor-pointer flex items-center justify-center text-slate-700 md:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Dropdown Menu for Nav Links */}
        {menuOpen && (
          <div className="absolute top-20 right-6 w-56 bg-white/80 backdrop-blur-xl border border-white/40 rounded-2xl shadow-xl z-50 p-4 flex flex-col gap-3 animate-fade-in">
            <a href="#features" onClick={() => setMenuOpen(false)} className="px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-primary/10 hover:text-primary rounded-xl transition-all">Features</a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-primary/10 hover:text-primary rounded-xl transition-all">How it works</a>
            <a href="#doctors" onClick={() => setMenuOpen(false)} className="px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-primary/10 hover:text-primary rounded-xl transition-all">For Doctors</a>
          </div>
        )}
      </header>

      {/* ── Hero Section ────────────────────────────────────────────── */}
      {/* pt-24 to offset the fixed navbar height */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 flex flex-col items-start gap-6 animate-slide-up">

          {/* Badge — describes the full product */}
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary-bg text-primary text-xs font-bold border border-primary/10">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>
            AI-powered analysis for any medical report
          </div>

          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-brand-dark tracking-tight leading-[1.1]">
            Understand <br />your medical reports. <br />
            <span className="text-primary relative inline-block">
              In your language.
              <span className="absolute bottom-1 left-0 w-full h-2 bg-primary/15 -z-10 rounded"></span>
            </span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-xl leading-relaxed">
            Stop Googling symptoms. ClinQuery reads your lab results, imaging reports, and clinical notes — then explains what they mean, flagging what matters, in plain language.
          </p>

          <div className="flex flex-wrap gap-3 pt-2 w-full sm:w-auto">
            <button
              onClick={() => openAuth('signup')}
              className="bg-primary hover:bg-primary-hover text-white font-bold text-sm py-2.5 px-6 rounded-xl shadow-md shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer w-full sm:w-auto text-center"
            >
              Upload your first report
            </button>
            <a
              href="#how-it-works"
              className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm py-2.5 px-6 rounded-xl transition-all hover:-translate-y-0.5 active:translate-y-0 text-center w-full sm:w-auto"
            >
              See how it works
            </a>
          </div>

          {/* Social Proof */}
          <div className="flex items-center gap-3 mt-4">
            <div className="flex -space-x-2.5">
              <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="user" />
              <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80" alt="user" />
              <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="user" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-500">
              <span className="text-brand-dark font-bold">5,000+</span> reports analyzed this month
            </span>
          </div>
        </div>

        {/* ── Hero Mockup Card ─────────────────────────────────────── */}
        <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-slate-100/80 border border-slate-100 p-6 animate-fade-in">

            {/* Tab controls: Spanish & English with double sided arrow */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowTranslated(false)}
                  className={`py-1 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${!showTranslated ? 'bg-primary/10 text-primary' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Spanish
                </button>
                <span className="text-slate-400 select-none flex items-center">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                </span>
                <button
                  onClick={() => setShowTranslated(true)}
                  className={`py-1 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${showTranslated ? 'bg-primary/10 text-primary' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  English
                </button>
              </div>
              <span className="text-[10px] font-semibold text-slate-400 truncate max-w-[150px]">{tab.file}</span>
            </div>

            {/* Report text / AI Summary — animated */}
            <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-4 mb-4" style={fadeStyle}>
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-[10px] font-extrabold tracking-wider uppercase ${showTranslated ? 'text-primary' : 'text-amber-600'}`}>
                  {content.sectionLabel}
                </span>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500">
                  {content.langBadge}
                </span>
              </div>
              <p className={`text-xs font-medium leading-relaxed ${showTranslated ? 'text-slate-700' : 'text-slate-600 font-mono'}`}>
                {content.text}
              </p>
            </div>

            {/* Metrics — locked height layout */}
            <div 
              className={`space-y-2 mb-4 transition-all duration-300 ${
                showTranslated ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
              style={{
                ...fadeStyle,
                opacity: showTranslated ? (fading ? 0 : 1) : 0
              }}
            >
              <div className={`flex items-center justify-between p-3 rounded-xl ${tab.translated.m1.rose ? 'bg-rose-50/30 border border-rose-100' : 'bg-emerald-50/30 border border-emerald-100'}`}>
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${tab.translated.m1.rose ? 'bg-rose-500' : 'bg-emerald-500'}`}></span>
                  <span className="text-xs font-bold text-slate-800">{tab.translated.m1.label}</span>
                </div>
                <span className={`text-xs font-extrabold py-0.5 px-2 rounded ${tab.translated.m1.rose ? 'text-rose-600 bg-rose-100/50' : 'text-emerald-600 bg-emerald-100/50'}`}>
                  {tab.translated.m1.value}
                </span>
              </div>
              <div className={`flex items-center justify-between p-3 rounded-xl ${tab.translated.m2.rose ? 'bg-rose-50/30 border border-rose-100' : 'bg-emerald-50/30 border border-emerald-100'}`}>
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${tab.translated.m2.rose ? 'bg-rose-500' : 'bg-emerald-500'}`}></span>
                  <span className="text-xs font-bold text-slate-800">{tab.translated.m2.label}</span>
                </div>
                <span className={`text-xs font-extrabold py-0.5 px-2 rounded ${tab.translated.m2.rose ? 'text-rose-600 bg-rose-100/50' : 'text-emerald-600 bg-emerald-100/50'}`}>
                  {tab.translated.m2.value}
                </span>
              </div>
            </div>

            {/* Steps — locked height layout */}
            <div 
              className={`border-t border-slate-100 pt-4 transition-all duration-300 ${
                showTranslated ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
              style={{
                ...fadeStyle,
                opacity: showTranslated ? (fading ? 0 : 1) : 0
              }}
            >
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-2">Suggested Next Steps</span>
              <ul className="text-[11px] font-medium text-slate-600 space-y-1.5">
                {tab.translated.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features Section ─────────────────────────────────────────── */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-dark mb-4">Health clarity for everyone</h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            We combine state-of-the-art AI with medical knowledge to give you the context you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="feat-card">
                <div className="feat-icon-wrap">
                  <div className="feat-icon-box">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="feat-card-title">{feat.title}</h3>
                <p className="feat-card-desc">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── How It Works — redesigned ────────────────────────────────── */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-dark leading-snug mb-3">
              Simple as 1, 2, 3... and 4.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Designed for patients, not experts — go from raw lab report to actionable insights in under a minute.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* ── Left: Step selector ───────────────────────────────── */}
            <div className="lg:col-span-5 flex flex-col items-stretch gap-3 order-2 lg:order-1">

              {/* Up button */}
              <button
                onClick={stepUp}
                disabled={activeStep === 0}
                className="hw-nav-btn"
                aria-label="Previous step"
              >
                <ChevronUp className="w-5 h-5" />
              </button>

              {/* Step cards */}
              {HOW_STEPS.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={step.num}
                    onClick={() => setActiveStep(idx)}
                    className={`hw-step-card ${isActive ? 'hw-step-card--active' : ''}`}
                  >
                    {/* Number badge */}
                    <div className={`hw-step-num ${isActive ? 'hw-step-num--active' : ''}`}>
                      {String(step.num).padStart(2, '0')}
                    </div>

                    <div className="hw-step-body">
                      <span className="hw-step-title">{step.title}</span>
                      {isActive && (
                        <p className="hw-step-detail">{step.detail}</p>
                      )}
                    </div>

                    {/* Active indicator */}
                    {isActive && (
                      <div className="hw-step-arrow">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                  </button>
                );
              })}

              {/* Down button */}
              <button
                onClick={stepDown}
                disabled={activeStep === HOW_STEPS.length - 1}
                className="hw-nav-btn"
                aria-label="Next step"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>

            {/* ── Right: Real Mockup computer / mobile for How It Works ─── */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end w-full order-1 lg:order-2">
              {/* Desktop Computer Mockup */}
              <div className="hidden lg:block w-full max-w-[560px]">
                <div className="relative w-full aspect-[16/10] drop-shadow-2xl">
                  <svg className="w-full h-full select-none pointer-events-none" viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="50" y="20" width="700" height="440" rx="16" fill="#1e1e24" stroke="#2e2e38" strokeWidth="4" />
                    <rect x="62" y="32" width="676" height="416" fill="#000000" />
                    <circle cx="400" cy="26" r="3" fill="#0d0d0d" />
                    <circle cx="400" cy="26" r="1" fill="#4f4f4f" />
                    <path d="M50 460h700v8H50z" fill="#2d2d34" />
                    <path d="M10 468h780c10 0 10 16 0 16H10c-10 0-10-16 0-16z" fill="#d1d5db" />
                    <path d="M10 468h780" stroke="#f3f4f6" strokeWidth="2" />
                    <rect x="340" y="472" width="120" height="10" rx="3" fill="#9ca3af" opacity="0.6" />
                  </svg>
                  {/* Screen Content */}
                  <div className="absolute top-[6.4%] left-[7.75%] w-[84.5%] h-[83.2%] bg-black overflow-hidden rounded-sm">
                    {HOW_STEPS.map((step, idx) => (
                      <img
                        key={idx}
                        src={step.img}
                        alt={step.title}
                        className="absolute inset-0 w-full h-full object-cover object-left-top"
                        style={{
                          opacity: activeStep === idx ? 1 : 0,
                          transform: activeStep === idx ? 'scale(1)' : 'scale(1.03)',
                          transition: 'opacity 0.45s ease, transform 0.45s ease',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Mockup for Smaller Screens */}
              <div className="block lg:hidden w-full max-w-[280px]">
                <div className="relative w-full aspect-[9/18] drop-shadow-2xl">
                  <svg className="w-full h-full select-none pointer-events-none" viewBox="0 0 320 640" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="10" y="10" width="300" height="620" rx="36" fill="#1e1e24" stroke="#2e2e38" strokeWidth="6" />
                    <rect x="18" y="18" width="284" height="604" rx="28" fill="#000000" />
                    <rect x="100" y="28" width="120" height="24" rx="12" fill="#0d0d0d" />
                    <circle cx="120" cy="40" r="4.5" fill="#1a1a1a" />
                    <circle cx="195" cy="40" r="3" fill="#1a1a1a" />
                  </svg>
                  {/* Screen Content */}
                  <div className="absolute top-[2.81%] left-[5.625%] w-[88.75%] h-[94.37%] bg-black overflow-hidden rounded-[24px]">
                    {HOW_STEPS.map((step, idx) => (
                      <img
                        key={idx}
                        src={step.img}
                        alt={step.title}
                        className="absolute inset-0 w-full h-full object-cover object-center"
                        style={{
                          opacity: activeStep === idx ? 1 : 0,
                          transform: activeStep === idx ? 'scale(1)' : 'scale(1.03)',
                          transition: 'opacity 0.45s ease, transform 0.45s ease',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── For Doctors ─────────────────────────────────────────────── */}
      <section id="doctors" className="max-w-7xl mx-auto px-6 py-20">
        <div className="w-full bg-white rounded-[2.5rem] border border-slate-150 p-8 md:p-14 text-brand-dark grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none"></div>

          <div className="lg:col-span-7 flex flex-col items-start gap-6 relative z-10">
            <span className="text-[10px] font-extrabold tracking-wider bg-primary-bg text-primary border border-primary/25 py-1 px-3.5 rounded-full uppercase">
              For Medical Professionals
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
              Better communication, <br />better outcomes.
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-lg">
              ClinQuery isn't just for patients. We help doctors save time by providing patients with clear context before they even enter the exam room.
            </p>

            <ul className="space-y-3 pt-2 text-xs sm:text-sm font-semibold text-slate-600">
              {[
                'HIPAA-compliant sharing mechanisms',
                'Automated translation for diverse patient bases',
                'Concise summaries for rapid review',
                'Enhanced patient engagement tools',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary-bg flex items-center justify-center text-primary border border-primary/15">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => navigate('/dashboard')}
              className="mt-4 bg-primary hover:bg-primary-hover text-white font-bold text-xs sm:text-sm py-3.5 px-6 rounded-xl transition-all shadow-lg shadow-primary/15 hover:shadow-primary/25 hover:-translate-y-0.5 cursor-pointer"
            >
              Contact for Clinical Access
            </button>
          </div>

          <div className="lg:col-span-5 w-full flex justify-center relative z-10">
            <div className="w-full max-w-sm rounded-3xl border border-slate-150 bg-slate-50/50 p-8 flex flex-col items-center text-center shadow-md relative">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20 mb-6 relative">
                <Activity className="w-10 h-10 animate-pulse-subtle" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white"></div>
              </div>
              <span className="text-[9px] font-extrabold text-primary uppercase tracking-widest border border-primary/20 py-0.5 px-2.5 rounded-full mb-3 bg-primary/5">
                SECURE PHYSICIAN PORTAL ACCESS
              </span>
              <h3 className="font-display font-bold text-base text-brand-dark mb-2">Integrate directly in clinic</h3>
              <p className="text-[11px] text-slate-500 leading-normal max-w-xs mb-4 font-medium">
                Access verified clinical timeline structures of patient records under explicit encryption authorization keys.
              </p>
              <span className="text-xs font-bold text-slate-500 bg-white border border-slate-200 py-1.5 px-4 rounded-xl inline-block shadow-sm">
                COMING Q4 2026
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer Callout ──────────────────────────────────────────── */}
      <section className="py-16 text-brand-dark text-center">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center gap-5">
          <h2 className="font-display font-black text-3xl sm:text-4xl leading-tight max-w-xl">
            Ready to take control of your health data?
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-lg leading-relaxed mb-2 font-semibold">
            Join thousands of patients who are getting clear answers today. Free to start, cancel anytime.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center w-full max-w-md">
            <button
              onClick={() => openAuth('signup')}
              className="bg-primary hover:bg-primary-hover text-white font-bold text-sm py-2.5 px-6 rounded-xl shadow-md shadow-primary/15 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer w-full sm:w-auto text-center"
            >
              Upload my first report
            </button>
            <button
              onClick={() => openAuth('signup')}
              className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm py-2.5 px-6 rounded-xl transition-all hover:-translate-y-0.5 active:translate-y-0 w-full sm:w-auto text-center cursor-pointer"
            >
              Get started free
            </button>
          </div>
          <span className="text-xs font-medium text-slate-400">No credit card required for your first report analysis.</span>
        </div>
      </section>

      {/* ── Main Footer ─────────────────────────────────────────────── */}
      <footer className="bg-transparent py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 items-start mb-12">
          <div className="lg:col-span-2 flex flex-col items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white shadow-md shadow-primary/20">
                <Activity className="w-4 h-4" />
              </div>
              <span className="font-display font-extrabold text-xl text-brand-dark tracking-tight">
                Clin<span className="text-primary">Query</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              AI-powered medical report analysis and clinical finding interpretation for health clarity and peace of mind.
            </p>
            <p className="text-xs text-slate-400 font-medium mt-1">
              © {new Date().getFullYear()} ClinQuery. All rights reserved.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm text-brand-dark mb-4">Product</h4>
            <ul className="space-y-2.5 text-xs text-slate-500 font-medium">
              <li><Link to="/features" className="hover:text-primary transition-colors">Features</Link></li>
              <li><Link to="/multilingual" className="hover:text-primary transition-colors">Multilingual</Link></li>
              <li><Link to="/security" className="hover:text-primary transition-colors">Security</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm text-brand-dark mb-4">Company</h4>
            <ul className="space-y-2.5 text-xs text-slate-500 font-medium">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><a href="#doctors" className="hover:text-primary transition-colors">For Doctors</a></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm text-brand-dark mb-4">Legal</h4>
            <ul className="space-y-2.5 text-xs text-slate-500 font-medium">
              <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link to="/cookie-policy" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
      </footer>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} initialPanel={authPanel} />
    </div>
  );
};

export default Landing;
