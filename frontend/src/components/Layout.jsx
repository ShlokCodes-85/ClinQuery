import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useReports } from '../context/ReportContext';
import {
  Activity,
  BarChart2,
  FileText,
  MessageSquare,
  Share2,
  Plus,
  LogOut,
  Settings,
  HelpCircle,
  ChevronUp,
  Bell,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

const Layout = ({ children }) => {
  const { currentProfile } = useReports();
  const location = useLocation();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const profileRef = useRef(null);
  const contentRef = useRef(null);

  /* Menu sections */
  const primaryItems = [
    { name: 'Analysis',          path: '/dashboard',         icon: BarChart2 },
    { name: 'Reports',           path: '/dashboard/reports', icon: FileText },
    { name: 'AI Chat',           path: '/dashboard/chat',    icon: MessageSquare },
    { name: 'Share with Doctor', path: '/dashboard/share',   icon: Share2 },
  ];

  /* Close dropdown when clicking outside */
  useEffect(() => {
    const handleClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [location.pathname]);

  const isActive = (path) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard' || (location.pathname.startsWith('/dashboard/report') && !location.pathname.startsWith('/dashboard/reports'));
    }
    return location.pathname === path;
  };

  return (
    <div className="flex h-screen bg-brand-light overflow-hidden font-sans">
      {/* ── Sidebar ─────────────────────────────────────────── */}
      <aside
        className={`bg-white border-r border-slate-100 flex flex-col justify-between shrink-0 transition-all duration-300 ease-in-out ${
          collapsed ? 'w-16' : 'w-60'
        }`}
      >
        <div className={`p-4 ${collapsed ? 'px-3' : 'px-5'}`}>
          {/* ── Logo row + collapse toggle ───────────────── */}
          <div className={`flex items-center mb-7 ${collapsed ? 'justify-center' : 'justify-between'}`}>

            {collapsed ? (
              /* Collapsed: logo and toggle share the same slot via stacking.
                 Hovering the slot fades logo out and reveals the expand button. */
              <div
                className="relative w-7 h-7 group cursor-col-resize"
                title="Expand sidebar"
                onClick={() => { setCollapsed(false); setProfileOpen(false); }}
              >
                {/* Activity logo — visible by default, fades on hover */}
                <div className="absolute inset-0 w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-white shadow-sm shadow-primary/20 transition-opacity duration-200 group-hover:opacity-0 pointer-events-none">
                  <Activity className="w-4 h-4" />
                </div>
                {/* Expand icon — hidden by default, visible on hover */}
                <div className="absolute inset-0 w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100 pointer-events-none">
                  <PanelLeftOpen className="w-4 h-4" />
                </div>
              </div>
            ) : (
              /* Expanded: logo text + separate collapse button */
              <>
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-white shadow-sm shadow-primary/20 shrink-0">
                    <Activity className="w-4 h-4" />
                  </div>
                  <span className="font-display font-extrabold text-lg tracking-tight text-brand-dark truncate">
                    Clin<span className="text-primary">Query</span>
                  </span>
                </div>
                <button
                  onClick={() => { setCollapsed(true); setProfileOpen(false); }}
                  className="shrink-0 w-6 h-6 flex items-center justify-center rounded-md text-slate-400 hover:text-primary hover:bg-primary/5 transition-all cursor-col-resize"
                  title="Collapse sidebar"
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* ── New Report Button ─────────────────────────── */}
          <button
            onClick={() => navigate('/dashboard/upload')}
            title="New Report"
            className={`w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-primary hover:bg-primary-hover text-white font-semibold text-xs rounded-lg shadow-sm shadow-primary/15 transition-all hover:shadow-primary/25 hover:-translate-y-0.5 active:translate-y-0 mb-6 cursor-pointer ${
              collapsed ? 'px-0' : ''
            }`}
          >
            <Plus className="w-3.5 h-3.5 shrink-0" />
            {!collapsed && <span>New Report</span>}
          </button>

          {/* ── Navigation Menu ───────────────────────────── */}
          <nav className="space-y-0.5">
            {!collapsed && (
              <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase block mb-2 px-2">Menu</span>
            )}
            {primaryItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  title={item.name}
                  className={`flex items-center rounded-lg font-medium text-xs transition-all ${
                    collapsed ? 'justify-center py-2.5 px-0' : 'gap-2.5 py-2 px-3'
                  } ${
                    active
                      ? 'bg-primary-bg text-primary'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-primary' : 'text-slate-400'}`} />
                  {!collapsed && <span>{item.name}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* ── User profile section ──────────────────────────── */}
        <div
          className={`border-t border-slate-100 bg-slate-50/50 relative ${collapsed ? 'p-2' : 'p-4'}`}
          ref={profileRef}
        >
          {/* Dropdown — upward when expanded, flies RIGHT when collapsed */}
          {profileOpen && (
            <div className={`absolute bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden animate-fade-in z-50 ${
              collapsed
                ? 'left-full bottom-0 ml-3 w-52'          /* collapsed → pops right */
                : 'bottom-full left-3 right-3 mb-2'        /* expanded  → pops up   */
            }`}>
              <div className="px-4 py-3 border-b border-slate-50">
                <p className="font-bold text-xs text-brand-dark truncate">{currentProfile.name}</p>
                <p className="text-[10px] text-slate-500 truncate">{currentProfile.email}</p>
              </div>
              <div className="p-1.5 space-y-0.5">
                <button className="w-full flex items-center gap-2.5 py-2 px-3 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer text-left">
                  <Settings className="w-3.5 h-3.5 text-slate-400" />
                  Settings
                </button>
                <button className="w-full flex items-center gap-2.5 py-2 px-3 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer text-left">
                  <Bell className="w-3.5 h-3.5 text-slate-400" />
                  Notifications
                </button>
                <button className="w-full flex items-center gap-2.5 py-2 px-3 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer text-left">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                  Help &amp; Support
                </button>
                <div className="h-px bg-slate-100 mx-1 my-1" />
                <button
                  onClick={() => navigate('/')}
                  className="w-full flex items-center gap-2.5 py-2 px-3 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer text-left"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Log out
                </button>
              </div>
            </div>
          )}

          {/* Clickable profile row */}
          <button
            onClick={() => setProfileOpen(o => !o)}
            title={currentProfile.name}
            className={`w-full flex items-center rounded-xl p-2 hover:bg-white transition-colors cursor-pointer ${
              collapsed ? 'justify-center' : 'justify-between gap-3'
            }`}
          >
            <div className={`flex items-center min-w-0 ${collapsed ? '' : 'gap-3'}`}>
              <img
                src={currentProfile.avatar}
                alt={currentProfile.name}
                className="w-8 h-8 rounded-full object-cover border-2 border-white shadow-sm ring-1 ring-slate-200 shrink-0"
              />
              {!collapsed && (
                <div className="min-w-0 text-left">
                  <p className="font-semibold text-xs text-brand-dark truncate">{currentProfile.name}</p>
                  <p className="text-[10px] text-slate-500 truncate">{currentProfile.email}</p>
                </div>
              )}
            </div>
            {!collapsed && (
              <ChevronUp
                className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${profileOpen ? '' : 'rotate-180'}`}
              />
            )}
          </button>

          {!collapsed && (
            <div className="flex items-center justify-center pt-2 mt-1 border-t border-slate-100">
              <span className="text-[9px] font-bold tracking-wider text-slate-400 uppercase">Patient Portal</span>
            </div>
          )}
        </div>
      </aside>

      {/* ── Main content area ────────────────────────────────── */}
      <main className="flex-1 flex flex-col h-full bg-transparent overflow-hidden">
        {location.pathname === '/dashboard/chat' ? (
          /* Chat fills the full space — no padding or max-width */
          <div className="flex-1 h-full overflow-hidden">{children}</div>
        ) : (
          <div ref={contentRef} className="flex-1 p-8 max-w-7xl w-full mx-auto animate-fade-in overflow-y-auto">{children}</div>
        )}
      </main>
    </div>
  );
};

export default Layout;
