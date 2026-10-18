import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReports } from '../context/ReportContext';
import { 
  UploadCloud, 
  HelpCircle, 
  ShieldCheck, 
  ArrowLeft,
  ChevronRight,
  Info
} from 'lucide-react';

const UploadReport = () => {
  const { uploadReport } = useReports();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // Wizard state
  const [selectedLang, setSelectedLang] = useState('us'); // us, es, fr, de
  const [dragActive, setDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedFileName, setUploadedFileName] = useState('');

  const languages = [
    { code: 'us', name: 'English', label: 'us English' },
    { code: 'es', name: 'Español', label: 'es Español' },
    { code: 'fr', name: 'Français', label: 'fr Français' },
    { code: 'de', name: 'Deutsch', label: 'de Deutsch' }
  ];

  // Drag handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const simulateProgress = (fileName) => {
    setIsUploading(true);
    setUploadedFileName(fileName);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            // Context call to register report
            uploadReport({ name: fileName, language: selectedLang });
            setIsUploading(false);
            // Redirect back to dashboard to watch it process
            navigate('/dashboard');
          }, 600);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      simulateProgress(file.name);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      simulateProgress(file.name);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top breadcrumb navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/dashboard')}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-semibold text-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to dashboard</span>
        </button>

        {/* Breadcrumb path */}
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
          <span>My Reports</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-primary">Upload report</span>
        </div>
      </div>

      {/* Progress timeline segments (Page 6 header indicator) */}
      <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
        <div className="h-1.5 flex-1 rounded-full bg-primary"></div>
        <div className="h-1.5 flex-1 rounded-full bg-slate-200"></div>
        <div className="h-1.5 flex-1 rounded-full bg-slate-200"></div>
      </div>

      {/* Hero / Header content */}
      <div className="text-center space-y-1.5 max-w-2xl mx-auto">
        <h1 className="font-display font-extrabold text-2xl text-brand-dark tracking-tight">Upload a new report</h1>
        <p className="text-slate-500 text-sm">Get instant, AI-powered insights from your medical documents in seconds.</p>
      </div>

      {/* Wizard contents */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 md:p-7 shadow-sm space-y-6">
        
        {/* Language selector (Page 6 language buttons) */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Select interpretation language
          </label>
          <div className="flex flex-wrap gap-2.5">
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setSelectedLang(lang.code)}
                className={`py-2.5 px-4 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  selectedLang === lang.code
                    ? 'bg-primary-bg border-primary text-primary shadow-sm shadow-primary/5'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-350'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        {/* Upload box dropzone (Page 6 upload dashed box) */}
        <div className="relative">
          {isUploading ? (
            /* Uploading status screen */
            <div className="border border-slate-100 bg-slate-50/50 rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[220px]">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary animate-pulse">
                <UploadCloud className="w-6 h-6 animate-bounce" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-500">Uploading {uploadedFileName}...</p>
                <p className="text-[10px] text-slate-400">Please wait while we parse document structures.</p>
              </div>
              {/* Progress bar container */}
              <div className="w-full max-w-xs bg-slate-200 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-primary h-full transition-all duration-150 ease-out" 
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            </div>
          ) : (
            /* Active upload box */
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={triggerFileInput}
              className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[220px] transition-all cursor-pointer ${
                dragActive 
                  ? 'border-primary bg-primary-bg/10 scale-[1.01]' 
                  : 'border-slate-200 hover:border-primary/50 hover:bg-slate-50/20'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
              
              <div className="w-12 h-12 rounded-full bg-primary-bg flex items-center justify-center text-primary shadow-sm">
                <UploadCloud className="w-6 h-6" />
              </div>

              <div className="space-y-1.5 max-w-md">
                <p className="text-sm font-bold text-slate-800">Drag & drop or click to browse</p>
                <p className="text-xs text-slate-400 leading-normal">
                  Upload your medical report as a clear photo or document. We support various formats.
                </p>
              </div>

              {/* Supported formats badges */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
                <span className="py-1 px-2.5 bg-slate-50 border border-slate-250 rounded-lg text-[9px] font-bold text-slate-400">PDF</span>
                <span className="py-1 px-2.5 bg-slate-50 border border-slate-250 rounded-lg text-[9px] font-bold text-slate-400">JPG / PNG</span>
                <span className="py-1 px-2.5 bg-slate-50 border border-slate-250 rounded-lg text-[9px] font-bold text-slate-400">DOC / DOCX</span>
                <span className="py-1 px-2.5 bg-slate-50 border border-slate-250 rounded-lg text-[9px] font-bold text-slate-400">Max 10MB</span>
              </div>
            </div>
          )}
        </div>

        {/* Tips section (Page 6 tips cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex gap-4 p-4 border border-sky-100 bg-sky-50/30 rounded-2xl">
            <div className="w-9 h-9 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600 shrink-0 shadow-sm">
              <Info className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xs text-slate-800 mb-0.5">Clear Photos</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                If using a phone, ensure good lighting and no glare on the text for high OCR scanning accuracy.
              </p>
            </div>
          </div>
          <div className="flex gap-4 p-4 border border-amber-100 bg-amber-50/30 rounded-2xl">
            <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 shrink-0 shadow-sm">
              <HelpCircle className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xs text-slate-800 mb-0.5">Multiple Pages</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Merge multiple pages into a single PDF for the most complete AI analysis context.
              </p>
            </div>
          </div>
        </div>

        {/* Security / Encryption Panel (Page 6 bottom lock) */}
        <div className="p-4 border border-slate-100 bg-slate-50/80 rounded-2xl flex gap-4">
          <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 shrink-0">
            <ShieldCheck className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="font-display font-bold text-xs text-brand-dark mb-0.5">Your report is encrypted and stored securely</h4>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              We use medical-grade AES-256 encryption. Your data is processed anonymously by our AI and is never shared with third parties without your explicit permission.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadReport;
