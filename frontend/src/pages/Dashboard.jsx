import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReports } from '../context/ReportContext';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  Plus, 
  MoreVertical, 
  FileText, 
  Image, 
  CheckCircle2, 
  AlertCircle, 
  Loader2,
  Calendar,
  Globe
} from 'lucide-react';

const Dashboard = () => {
  const { reports } = useReports();
  const navigate = useNavigate();

  // Search, filter, and sort states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [toast, setToast] = useState(null); // { msg, type: 'warn'|'error' }

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const reportsPerPage = 8;

  // Filter reports
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          report.date.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || report.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Sort reports
  const sortedReports = [...filteredReports].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.date) - new Date(a.date);
    }
    if (sortBy === 'oldest') {
      return new Date(a.date) - new Date(b.date);
    }
    if (sortBy === 'alphabetical') {
      return a.title.localeCompare(b.title);
    }
    return 0;
  });

  // Paginated reports
  const indexOfLastReport = currentPage * reportsPerPage;
  const indexOfFirstReport = indexOfLastReport - reportsPerPage;
  const currentReports = sortedReports.slice(indexOfFirstReport, indexOfLastReport);
  const totalPages = Math.ceil(sortedReports.length / reportsPerPage);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const showToast = (msg, type = 'warn') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleReportClick = (report) => {
    if (report.status === 'Processing') {
      showToast('This report is still being analyzed by ClinQuery AI. Check back in a moment.', 'warn');
      return;
    }
    if (report.status === 'Failed') {
      showToast('Analysis failed. Please re-upload a clearer document or photo.', 'error');
      return;
    }
    if (report.id === 'blood-panel-1') {
      navigate(`/dashboard/report/${report.id}`);
    } else if (report.id === 'urine-1') {
      navigate('/dashboard/report/blood-panel-1');
    } else {
      navigate('/dashboard/chat');
    }
  };

  const getStatusStyle = (status) => {
    switch(status) {
      case 'Analysed':
        return {
          bg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
          text: 'Analysed',
          icon: CheckCircle2
        };
      case 'Processing':
        return {
          bg: 'bg-amber-50 text-amber-600 border-amber-100',
          text: 'Processing',
          icon: Loader2
        };
      case 'Failed':
        return {
          bg: 'bg-rose-50 text-rose-600 border-rose-100',
          text: 'Failed',
          icon: AlertCircle
        };
      default:
        return {
          bg: 'bg-slate-50 text-slate-600 border-slate-100',
          text: 'Unknown',
          icon: AlertCircle
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Inline toast notification */}
      {toast && (
        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 py-3 px-5 rounded-2xl shadow-xl text-sm font-semibold animate-fade-in ${
          toast.type === 'error'
            ? 'bg-rose-500 text-white'
            : 'bg-amber-400 text-amber-900'
        }`}>
          <span>{toast.msg}</span>
          <button onClick={() => setToast(null)} className="ml-2 opacity-70 hover:opacity-100 text-inherit cursor-pointer font-bold">✕</button>
        </div>
      )}
      {/* Header (Page 1) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl text-brand-dark tracking-tight">Analysis</h1>
          <p className="text-slate-500 text-sm mt-0.5">AI-analyzed clinical reports and health insights</p>
        </div>
        <button
          onClick={() => navigate('/dashboard/upload')}
          className="inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-primary hover:bg-primary-hover text-white font-semibold text-sm rounded-xl shadow-md shadow-primary/15 transition-all hover:shadow-primary/25 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Upload new report</span>
        </button>
      </div>

      {/* Search & Actions Bar (Page 1 search row) */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm relative z-20">
        {/* Search input */}
        <div className="flex-1 relative">
          <Search className="w-4.5 h-4.5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search reports by name or date..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50/50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl text-sm font-medium transition-all outline-none"
          />
        </div>

        {/* Filters and Sort */}
        <div className="flex items-center gap-2">
          {/* Filter button */}
          <div className="relative">
            <button
              onClick={() => {
                setShowFilterDropdown(!showFilterDropdown);
                setShowSortDropdown(false);
              }}
              className={`inline-flex items-center gap-2 py-2.5 px-4 rounded-xl border font-semibold text-xs transition-all cursor-pointer ${
                statusFilter !== 'All' 
                  ? 'border-primary/20 bg-primary-bg text-primary' 
                  : 'border-slate-200 hover:bg-slate-50 text-slate-600'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filter{statusFilter !== 'All' ? `: ${statusFilter}` : ''}</span>
            </button>
            {showFilterDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-xl shadow-lg p-1.5 space-y-0.5 animate-fade-in">
                {['All', 'Analysed', 'Processing', 'Failed'].map((status) => (
                  <button
                    key={status}
                    onClick={() => {
                      setStatusFilter(status);
                      setShowFilterDropdown(false);
                      setCurrentPage(1);
                    }}
                    className={`w-full text-left py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                      statusFilter === status 
                        ? 'bg-primary-bg text-primary' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort button */}
          <div className="relative">
            <button
              onClick={() => {
                setShowSortDropdown(!showSortDropdown);
                setShowFilterDropdown(false);
              }}
              className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 font-semibold text-xs text-slate-600 transition-all cursor-pointer"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Sort</span>
            </button>
            {showSortDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-xl shadow-lg p-1.5 space-y-0.5 animate-fade-in">
                {[
                  { label: 'Newest Date', val: 'newest' },
                  { label: 'Oldest Date', val: 'oldest' },
                  { label: 'Alphabetical', val: 'alphabetical' }
                ].map((option) => (
                  <button
                    key={option.val}
                    onClick={() => {
                      setSortBy(option.val);
                      setShowSortDropdown(false);
                    }}
                    className={`w-full text-left py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                      sortBy === option.val 
                        ? 'bg-primary-bg text-primary' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reports Grid (Page 1 dashboard layout) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 relative z-10">
        {/* Individual Report Cards */}
        {currentReports.map((report) => {
          const statusStyle = getStatusStyle(report.status);
          const StatusIcon = statusStyle.icon;
          const FileIcon = report.type === 'image' ? Image : FileText;

          return (
            <div
              key={report.id}
              onClick={() => handleReportClick(report)}
              className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-all hover:scale-[1.01] flex flex-col justify-between gap-4 cursor-pointer relative group"
            >
              {/* Card top */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    report.status === 'Failed' 
                      ? 'bg-rose-50 text-rose-500 border border-rose-100' 
                      : report.status === 'Processing'
                      ? 'bg-amber-50 text-amber-500 border border-amber-100'
                      : 'bg-primary-bg text-primary border border-primary/10'
                  }`}>
                    <FileIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-sm text-brand-dark group-hover:text-primary transition-colors truncate">
                      {report.title}
                    </h3>
                    <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3 h-3" />
                      <span>{report.date}</span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={(e) => e.stopPropagation()}
                  className="p-1.5 text-slate-400 hover:text-brand-dark hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              {/* Card bottom badges */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-50">
                {/* Language badge */}
                <div className="inline-flex items-center gap-1 py-0.5 px-2 bg-slate-50 border border-slate-150 rounded-lg text-[10px] font-bold text-slate-500">
                  <Globe className="w-3 h-3 text-slate-400" />
                  <span>{report.lang}</span>
                </div>

                {/* Status badge */}
                <div className={`inline-flex items-center gap-1 py-0.5 px-2 border rounded-lg text-[10px] font-extrabold ${statusStyle.bg}`}>
                  <StatusIcon className={`w-3.5 h-3.5 ${report.status === 'Processing' ? 'animate-spin' : ''}`} />
                  <span>{statusStyle.text}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty states */}
      {sortedReports.length === 0 && (
        <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center max-w-md mx-auto shadow-sm">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="font-display font-bold text-base text-brand-dark mb-1">No reports found</h3>
          <p className="text-xs text-slate-500 leading-normal mb-6">
            Try adjusting your search criteria or filter, or upload a new clinical report.
          </p>
          <button 
            onClick={() => {
              setSearchTerm('');
              setStatusFilter('All');
            }}
            className="py-2.5 px-5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
          >
            Clear Search Filter
          </button>
        </div>
      )}

      {/* Pagination Footer (Page 1 footer row) */}
      {sortedReports.length > 0 && (
        <div className="flex items-center justify-between pt-6 border-t border-slate-100 text-xs font-semibold text-slate-500">
          <span>
            Showing <span className="text-brand-dark font-bold">{indexOfFirstReport + 1} - {Math.min(indexOfLastReport, sortedReports.length)}</span> of <span className="text-brand-dark font-bold">{sortedReports.length}</span> reports
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="py-1.5 px-3 border border-slate-200 hover:bg-slate-50 rounded-lg disabled:opacity-50 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`w-8 h-8 rounded-lg border transition-all cursor-pointer ${
                  currentPage === page 
                    ? 'bg-primary border-primary text-white' 
                    : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="py-1.5 px-3 border border-slate-200 hover:bg-slate-50 rounded-lg disabled:opacity-50 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
