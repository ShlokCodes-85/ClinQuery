import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReports } from '../context/ReportContext';
import {
  Plus,
  Send,
  Activity,
  FileText,
  X,
  BarChart2,
  ChevronRight,
  MessageSquare,
} from 'lucide-react';

/* ─── Helper: build the initial AI summary-card message for a report ── */
const buildContextMessage = (report) => ({
  id: `ctx-${report.id}-${Date.now()}`,
  sender: 'ai',
  type: 'summary-card',
  timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
  content: {
    title: `Analysis Summary: ${report.title}`,
    subtitle: `Conducted on ${report.date} · AI Interpretation`,
    about: report.summary?.about || `This report covers ${report.title}. The AI has loaded all findings and is ready to answer your questions.`,
    findings: report.summary?.findings?.map(f => ({
      name: f.name,
      value: f.value,
      status: f.status,
      badge: f.status?.toLowerCase() === 'normal' ? 'normal'
           : f.status?.toLowerCase() === 'borderline' ? 'borderline'
           : f.status?.toLowerCase() === 'abnormal' ? 'abnormal'
           : 'default',
    })) || [],
    nextSteps: report.summary?.nextSteps || [],
  },
});

/* ─── Seeded threads from the mock blood panel data ────────────────── */
const SEED_THREADS = [
  {
    id: 'thread-blood-panel-1',
    reportId: 'blood-panel-1',
    reportTitle: 'Comprehensive Blood Panel',
    reportDate: 'Oct 24, 2023',
    messages: [
      {
        id: 'chat-1',
        sender: 'ai',
        type: 'summary-card',
        timestamp: '10:05 AM',
        content: {
          title: 'Analysis Summary: Blood Test Results',
          subtitle: 'Conducted on Oct 24, 2023 · Interpretation v1.0',
          about: 'This is a Comprehensive Metabolic Panel (CMP) and Lipid Profile. It measures your glucose levels, kidney function, and cholesterol balance.',
          findings: [
            { name: 'Kidney Function (GFR)', value: 'Within range', status: 'Normal', badge: 'normal' },
            { name: 'LDL Cholesterol', value: '145 mg/dL', status: 'Borderline', badge: 'borderline' },
            { name: 'Fasting Glucose', value: '112 mg/dL', status: 'High', badge: 'abnormal' },
          ],
          nextSteps: [
            'Monitor sugar intake for the next 2 weeks.',
            'Schedule a follow-up with your GP to discuss the Glucose readings.',
            'Repeat the Lipid profile in 3 months.',
          ],
        },
      },
      {
        id: 'chat-2',
        sender: 'user',
        timestamp: '10:08 AM',
        text: "What does 'Borderline' mean for my LDL Cholesterol? Should I be worried?",
      },
      {
        id: 'chat-3',
        sender: 'ai',
        timestamp: '10:09 AM',
        text: "'Borderline high' LDL cholesterol means your levels are slightly above optimal but not yet in the high-risk category.\n\nFor your reading of 145 mg/dL, it's a signal to pay attention to your diet and activity levels. It's not usually an immediate emergency, but it's something your doctor will want to monitor to prevent long-term plaque buildup in your arteries.\n\nWould you like some dietary tips to help lower your LDL naturally?",
      },
    ],
  },
];

/* ─── Simulated AI responses ────────────────────────────────────────── */
const getAIReply = (query) => {
  const q = query.toLowerCase();
  if (q.includes('tip') || q.includes('diet') || q.includes('ldl') || q.includes('cholesterol')) {
    return "Here are a few clinical guidelines to lower LDL cholesterol naturally:\n\n1. **Incorporate soluble fiber**: Eat oats, kidney beans, Brussels sprouts, and pears.\n2. **Reduce saturated fats**: Found in red meat and full-fat dairy — these raise total cholesterol.\n3. **Increase Omega-3s**: Salmon, walnuts, and flaxseeds help raise HDL (\"good\" cholesterol).\n4. **Exercise**: Aim for 30 minutes of moderate activity 5 times a week.";
  }
  if (q.includes('glucose') || q.includes('sugar') || q.includes('diabet')) {
    return "High Fasting Glucose and borderline LDL often occur together because they share common metabolic roots — particularly insulin resistance.\n\nWhen your body becomes less responsive to insulin, it struggles to clear glucose, leading to high readings. Simultaneously, this alters how your liver processes fats, raising LDL. Managing diet and weight will improve both markers simultaneously.";
  }
  if (q.includes('vitamin d') || q.includes('bone') || q.includes('supplement')) {
    return "Your Vitamin D level of 22 ng/mL is below the optimal range of 30–100 ng/mL. This can contribute to fatigue and bone health concerns over time.\n\nRecommended actions:\n• Discuss supplementation (approx. 2000–4000 IU/day) with your doctor.\n• Increase sun exposure — 10–30 minutes midday several times a week.\n• Eat Vitamin D-rich foods: fatty fish, egg yolks, and fortified foods.";
  }
  return "I've reviewed the findings from this report. Keep in mind that I'm an AI assistant designed to help explain medical jargon — always review results with your healthcare provider.\n\nIs there a specific finding or metric from this report you'd like me to explain in more detail?";
};

/* ─── Badge colour helper ───────────────────────────────────────────── */
const badgeClass = (badge) => {
  switch (badge) {
    case 'normal':     return 'bg-emerald-50 text-emerald-600 border-emerald-100';
    case 'borderline': return 'bg-amber-50 text-amber-600 border-amber-100';
    case 'abnormal':   return 'bg-rose-50 text-rose-600 border-rose-100';
    default:           return 'bg-slate-50 text-slate-500 border-slate-100';
  }
};

/* ═══════════════════════════════════════════════════════════════════ */
const ChatAssistant = () => {
  const { reports } = useReports();
  const navigate = useNavigate();

  const [threads, setThreads] = useState(SEED_THREADS);
  const [activeId, setActiveId] = useState(SEED_THREADS[0].id);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showPicker, setShowPicker] = useState(false);

  const messagesEndRef = useRef(null);

  const activeThread = threads.find(t => t.id === activeId);

  /* Scroll to bottom on new messages */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages, isTyping]);

  /* ── Create a new thread for a chosen report ────────────────── */
  const startNewChat = (report) => {
    // Don't duplicate if already exists
    const existing = threads.find(t => t.reportId === report.id);
    if (existing) { setActiveId(existing.id); setShowPicker(false); return; }

    const newThread = {
      id: `thread-${report.id}-${Date.now()}`,
      reportId: report.id,
      reportTitle: report.title,
      reportDate: report.date,
      messages: [buildContextMessage(report)],
    };
    setThreads(prev => [newThread, ...prev]);
    setActiveId(newThread.id);
    setShowPicker(false);
  };

  /* ── Send a message ─────────────────────────────────────────── */
  const handleSend = (e) => {
    e.preventDefault();
    if (!inputVal.trim() || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      text: inputVal,
    };

    const query = inputVal;
    setInputVal('');
    setIsTyping(true);

    setThreads(prev => prev.map(t =>
      t.id === activeId ? { ...t, messages: [...t.messages, userMsg] } : t
    ));

    setTimeout(() => {
      const aiMsg = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        text: getAIReply(query),
      };
      setThreads(prev => prev.map(t =>
        t.id === activeId ? { ...t, messages: [...t.messages, aiMsg] } : t
      ));
      setIsTyping(false);
    }, 1600 + Math.random() * 800);
  };

  /* Only show analysed reports in the picker */
  const analysedReports = reports.filter(r => r.status === 'Analysed');

  /* ════════════════════════════════════════════════════════════ */
  return (
    <div className="flex h-full bg-brand-light font-sans relative">

      {/* ── Report-picker overlay ─────────────────────────────── */}
      {showPicker && (
        <div className="absolute inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-slide-up">
            {/* Picker header */}
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-display font-extrabold text-base text-brand-dark">Choose an Analysis</h3>
                <p className="text-xs text-slate-500 mt-0.5">Select the report you want to discuss with the AI</p>
              </div>
              <button
                onClick={() => setShowPicker(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Report list */}
            <div className="p-3 space-y-1 max-h-80 overflow-y-auto">
              {analysedReports.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-8">No analysed reports yet. Upload a report first.</p>
              )}
              {analysedReports.map(report => (
                <button
                  key={report.id}
                  onClick={() => startNewChat(report)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-primary-bg/60 border border-transparent hover:border-primary/15 transition-all cursor-pointer group text-left"
                >
                  <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/15 text-primary flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-xs text-brand-dark truncate group-hover:text-primary transition-colors">{report.title}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{report.date} · {report.lang}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors shrink-0" />
                </button>
              ))}
            </div>

            <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100">
              <p className="text-[10px] text-slate-400 text-center leading-normal">
                The AI will automatically receive the full analysis context so it understands your report immediately.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── Left thread list ──────────────────────────────────── */}
      <aside className="w-60 shrink-0 border-r border-slate-200 bg-white flex flex-col">
        {/* Header */}
        <div className="px-4 pt-5 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span className="font-display font-extrabold text-sm text-brand-dark">AI Chat</span>
          </div>
          <button
            onClick={() => setShowPicker(true)}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-primary hover:bg-primary-hover text-white font-bold text-xs rounded-xl shadow-sm shadow-primary/15 transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Chat</span>
          </button>
        </div>

        {/* Thread list */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <span className="text-[10px] font-extrabold text-slate-400 tracking-wider uppercase block mb-1 px-2 pt-1">Conversations</span>
          {threads.map(thread => (
            <button
              key={thread.id}
              onClick={() => setActiveId(thread.id)}
              className={`w-full text-left px-3 py-2.5 rounded-xl transition-all border cursor-pointer flex flex-col gap-0.5 ${
                thread.id === activeId
                  ? 'bg-primary-bg border-primary/20 text-primary'
                  : 'bg-transparent border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="font-bold text-xs truncate">{thread.reportTitle}</span>
              <span className={`text-[10px] ${thread.id === activeId ? 'text-primary/70' : 'text-slate-400'}`}>
                {thread.reportDate}
              </span>
            </button>
          ))}
        </div>
      </aside>

      {/* ── Right chat panel ──────────────────────────────────── */}
      <section className="flex-1 flex flex-col min-w-0 h-full bg-white">

        {/* Chat header — report title only, no extra buttons */}
        <div className="px-6 py-4 border-b border-slate-100 bg-white shrink-0 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary-bg text-primary border border-primary/10 flex items-center justify-center shrink-0">
            <BarChart2 className="w-4.5 h-4.5" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display font-extrabold text-sm text-brand-dark truncate leading-snug">
              {activeThread?.reportTitle ?? 'No chat selected'}
            </h2>
            <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
              <span>{activeThread?.reportDate}</span>
              <span>·</span>
              <span className="text-primary font-bold">Analysed</span>
            </p>
          </div>
        </div>

        {/* Messages viewport */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 bg-slate-50/30">
          {activeThread?.messages.map((msg) => {
            const isUser = msg.sender === 'user';

            /* ── AI summary-card (context injection) ─────────── */
            if (msg.type === 'summary-card') {
              return (
                <div key={msg.id} className="flex gap-3 max-w-2xl animate-fade-in">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shrink-0 shadow-md shadow-primary/10 mt-0.5">
                    <Activity className="w-4 h-4" />
                  </div>

                  <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden w-full">
                    {/* Card header */}
                    <div className="p-4 border-b border-slate-50 bg-slate-50/60">
                      <span className="text-[9px] font-extrabold text-primary tracking-wider uppercase block mb-0.5">AI Context Loaded</span>
                      <h4 className="font-display font-extrabold text-xs text-brand-dark">{msg.content.title}</h4>
                      <p className="text-[9px] text-slate-400 mt-0.5">{msg.content.subtitle}</p>
                    </div>

                    {/* Card body */}
                    <div className="p-4 space-y-4 text-xs">
                      <div>
                        <p className="font-bold text-slate-400 text-[9px] uppercase tracking-wider mb-1">What this report is about</p>
                        <p className="text-slate-600 font-semibold leading-relaxed">{msg.content.about}</p>
                      </div>

                      {msg.content.findings.length > 0 && (
                        <div>
                          <p className="font-bold text-slate-400 text-[9px] uppercase tracking-wider mb-1.5">Key Findings</p>
                          <div className="border border-slate-100 rounded-xl overflow-hidden divide-y divide-slate-50">
                            {msg.content.findings.map((item, idx) => (
                              <div key={idx} className="flex items-center justify-between p-2.5 bg-white text-[11px]">
                                <div>
                                  <span className="font-bold text-slate-700">{item.name}</span>
                                  {item.value && <span className="text-slate-400 font-medium ml-2">— {item.value}</span>}
                                </div>
                                <span className={`py-0.5 px-2 rounded-lg text-[9px] font-extrabold border ${badgeClass(item.badge)}`}>
                                  {item.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {msg.content.nextSteps.length > 0 && (
                        <div>
                          <p className="font-bold text-slate-400 text-[9px] uppercase tracking-wider mb-1.5">Suggested Next Steps</p>
                          <ul className="space-y-1.5 text-slate-600 font-semibold pl-1">
                            {msg.content.nextSteps.map((step, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="py-2.5 px-4 bg-slate-50/50 border-t border-slate-100 text-[10px] text-slate-400 italic">
                      AI interpretation for informational purposes only. Ask me anything about this report below.
                    </div>
                  </div>
                </div>
              );
            }

            /* ── Standard message bubble ───────────────────────── */
            return (
              <div key={msg.id} className={`flex gap-3 animate-fade-in ${isUser ? 'ml-auto flex-row-reverse max-w-lg' : 'max-w-2xl'}`}>
                {isUser ? (
                  <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                    You
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shrink-0 shadow-md shadow-primary/10 mt-0.5">
                    <Activity className="w-4 h-4" />
                  </div>
                )}

                <div className="space-y-1 min-w-0">
                  <div className={`p-4 rounded-2xl text-xs font-semibold leading-relaxed shadow-sm whitespace-pre-wrap ${
                    isUser
                      ? 'bg-primary text-white rounded-tr-sm'
                      : 'bg-white text-slate-700 rounded-tl-sm border border-slate-100'
                  }`}>
                    {msg.text}
                  </div>
                  <p className={`text-[9px] text-slate-400 px-1.5 ${isUser ? 'text-right' : ''}`}>
                    {isUser ? 'You' : 'ClinQuery AI'} · {msg.timestamp}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex gap-3 max-w-2xl animate-fade-in">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shrink-0 shadow-md shadow-primary/10 mt-0.5">
                <Activity className="w-4 h-4" />
              </div>
              <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center gap-1.5 w-16">
                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-primary/75 rounded-full animate-bounce [animation-delay:0.18s]" />
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.36s]" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input bar — text + send only, no attachments */}
        <div className="px-6 py-4 border-t border-slate-100 bg-white shrink-0">
          <form onSubmit={handleSend} className="flex items-center gap-3">
            <input
              type="text"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              placeholder="Ask anything about this report…"
              className="flex-1 bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl py-3 px-4 text-xs font-semibold transition-all outline-none"
            />
            <button
              type="submit"
              disabled={!inputVal.trim() || isTyping}
              className="p-3 bg-primary hover:bg-primary-hover text-white rounded-full shadow-md shadow-primary/15 transition-all hover:shadow-primary/25 disabled:opacity-40 disabled:pointer-events-none cursor-pointer flex items-center justify-center shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <p className="text-center text-[9px] text-slate-400 font-semibold mt-3 select-none">
            ClinQuery AI helps explain medical reports — not a substitute for professional medical advice.
          </p>
        </div>
      </section>
    </div>
  );
};

export default ChatAssistant;
