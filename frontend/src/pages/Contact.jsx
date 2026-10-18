import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowLeft, Mail, MessageSquare, Phone, MapPin, Send, Check } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-brand-light font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white shadow-md shadow-primary/20">
              <Activity className="w-4 h-4" />
            </div>
            <span className="font-display font-extrabold text-xl tracking-tight text-brand-dark">
              Clin<span className="text-primary">Query</span>
            </span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-6 py-14 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary mb-5">
            <MessageSquare className="w-7 h-7" />
          </div>
          <h1 className="font-display font-black text-4xl text-brand-dark mb-3">Contact Us</h1>
          <p className="text-slate-500 text-sm max-w-md mx-auto">Have a question or need help? We're here. Our team typically responds within 24 hours.</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display font-bold text-lg text-brand-dark">Get in touch</h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Whether you have a question about features, pricing, clinical access, or anything else — our team is ready to answer.
            </p>

            {[
              { icon: Mail, label: 'Email', value: 'hello@clinquery.ai', href: 'mailto:hello@clinquery.ai' },
              { icon: Phone, label: 'Phone', value: '+1 (415) 555-0192', href: 'tel:+14155550192' },
              { icon: MapPin, label: 'Address', value: '100 Health Innovation Drive\nSan Francisco, CA 94105', href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/15">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
                  {href ? (
                    <a href={href} className="text-sm font-semibold text-brand-dark hover:text-primary transition-colors">{value}</a>
                  ) : (
                    <p className="text-sm font-semibold text-brand-dark whitespace-pre-line">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="bg-primary/5 border border-primary/15 rounded-2xl p-5">
              <p className="text-xs font-bold text-primary mb-1">Clinical / Enterprise Access</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                For institutional or clinical integrations, please reach out at{' '}
                <a href="mailto:clinical@clinquery.ai" className="text-primary font-semibold">clinical@clinquery.ai</a>
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-brand-dark">Message sent!</h3>
                  <p className="text-sm text-slate-500 max-w-xs">Thanks for reaching out. We'll get back to you at <strong>{form.email}</strong> within 24 hours.</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                    className="text-xs font-semibold text-primary hover:underline mt-2"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-display font-bold text-lg text-brand-dark mb-6">Send us a message</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1.5">Your Name *</label>
                        <input
                          required
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          placeholder="Jane Smith"
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl text-sm font-medium outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1.5">Email Address *</label>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          placeholder="jane@example.com"
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl text-sm font-medium outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Subject *</label>
                      <select
                        required
                        value={form.subject}
                        onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl text-sm font-medium outline-none transition-all"
                      >
                        <option value="">Select a topic...</option>
                        <option value="general">General Question</option>
                        <option value="billing">Billing & Subscription</option>
                        <option value="clinical">Clinical / Enterprise Access</option>
                        <option value="privacy">Privacy & Data</option>
                        <option value="bug">Report a Bug</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Message *</label>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        placeholder="Describe your question or issue in detail..."
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl text-sm font-medium outline-none transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold text-sm py-3 rounded-xl shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <span className="animate-spin">⟳</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>© {new Date().getFullYear()} ClinQuery. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
