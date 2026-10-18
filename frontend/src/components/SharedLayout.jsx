import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Clock } from 'lucide-react';
import { useReports } from '../context/ReportContext';

const SharedLayout = ({ children }) => {
  const { currentProfile } = useReports();
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 45, seconds: 12 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return { hours: 0, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (t) => {
    const h = String(t.hours).padStart(2, '0');
    const m = String(t.minutes).padStart(2, '0');
    const s = String(t.seconds).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  return (
    <div className="min-h-screen bg-brand-light flex flex-col font-sans">
      {/* Shared Nav Bar */}
      <header className="bg-white border-b border-slate-100 py-4 px-8 sticky top-0 z-50 shadow-sm flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white shadow-md shadow-primary/20">
            <Activity className="w-5 h-5 animate-pulse-subtle" />
          </div>
          <span className="font-display font-extrabold text-xl tracking-tight text-brand-dark">
            Clin<span className="text-primary">Query</span>
          </span>
        </Link>

        <h1 className="text-slate-700 font-semibold text-sm md:text-base">
          Medical history of <span className="text-brand-dark font-bold">{currentProfile.name}</span>
        </h1>

        <div className="flex items-center gap-2 bg-sky-50 border border-sky-100 text-sky-700 py-1.5 px-4 rounded-xl text-xs md:text-sm font-semibold select-none shadow-sm">
          <Clock className="w-4 h-4 text-sky-500 animate-pulse" />
          <span>Access expires in {formatTime(timeLeft)}</span>
        </div>
      </header>

      {/* Content area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-10 md:px-8 animate-fade-in">
        {children}
      </main>

      {/* Shared footer */}
      <footer className="py-6 border-t border-slate-100 bg-white text-center text-slate-400 text-xs mt-12 flex flex-col items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          <Activity className="w-4 h-4" />
        </div>
        <p>© 2026 ClinQuery. Secure medical data management.</p>
      </footer>
    </div>
  );
};

export default SharedLayout;
