import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useReports } from '../context/ReportContext';
import {
  Activity,
  CheckCircle2,
  FileText,
  Dna,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Stethoscope,
  Eye,
  X,
} from 'lucide-react';

/* ── Report source modal ──────────────────────────────────────────── */
const SourceModal = ({ entry, onClose }) => {
  if (!entry) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 animate-fade-in">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary-bg flex items-center justify-center text-primary">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-bold text-sm text-brand-dark">{entry.category}</p>
              <p className="text-[10px] text-slate-500">{entry.date} · Original Source</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-3">
          <p className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">
            Raw Report Excerpt
          </p>
          {entry.findings.map((f, i) => (
            <div key={i} className="text-xs text-slate-600 leading-relaxed border-b border-slate-100 pb-3 last:border-0 last:pb-0">
              <span className="font-bold text-slate-700">{f.label}: </span>
              {f.text}
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-[10px] text-slate-400 font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-primary" />
          Read-only access granted by patient · ClinQuery Secure Link
        </div>
      </div>
    </div>
  );
};

/* ── Main Component ───────────────────────────────────────────────── */
const DoctorTimeline = () => {
  const { linkId } = useParams();
  const { sharingLinks, currentProfile } = useReports();
  const navigate = useNavigate();
  const [expandedIdx, setExpandedIdx] = useState(null);
  const [sourceModal, setSourceModal] = useState(null);

  const linkObj = sharingLinks.find(link => link.id === linkId);

  useEffect(() => {
    if (!linkObj || !linkObj.isActive) {
      navigate('/shared/expired', { replace: true });
    }
  }, [linkObj, navigate]);

  if (!linkObj || !linkObj.isActive) return null;

  /* ── Report data (reports only — no chat history) ─────────────── */
  const reports = [
    {
      date: 'Oct 24, 2023',
      category: 'MRI SCAN',
      icon: Activity,
      color: 'text-sky-500 bg-sky-50 border-sky-100',
      accentColor: 'bg-sky-500',
      summary: 'Mild L4-L5 disc protrusion, soft tissue unremarkable.',
      findings: [
        {
          label: 'LUMBAR SPINE',
          status: 'borderline',
          badgeStyle: 'bg-amber-50 text-amber-600 border-amber-100',
          text: 'Mild disc protrusion at L4-L5 level with slight encroachment on the left exiting nerve root. No significant spinal stenosis noted.',
        },
        {
          label: 'SOFT TISSUE',
          status: 'normal',
          badgeStyle: 'bg-emerald-50 text-emerald-600 border-emerald-100',
          text: 'Paraspinal soft tissues are unremarkable. Signal intensity of the vertebral bodies is within normal physiological limits.',
        },
      ],
    },
    {
      date: 'Sep 12, 2023',
      category: 'BLOOD PANEL',
      icon: FileText,
      color: 'text-emerald-500 bg-emerald-50 border-emerald-100',
      accentColor: 'bg-emerald-500',
      summary: 'Elevated WBC count; glucose metabolism within normal range.',
      findings: [
        {
          label: 'HEMATOLOGY',
          status: 'abnormal',
          badgeStyle: 'bg-rose-50 text-rose-600 border-rose-100',
          text: 'WBC count is elevated (14.2 × 10⁹/L), suggesting active inflammatory response or secondary infection. Neutrophilia present.',
        },
        {
          label: 'GLUCOSE METABOLISM',
          status: 'normal',
          badgeStyle: 'bg-emerald-50 text-emerald-600 border-emerald-100',
          text: 'HbA1c at 5.4%. Fasting blood glucose within optimal range. No indicators of insulin resistance.',
        },
      ],
    },
    {
      date: 'Aug 05, 2023',
      category: 'GENETIC SCREENING',
      icon: Dna,
      color: 'text-purple-500 bg-purple-50 border-purple-100',
      accentColor: 'bg-purple-500',
      summary: 'No BRCA1/2 variants; CYP2D6 intermediate metabolizer status.',
      findings: [
        {
          label: 'BRCA1/2',
          status: 'normal',
          badgeStyle: 'bg-emerald-50 text-emerald-600 border-emerald-100',
          text: 'No pathogenic variants identified in BRCA1 or BRCA2 genes. Low hereditary risk for associated carcinomas.',
        },
        {
          label: 'PHARMACOGENOMICS',
          status: 'borderline',
          badgeStyle: 'bg-amber-50 text-amber-600 border-amber-100',
          text: 'CYP2D6 intermediate metabolizer status. Recommend dose adjustment for specific cardiovascular medications if prescribed.',
        },
      ],
    },
  ];

  const toggleExpand = (idx) => setExpandedIdx(prev => prev === idx ? null : idx);

  const statusIcon = (status) => {
    if (status === 'normal')    return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />;
    if (status === 'borderline') return <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />;
    return <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />;
  };

  return (
    <>
      {sourceModal && <SourceModal entry={sourceModal} onClose={() => setSourceModal(null)} />}

      <div className="space-y-10 py-6">

        {/* ── Page header ──────────────────────────────────────── */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 py-1 px-3 bg-sky-50 border border-sky-100 text-sky-700 rounded-full text-[10px] font-extrabold tracking-wider uppercase select-none shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5" />
            Read-Only Professional Access · Reports Only
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-brand-dark tracking-tight leading-tight">
            Clinical History Timeline
          </h2>
          <div className="flex items-center justify-center gap-2 text-slate-500 text-xs sm:text-sm font-semibold">
            <Stethoscope className="w-4 h-4 text-primary" />
            <span>Patient: <span className="text-brand-dark font-bold">{currentProfile.name}</span></span>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed max-w-md mx-auto">
            Chronological view of uploaded medical reports with AI-extracted findings. Chat history is not accessible through this link.
          </p>
        </div>

        {/* ── Patient summary card ─────────────────────────────── */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
          <img
            src={currentProfile.avatar}
            alt={currentProfile.name}
            className="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-md ring-1 ring-slate-200 shrink-0"
          />
          <div className="min-w-0">
            <p className="font-display font-bold text-base text-brand-dark">{currentProfile.name}</p>
            <p className="text-xs text-slate-500 mt-0.5">{currentProfile.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="inline-flex items-center gap-1 py-0.5 px-2 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-lg text-[10px] font-extrabold">
                <CheckCircle2 className="w-3 h-3" /> {reports.length} Reports Shared
              </span>
              <span className="inline-flex items-center gap-1 py-0.5 px-2 bg-sky-50 border border-sky-100 text-sky-600 rounded-lg text-[10px] font-extrabold">
                <ShieldCheck className="w-3 h-3" /> Verified Access
              </span>
            </div>
          </div>
        </div>

        {/* ── Timeline ─────────────────────────────────────────── */}
        <div className="max-w-3xl mx-auto space-y-4">
          {reports.map((entry, index) => {
            const EntryIcon = entry.icon;
            const isExpanded = expandedIdx === index;

            return (
              <div
                key={index}
                className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Collapsed header — always visible */}
                <button
                  onClick={() => toggleExpand(index)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 ${entry.color}`}>
                      <EntryIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-display font-bold text-sm text-brand-dark">{entry.category}</p>
                        <span className="text-[10px] font-bold text-slate-400">{entry.date}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{entry.summary}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 ml-4">
                    {/* Mini status dots */}
                    <div className="hidden sm:flex items-center gap-1">
                      {entry.findings.map((f, i) => (
                        <span
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            f.status === 'normal' ? 'bg-emerald-400' :
                            f.status === 'borderline' ? 'bg-amber-400' : 'bg-rose-400'
                          }`}
                        />
                      ))}
                    </div>
                    {isExpanded
                      ? <ChevronUp className="w-4 h-4 text-slate-400" />
                      : <ChevronDown className="w-4 h-4 text-slate-400" />
                    }
                  </div>
                </button>

                {/* Expanded findings */}
                {isExpanded && (
                  <div className="border-t border-slate-50 px-5 pb-5 pt-4 space-y-4 animate-fade-in">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                        <Activity className="w-4 h-4 text-primary" />
                        AI Clinical Interpretation
                      </div>
                      <button
                        onClick={() => setSourceModal(entry)}
                        className="inline-flex items-center gap-1.5 text-[11px] font-bold text-primary hover:text-primary-hover transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View Source Report
                      </button>
                    </div>

                    <div className="space-y-3">
                      {entry.findings.map((finding, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-50/70 border border-slate-100 rounded-2xl p-4"
                        >
                          <div className="flex items-center gap-2 mb-2">
                            {statusIcon(finding.status)}
                            <span className="text-xs font-extrabold text-slate-700 tracking-wide">{finding.label}</span>
                            <span className={`py-0.5 px-2 rounded-lg text-[9px] font-extrabold border select-none ${finding.badgeStyle}`}>
                              {finding.status}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed">{finding.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ── Advisory card ──────────────────────────────────── */}
        <div className="max-w-3xl mx-auto p-5 bg-sky-50/40 border border-sky-100 rounded-3xl flex gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-600 shrink-0">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div className="space-y-2 text-xs">
            <p className="font-display font-bold text-slate-800">Clinical Advisory</p>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              This timeline displays AI-assisted interpretation of patient-uploaded medical records (reports only).
              Chat conversations with the AI assistant are not included in this shared access.
              These summaries are intended to assist clinical review and should not replace professional medical judgment.
            </p>
            <div className="flex items-center gap-1.5 text-primary">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-[10px] font-extrabold uppercase tracking-widest">ClinQuery Verified · Reports Only Access</span>
            </div>
          </div>
        </div>

      </div>
    </>
  );
};

export default DoctorTimeline;
