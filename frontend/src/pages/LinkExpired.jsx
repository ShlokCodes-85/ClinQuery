import { useNavigate } from 'react-router-dom';
import { 
  Activity, 
  ShieldAlert, 
  Info, 
  ArrowLeft 
} from 'lucide-react';

const LinkExpired = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-tr from-sky-50 via-teal-50/20 to-emerald-50/30 flex flex-col justify-between items-center p-6 font-sans">
      
      {/* Top logo block */}
      <div className="pt-8">
        <div className="flex items-center gap-2 select-none">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white shadow-md shadow-primary/25">
            <Activity className="w-5 h-5 animate-pulse-subtle" />
          </div>
          <span className="font-display font-extrabold text-xl text-brand-dark tracking-tight">
            Clin<span className="text-primary">Query</span>
          </span>
        </div>
      </div>

      {/* Main Expired Notice card (Page 4 design structure) */}
      <div className="w-full max-w-lg bg-white rounded-[2.5rem] border border-slate-100 p-8 md:p-12 shadow-xl shadow-slate-200/50 text-center space-y-8 animate-slide-up">
        
        {/* Shield icon placeholder */}
        <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-150 flex items-center justify-center text-slate-400 mx-auto shadow-sm relative">
          <ShieldAlert className="w-10 h-10 text-sky-400" />
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-rose-500 rounded-full border-2 border-white flex items-center justify-center text-white font-extrabold text-[10px]">
            !
          </div>
        </div>

        {/* Text descriptions */}
        <div className="space-y-3">
          <h1 className="font-display font-black text-2xl md:text-3xl text-brand-dark tracking-tight">
            This link has expired
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold px-2">
            The patient has revoked access or the link duration has ended. Access to these medical records is no longer permitted through this specific URL.
          </p>
        </div>

        {/* Informative Alert box */}
        <div className="p-4 bg-sky-50/30 border border-sky-100 rounded-2xl flex gap-3 text-left text-xs leading-relaxed text-sky-800">
          <Info className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
          <p className="font-semibold text-sky-700">
            If clinical review is still required for this patient, please request a new secure link directly from the patient.
          </p>
        </div>

        {/* Demo navigation fallback button */}
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 py-3 px-6 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs rounded-xl transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

      </div>

      {/* Security note footer (Page 4 footer) */}
      <div className="pb-8 text-center space-y-2 select-none max-w-sm px-4">
        <p className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
          Secure Clinical Viewer
        </p>
        <p className="text-[9px] text-slate-400 font-semibold leading-normal">
          All ClinQuery sharing links are temporary and encrypted. Once access is expired or revoked, no further data retrieval is possible.
        </p>
      </div>

    </div>
  );
};

export default LinkExpired;
