import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReports } from '../context/ReportContext';
import {
  Search,
  FileText,
  Image as ImageIcon,
  Plus,
  Calendar,
  Globe,
  Download,
  Eye,
  MoreVertical,
  FolderOpen,
} from 'lucide-react';

/* ── Placeholder preview for each report type ───────────────────── */
const DocPreview = ({ title, date }) => (
  <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center gap-2 p-4 select-none">
    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center border border-slate-200">
      <FileText className="w-5 h-5 text-slate-400" />
    </div>
    <p className="text-[10px] font-bold text-slate-500 text-center truncate w-full max-w-[120px]">{title}</p>
    <p className="text-[9px] text-slate-400">{date}</p>
  </div>
);

const ImgPreview = ({ title, date }) => (
  <div className="w-full h-full bg-gradient-to-br from-primary/5 to-primary/10 flex flex-col items-center justify-center gap-2 p-4 select-none">
    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center border border-primary/15">
      <ImageIcon className="w-5 h-5 text-primary/60" />
    </div>
    <p className="text-[10px] font-bold text-slate-500 text-center truncate w-full max-w-[120px]">{title}</p>
    <p className="text-[9px] text-slate-400">{date}</p>
  </div>
);

const Reports = () => {
  const { reports } = useReports();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  const filtered = reports.filter(r =>
    r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.date.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl text-brand-dark tracking-tight">Reports</h1>
          <p className="text-slate-500 text-sm mt-0.5">Your original uploaded medical documents in raw form</p>
        </div>
        <button
          onClick={() => navigate('/dashboard/upload')}
          className="inline-flex items-center justify-center gap-2 py-2 px-4 bg-primary hover:bg-primary-hover text-white font-semibold text-xs rounded-lg shadow-sm shadow-primary/15 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Upload Report</span>
        </button>
      </div>

      {/* Search bar */}
      <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by report name or date..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl text-xs font-medium outline-none transition-all"
          />
        </div>
        {/* View toggle */}
        <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              viewMode === 'grid' ? 'bg-white text-brand-dark shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Grid
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              viewMode === 'list' ? 'bg-white text-brand-dark shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            List
          </button>
        </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center shadow-sm">
          <FolderOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="font-display font-bold text-base text-brand-dark mb-1">No reports found</h3>
          <p className="text-xs text-slate-500 leading-normal mb-6">
            Try adjusting your search, or upload a new medical report.
          </p>
          <button
            onClick={() => setSearchTerm('')}
            className="py-2 px-5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      )}

      {/* Grid view */}
      {filtered.length > 0 && viewMode === 'grid' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map(report => (
            <div
              key={report.id}
              className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 overflow-hidden flex flex-col"
            >
              {/* Document preview area */}
              <div className="aspect-[3/4] relative overflow-hidden border-b border-slate-100">
                {report.type === 'image'
                  ? <ImgPreview title={report.title} date={report.date} />
                  : <DocPreview title={report.title} date={report.date} />
                }

                {/* Hover overlay actions */}
                <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => navigate(`/dashboard/report/${report.id}`)}
                    title="View Analysis"
                    className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-brand-dark hover:bg-white transition-colors cursor-pointer shadow"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button
                    title="Download"
                    className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-brand-dark hover:bg-white transition-colors cursor-pointer shadow"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Status pill */}
                <div className={`absolute top-2 left-2 text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${
                  report.status === 'Analysed'
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                    : report.status === 'Processing'
                    ? 'bg-amber-50 text-amber-600 border-amber-100'
                    : 'bg-rose-50 text-rose-500 border-rose-100'
                }`}>
                  {report.status}
                </div>
              </div>

              {/* Card footer */}
              <div className="p-3 flex flex-col gap-1 flex-1">
                <p className="font-display font-bold text-xs text-brand-dark truncate group-hover:text-primary transition-colors">
                  {report.title}
                </p>
                <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium">
                  <Calendar className="w-3 h-3 shrink-0" />
                  <span>{report.date}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium mt-0.5">
                  <Globe className="w-3 h-3 shrink-0" />
                  <span>{report.lang}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List view */}
      {filtered.length > 0 && viewMode === 'list' && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-5 py-3 border-b border-slate-50 bg-slate-50/50">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Type</span>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Report Name</span>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Date</span>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Status</span>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider"></span>
          </div>
          {filtered.map((report, idx) => (
            <div
              key={report.id}
              className={`grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-5 py-3.5 items-center hover:bg-slate-50/50 transition-colors cursor-pointer ${
                idx < filtered.length - 1 ? 'border-b border-slate-50' : ''
              }`}
              onClick={() => navigate(`/dashboard/report/${report.id}`)}
            >
              {/* Icon */}
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                report.type === 'image'
                  ? 'bg-primary/10 text-primary border border-primary/10'
                  : 'bg-slate-100 text-slate-500 border border-slate-200'
              }`}>
                {report.type === 'image'
                  ? <ImageIcon className="w-3.5 h-3.5" />
                  : <FileText className="w-3.5 h-3.5" />
                }
              </div>
              {/* Name */}
              <p className="font-display font-bold text-xs text-brand-dark truncate">{report.title}</p>
              {/* Date */}
              <span className="text-[10px] text-slate-500 font-medium whitespace-nowrap">{report.date}</span>
              {/* Status */}
              <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border whitespace-nowrap ${
                report.status === 'Analysed'
                  ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                  : report.status === 'Processing'
                  ? 'bg-amber-50 text-amber-600 border-amber-100'
                  : 'bg-rose-50 text-rose-500 border-rose-100'
              }`}>
                {report.status}
              </span>
              {/* Actions placeholder / alignment */}
              <div className="w-6" />
            </div>
          ))}
        </div>
      )}

      {/* Count footer */}
      {filtered.length > 0 && (
        <p className="text-xs font-semibold text-slate-400 text-center">
          Showing <span className="text-brand-dark font-bold">{filtered.length}</span> report{filtered.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
};

export default Reports;
