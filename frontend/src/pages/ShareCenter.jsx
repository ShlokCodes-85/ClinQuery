import { useState } from 'react';
import { useReports } from '../context/ReportContext';
import { 
  Share2, 
  Copy, 
  Trash2, 
  Clock, 
  Lock, 
  Eye, 
  Check, 
  ShieldAlert,
  Plus
} from 'lucide-react';

const ShareCenter = () => {
  const { sharingLinks, generateShareLink, revokeShareLink } = useReports();

  // Access Link Form states
  const [duration, setDuration] = useState('24');
  const [durationUnit, setDurationUnit] = useState('Hours'); // Hours, Days
  const [copiedId, setCopiedId] = useState(null);

  // Filter links for displaying active link vs list
  const activeLink = sharingLinks.find(link => link.isActive);

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!duration || isNaN(duration) || parseInt(duration) <= 0) {
      alert("Please enter a valid numeric duration.");
      return;
    }

    generateShareLink(duration, durationUnit);
  };

  const handleCopy = (id, url) => {
    navigator.clipboard.writeText(url)
      .then(() => {
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
      })
      .catch((err) => {
        alert("Failed to copy link: " + err);
      });
  };

  const formatDate = (isoString) => {
    const d = new Date(isoString);
    return d.toLocaleDateString('en-US', { 
      month: 'short', 
      day: '2-digit', 
      year: 'numeric' 
    }) + ' — ' + d.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    }) + ' (Local Time)';
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      {/* Page Title Header (Page 2) */}
      <div className="text-center space-y-2">
        <div className="w-10 h-10 rounded-xl bg-primary-bg text-primary border border-primary/15 flex items-center justify-center mx-auto shadow-sm">
          <Share2 className="w-5 h-5" />
        </div>
        <h1 className="font-display font-extrabold text-2xl text-brand-dark tracking-tight">Share with doctor</h1>
        <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
          Grant your physician temporary, read-only access to your medical history and AI-assisted summaries.
        </p>
      </div>

      {/* Main Containers */}
      <div className="space-y-6">

        {/* 1. CURRENT ACTIVE LINK PANEL (Page 2 Top Box) */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider pb-3 border-b border-slate-50">
            <Check className="w-4 h-4 text-primary" />
            <span>Current Active Link</span>
          </div>

          {activeLink ? (
            <div className="space-y-5 animate-fade-in">
              {/* Link Input block */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-500">Secure access URL</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={activeLink.url}
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs font-semibold text-slate-600 focus:outline-none"
                  />
                  <button
                    onClick={() => handleCopy(activeLink.id, activeLink.url)}
                    className="py-3 px-5 bg-brand-dark hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-all cursor-pointer"
                  >
                    {copiedId === activeLink.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Expiry indicator bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-50/75 border border-slate-100 rounded-2xl text-xs">
                <div className="flex items-start gap-3">
                  <Clock className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-700">Link expires in {activeLink.duration} hours</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{formatDate(activeLink.expiresAt)}</p>
                  </div>
                </div>
                <span className="self-start sm:self-center py-1 px-3 bg-emerald-50 border border-emerald-100 rounded-lg text-[10px] font-extrabold text-emerald-600 tracking-wider">
                  ACTIVE
                </span>
              </div>

              {/* Revoke button */}
              <div className="flex justify-center pt-2">
                <button
                  onClick={() => revokeShareLink(activeLink.id)}
                  className="inline-flex items-center justify-center gap-2 py-2 px-4 border border-rose-100 hover:bg-rose-50 text-rose-600 hover:text-rose-700 font-bold text-xs rounded-xl transition-all cursor-pointer shadow-sm"
                >
                  <Trash2 className="w-4.5 h-4.5" />
                  <span>Revoke access immediately</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="py-6 text-center text-slate-400 text-xs font-semibold animate-fade-in">
              No active secure links. Fill out the form below to generate a new key link.
            </div>
          )}
        </div>

        {/* 2. CREATE NEW ACCESS LINK PANEL (Page 2 Bottom Box) */}
        <form 
          onSubmit={handleGenerate} 
          className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-6"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider pb-3 border-b border-slate-50">
            <Plus className="w-4 h-4 text-primary" />
            <span>Create New Access Link</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Duration Input */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500">Access Duration</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  max="168"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-20 bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl py-3 px-4 text-xs font-semibold text-center outline-none transition-all"
                />
                <select
                  value={durationUnit}
                  onChange={(e) => setDurationUnit(e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl py-3 px-4 text-xs font-semibold outline-none transition-all cursor-pointer"
                >
                  <option value="Hours">Hours</option>
                  <option value="Days">Days</option>
                </select>
              </div>
              <span className="text-[10px] text-slate-400 font-semibold italic block">Recommended: 24-48 hours</span>
            </div>

            {/* Visibility Mode */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500">Visibility Type</label>
              <div className="relative">
                <Eye className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  disabled
                  value="Read-only Access (Default)"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-xs font-semibold text-slate-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Action button */}
          <button
            type="submit"
            className="w-full py-2.5 px-5 bg-primary hover:bg-primary-hover text-white font-bold text-sm rounded-xl shadow-md shadow-primary/15 transition-all hover:shadow-primary/25 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-center"
          >
            Generate secure link
          </button>

          {/* Safety alert box (Page 2 warning alert) */}
          <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-2xl flex gap-4 text-[11px] leading-relaxed text-amber-800">
            <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-900">Security Note</p>
              <p className="font-semibold text-amber-700/95 mt-0.5">
                Once revoked, the doctor immediately loses access. You can generate multiple links, but each revocation is final and permanent for that specific URL.
              </p>
            </div>
          </div>
        </form>

      </div>

      {/* Share Features Row list (Page 2 Footer) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-100 pt-8">
        {[
          { icon: Lock, title: 'ENCRYPTED', subtitle: 'End-to-end link security' },
          { icon: Eye, title: 'READ-ONLY', subtitle: 'No downloads allowed' },
          { icon: Clock, title: 'AUTO-EXPIRE', subtitle: 'Self-destructs after time' }
        ].map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div key={idx} className="flex flex-col items-center text-center gap-1.5 p-3 rounded-2xl border border-slate-50 bg-slate-50/20">
              <Icon className="w-5 h-5 text-slate-400" />
              <p className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">{feat.title}</p>
              <p className="text-[10px] font-semibold text-slate-400">{feat.subtitle}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ShareCenter;
