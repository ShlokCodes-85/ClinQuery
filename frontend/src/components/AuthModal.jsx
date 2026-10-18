import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Activity, Mail, Lock, User, ArrowRight, ArrowLeft, Eye, EyeOff } from 'lucide-react';

/* ─── SVG Brand Icons ─────────────────────────────────────────────── */
const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" style={{ width: 20, height: 20, flexShrink: 0 }}>
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.36-8.16 2.36-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    <path fill="none" d="M0 0h48v48H0z" />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ width: 20, height: 20, flexShrink: 0 }}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ width: 20, height: 20, flexShrink: 0 }}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

/* ─── Inline field-level error ────────────────────────────────────── */
const FieldError = ({ msg }) =>
  msg ? <p className="am-field-error">{msg}</p> : null;

/* ─── Component ───────────────────────────────────────────────────── */
export default function AuthModal({ isOpen, onClose, initialPanel = 'login' }) {
  const navigate = useNavigate();
  const [panel, setPanel] = useState(initialPanel);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginErrors, setLoginErrors] = useState({});
  const [loginLoading, setLoginLoading] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Signup form state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupErrors, setSignupErrors] = useState({});
  const [signupLoading, setSignupLoading] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  /* Scroll lock */
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  /* Reset on close */
  useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(() => {
        setPanel(initialPanel);
        setLoginEmail(''); setLoginPassword(''); setLoginErrors({});
        setSignupName(''); setSignupEmail(''); setSignupPassword(''); setSignupErrors({});
      }, 300);
      return () => clearTimeout(t);
    }
  }, [isOpen, initialPanel]);

  /* Sync if initialPanel prop changes (e.g. "Get started" vs "Login") */
  useEffect(() => {
    if (isOpen) setPanel(initialPanel);
  }, [initialPanel, isOpen]);

  if (!isOpen) return null;

  const isSignup = panel === 'signup';

  /* ── Validation ─────────────────────────────────────────────────── */
  const validateLogin = () => {
    const errs = {};
    if (!loginEmail.trim()) errs.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(loginEmail)) errs.email = 'Enter a valid email address.';
    if (!loginPassword) errs.password = 'Password is required.';
    else if (loginPassword.length < 6) errs.password = 'Password must be at least 6 characters.';
    return errs;
  };

  const hasMinLength = signupPassword.length >= 8;
  const hasNumber = /\d/.test(signupPassword);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(signupPassword);

  const validateSignup = () => {
    const errs = {};
    if (!signupName.trim()) errs.name = 'Name is required.';
    if (!signupEmail.trim()) errs.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(signupEmail)) errs.email = 'Enter a valid email address.';
    if (!signupPassword) errs.password = 'Password is required.';
    else if (!hasMinLength || !hasNumber || !hasSpecialChar) {
      errs.password = 'Password must meet all requirements.';
    }
    return errs;
  };

  /* ── Submit handlers ────────────────────────────────────────────── */
  const handleLogin = (e) => {
    e.preventDefault();
    const errs = validateLogin();
    setLoginErrors(errs);
    if (Object.keys(errs).length) return;
    setLoginLoading(true);
    // Simulated auth — replace with real API
    setTimeout(() => {
      setLoginLoading(false);
      onClose();
      navigate('/dashboard');
    }, 800);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const errs = validateSignup();
    setSignupErrors(errs);
    if (Object.keys(errs).length) return;
    setSignupLoading(true);
    setTimeout(() => {
      setSignupLoading(false);
      onClose();
      navigate('/dashboard');
    }, 800);
  };

  /* ── Clear field error on change ─────────────────────────────────── */
  const clearLoginErr = (k) => setLoginErrors(e => { const n = { ...e }; delete n[k]; return n; });
  const clearSignupErr = (k) => setSignupErrors(e => { const n = { ...e }; delete n[k]; return n; });

  return (
    <div
      className="am-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label="Authentication"
    >
      <div className="am-card">

        {/* ══ SIGN-IN FORM (left half) ══════════════════════════════════ */}
        <div className={`am-form am-form-login ${panel === 'login' ? 'active-form' : 'inactive-form'}`}>
          {/* Mobile close button */}
          <button 
            type="button" 
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 md:hidden"
            onClick={onClose} 
            aria-label="Close"
          >
            <X size={20} />
          </button>

          <h2 className="am-form-title">Sign in to ClinQuery</h2>

          <div className="am-oauth-row">
            <button className="am-oauth-circle" title="Sign in with Google" aria-label="Sign in with Google">
              <GoogleIcon />
            </button>
            <button className="am-oauth-circle am-oauth-github" title="Sign in with GitHub" aria-label="Sign in with GitHub">
              <GithubIcon />
            </button>
            <button className="am-oauth-circle am-oauth-facebook" title="Sign in with Facebook" aria-label="Sign in with Facebook">
              <FacebookIcon />
            </button>
          </div>

          <p className="am-or-text">or use your email account</p>

          <form onSubmit={handleLogin} noValidate className="am-form-fields">
            <div className="am-input-group">
              <div className={`am-input-wrap ${loginErrors.email ? 'am-input-wrap--error' : ''}`}>
                <Mail size={15} className="am-input-icon" />
                <input
                  className="am-input"
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => { setLoginEmail(e.target.value); clearLoginErr('email'); }}
                />
              </div>
              <FieldError msg={loginErrors.email} />
            </div>

            <div className="am-input-group">
              <div className={`am-input-wrap ${loginErrors.password ? 'am-input-wrap--error' : ''}`}>
                <Lock size={15} className="am-input-icon" />
                <input
                  className="am-input pr-10"
                  type={showLoginPassword ? 'text' : 'password'}
                  placeholder="Password"
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => { setLoginPassword(e.target.value); clearLoginErr('password'); }}
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword(prev => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                  title={showLoginPassword ? 'Hide password' : 'Show password'}
                >
                  {showLoginPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <FieldError msg={loginErrors.password} />
            </div>

            <button type="button" className="am-forgot">Forgot your password?</button>
            <button type="submit" className="am-submit" disabled={loginLoading}>
              {loginLoading ? 'Signing in…' : 'SIGN IN'}
            </button>
          </form>
          <button
            type="button"
            className="am-guest-bypass"
            onClick={() => { onClose(); navigate('/dashboard'); }}
          >
            Continue as Guest →
          </button>
          
          {/* Mobile-only switcher */}
          <p className="text-xs text-slate-500 mt-4 md:hidden">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={() => setPanel('signup')}
              className="text-primary font-bold hover:underline"
            >
              Sign Up
            </button>
          </p>
        </div>

        {/* ══ SIGN-UP FORM (right half) ══════════════════════════════════ */}
        <div className={`am-form am-form-signup ${panel === 'signup' ? 'active-form' : 'inactive-form'}`}>
          {/* Mobile close button */}
          <button 
            type="button" 
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 md:hidden"
            onClick={onClose} 
            aria-label="Close"
          >
            <X size={20} />
          </button>

          <h2 className="am-form-title">Create Account</h2>

          <div className="am-oauth-row">
            <button className="am-oauth-circle" title="Sign up with Google" aria-label="Sign up with Google">
              <GoogleIcon />
            </button>
            <button className="am-oauth-circle am-oauth-github" title="Sign up with GitHub" aria-label="Sign up with GitHub">
              <GithubIcon />
            </button>
            <button className="am-oauth-circle am-oauth-facebook" title="Sign up with Facebook" aria-label="Sign up with Facebook">
              <FacebookIcon />
            </button>
          </div>

          <p className="am-or-text">or use your email for registration</p>

          <form onSubmit={handleSignup} noValidate className="am-form-fields">
            <div className="am-input-group">
              <div className={`am-input-wrap ${signupErrors.name ? 'am-input-wrap--error' : ''}`}>
                <User size={15} className="am-input-icon" />
                <input
                  className="am-input"
                  type="text"
                  placeholder="Name"
                  autoComplete="name"
                  value={signupName}
                  onChange={(e) => { setSignupName(e.target.value); clearSignupErr('name'); }}
                />
              </div>
              <FieldError msg={signupErrors.name} />
            </div>

            <div className="am-input-group">
              <div className={`am-input-wrap ${signupErrors.email ? 'am-input-wrap--error' : ''}`}>
                <Mail size={15} className="am-input-icon" />
                <input
                  className="am-input"
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  value={signupEmail}
                  onChange={(e) => { setSignupEmail(e.target.value); clearSignupErr('email'); }}
                />
              </div>
              <FieldError msg={signupErrors.email} />
            </div>

            <div className="am-input-group">
              <div className={`am-input-wrap ${signupErrors.password ? 'am-input-wrap--error' : ''}`}>
                <Lock size={15} className="am-input-icon" />
                <input
                  className="am-input pr-10"
                  type={showSignupPassword ? 'text' : 'password'}
                  placeholder="Password"
                  autoComplete="new-password"
                  value={signupPassword}
                  onChange={(e) => { setSignupPassword(e.target.value); clearSignupErr('password'); }}
                />
                <button
                  type="button"
                  onClick={() => setShowSignupPassword(prev => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                  title={showSignupPassword ? 'Hide password' : 'Show password'}
                >
                  {showSignupPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              
              {/* Password requirements checker */}
              {signupPassword.length > 0 && (
                <div className="w-full text-left mt-2 space-y-1 pl-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Password Requirements</p>
                  <div className={`flex items-center gap-1.5 text-xs transition-colors duration-200 ${hasMinLength ? 'text-emerald-600 font-semibold' : 'text-slate-500'}`}>
                    {hasMinLength ? <Check size={12} className="text-emerald-500 stroke-[3]" /> : <span className="w-1.5 h-1.5 rounded-full bg-slate-300 ml-1 mr-1" />}
                    <span>At least 8 characters</span>
                  </div>
                  <div className={`flex items-center gap-1.5 text-xs transition-colors duration-200 ${hasNumber ? 'text-emerald-600 font-semibold' : 'text-slate-500'}`}>
                    {hasNumber ? <Check size={12} className="text-emerald-500 stroke-[3]" /> : <span className="w-1.5 h-1.5 rounded-full bg-slate-300 ml-1 mr-1" />}
                    <span>At least one number</span>
                  </div>
                  <div className={`flex items-center gap-1.5 text-xs transition-colors duration-200 ${hasSpecialChar ? 'text-emerald-600 font-semibold' : 'text-slate-500'}`}>
                    {hasSpecialChar ? <Check size={12} className="text-emerald-500 stroke-[3]" /> : <span className="w-1.5 h-1.5 rounded-full bg-slate-300 ml-1 mr-1" />}
                    <span>At least one special character</span>
                  </div>
                </div>
              )}

              <FieldError msg={signupErrors.password} />
            </div>

            <button type="submit" className="am-submit" disabled={signupLoading}>
              {signupLoading ? 'Creating account…' : 'SIGN UP'}
            </button>
          </form>
          <button
            type="button"
            className="am-guest-bypass"
            onClick={() => { onClose(); navigate('/dashboard'); }}
          >
            Continue as Guest →
          </button>

          {/* Mobile-only switcher */}
          <p className="text-xs text-slate-500 mt-4 md:hidden">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => setPanel('login')}
              className="text-primary font-bold hover:underline"
            >
              Sign In
            </button>
          </p>
        </div>

        {/* ══ SLIDING GREEN OVERLAY ════════════════════════════════════ */}
        <div className={`am-overlay ${isSignup ? 'am-overlay--left' : 'am-overlay--right'}`}>

          {/* Close button — positioned per panel */}
          <button className="am-close" onClick={onClose} aria-label="Close">
            <X size={15} />
          </button>

          {/* Decorative blobs */}
          <span className="am-blob am-blob-1" />
          <span className="am-blob am-blob-2" />
          <span className="am-blob am-blob-3" />

          {/* LEFT panel content — shows when in signup mode */}
          <div className={`am-overlay-panel am-overlay-panel--left ${isSignup ? 'am-overlay-panel--visible' : ''}`}>
            <div className="am-overlay-logo">
              <div className="am-overlay-logo-icon"><Activity size={16} /></div>
              <span>Clin<em>Query</em></span>
            </div>
            <h3 className="am-overlay-title">Hello, Friend!</h3>
            <p className="am-overlay-body">
              Enter your personal details and start your health journey with us.
            </p>
            <button
              className="am-overlay-cta"
              onClick={() => setPanel('login')}
              aria-label="Switch to Sign In"
            >
              SIGN IN
              <span className="am-cta-arrow"><ArrowRight size={14} /></span>
            </button>
          </div>

          {/* RIGHT panel content — shows when in login mode */}
          <div className={`am-overlay-panel am-overlay-panel--right ${!isSignup ? 'am-overlay-panel--visible' : ''}`}>
            <div className="am-overlay-logo">
              <div className="am-overlay-logo-icon"><Activity size={16} /></div>
              <span>Clin<em>Query</em></span>
            </div>
            <h3 className="am-overlay-title">Welcome Back!</h3>
            <p className="am-overlay-body">
              To keep connected with us please sign in with your personal info.
            </p>
            <button
              className="am-overlay-cta"
              onClick={() => setPanel('signup')}
              aria-label="Switch to Sign Up"
            >
              <span className="am-cta-arrow am-cta-arrow--left"><ArrowLeft size={14} /></span>
              SIGN UP
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
