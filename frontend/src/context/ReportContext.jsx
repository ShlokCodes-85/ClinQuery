/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect } from 'react';

const ReportContext = createContext();

export const useReports = () => useContext(ReportContext);

// Static initial state defined outside to keep renders pure
const INITIAL_REPORTS = [
  {
    id: 'blood-panel-1',
    title: 'Comprehensive Blood Panel',
    date: 'Oct 24, 2023',
    lang: 'us English',
    langCode: 'us',
    status: 'Analysed', // Analysed, Processing, Failed
    type: 'document',
    doctorShared: true,
    summary: {
      about: 'This report details the results of your routine metabolic and lipid panel. It evaluates your kidney function, electrolyte balance, blood sugar levels, and cholesterol status. Overall, your metabolic markers are stable, though your lipid profile suggests some areas for preventive care regarding health health.',
      findings: [
        { name: 'Hemoglobin (Hgb)', value: '14.2 g/dL', status: 'NORMAL', desc: 'Your hemoglobin levels are within the healthy range, indicating good oxygen-carrying capacity in your blood.' },
        { name: 'Vitamin D, 25-Hydroxy', value: '22 ng/mL', status: 'BORDERLINE', desc: 'Levels are slightly below the optimal threshold (30-100 ng/mL). This might contribute to fatigue or bone health concerns over time.' },
        { name: 'LDL Cholesterol', value: '165 mg/dL', status: 'ABNORMAL', desc: "Your 'bad' cholesterol is elevated. This increase can heighten cardiovascular risks and usually warrants lifestyle or dietary adjustments." }
      ],
      simpleExplanation: "Most of your blood markers look great, which means your organs are working well. However, your Vitamin D is a bit low—kind of like a battery that's at 20%—and your 'bad' cholesterol is higher than we'd like. Think of the cholesterol like traffic build-up in your pipes; we want to clear that out before it causes a jam.",
      nextSteps: [
        'Discuss Vitamin D supplementation (approx. 2000 IU) with your doctor.',
        'Increase dietary fiber intake via oats, beans, and lentils.',
        'Schedule a follow-up lipid panel in 3 months.',
        "Ask your doctor: 'Are my LDL levels high enough to warrant medication, or can we try lifestyle changes first?'"
      ]
    }
  },
  { id: 'fbc-1', title: 'Full Blood Count', date: 'Oct 12, 2023', lang: 'us English', langCode: 'us', status: 'Analysed', type: 'document' },
  { id: 'cxr-1', title: 'Chest X-Ray Results', date: 'Oct 10, 2023', lang: 'us English', langCode: 'us', status: 'Analysed', type: 'image' },
  { id: 'mri-1', title: 'MRI Lumbar Spine', date: 'Oct 09, 2023', lang: 'us English', langCode: 'us', status: 'Processing', type: 'document' },
  { id: 'tft-1', title: 'Thyroid Function Test', date: 'Sep 28, 2023', lang: 'es Spanish', langCode: 'es', status: 'Analysed', type: 'document' },
  { id: 'cardio-1', title: 'Cardiology Assessment', date: 'Sep 25, 2023', lang: 'us English', langCode: 'us', status: 'Failed', type: 'document' },
  { id: 'derm-1', title: 'Dermatology Photos', date: 'Sep 15, 2023', lang: 'fr French', langCode: 'fr', status: 'Analysed', type: 'image' },
  { id: 'gtt-1', title: 'Glucose Tolerance Test', date: 'Sep 02, 2023', lang: 'us English', langCode: 'us', status: 'Analysed', type: 'document' },
  { id: 'urine-1', title: 'Urinalysis Report', date: 'Aug 24, 2023', lang: 'us English', langCode: 'us', status: 'Analysed', type: 'document' }
];

const INITIAL_SHARING_LINKS = [
  {
    id: 'dr-view-8821-axb',
    url: 'https://clinquery.app/shared/dr-view-8821-axb',
    expiresAt: new Date(Date.now() + 23 * 60 * 60 * 1000).toISOString(), // 23 hours from now
    isActive: true,
    duration: '24',
    durationUnit: 'Hours',
    visibility: 'Read-only Access (Default)'
  }
];

const INITIAL_CHAT_HISTORY = [
  {
    id: 'chat-1',
    sender: 'ai',
    timestamp: '10:05 AM',
    type: 'summary-card',
    content: {
      title: 'Analysis Summary: Blood Test Results',
      subtitle: 'Conducted on Oct 24, 2023 • Interpretation v1.0',
      about: 'This is a Comprehensive Metabolic Panel (CMP) and Lipid Profile. It measures your glucose levels, kidney function, and cholesterol balance.',
      findings: [
        { name: 'Kidney Function (GFR)', status: 'Normal', badge: 'normal' },
        { name: 'LDL Cholesterol', status: 'Borderline', badge: 'borderline' },
        { name: 'Fasting Glucose', status: 'High', badge: 'abnormal' }
      ],
      nextSteps: [
        'Monitor sugar intake for the next 2 weeks.',
        'Schedule a follow-up with your GP to discuss the Glucose readings.',
        'Repeat the Lipid profile in 3 months.'
      ]
    }
  },
  {
    id: 'chat-2',
    sender: 'user',
    userName: 'Felix Jameson',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    timestamp: '10:08 AM',
    text: "What does 'Borderline' mean for my LDL Cholesterol? Should I be worried?"
  },
  {
    id: 'chat-3',
    sender: 'ai',
    timestamp: '10:09 AM',
    text: "'Borderline high' LDL cholesterol (often called \"bad\" cholesterol) means your levels are slightly above the optimal range but not yet in the high-risk category.\n\nFor your specific reading of 145 mg/dL, it's a signal to pay attention to your diet and activity levels. It's not usually an immediate medical emergency, but it's something your doctor will want to monitor to prevent long-term plaque buildup in your arteries.\n\nWould you like some dietary tips to help lower your LDL naturally?"
  },
  {
    id: 'chat-4',
    sender: 'user',
    userName: 'Felix Jameson',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    timestamp: '10:12 AM',
    text: 'Yes, please provide some tips. Also, how does this relate to my high glucose?'
  }
];

export const ReportProvider = ({ children }) => {
  // Profiles: Sarah Jenkins (default patient) and Felix Jameson
  const [currentProfile, setCurrentProfile] = useState({
    name: 'Sarah Jenkins',
    email: 'sarah.j@email.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
  });

  // Pre-loaded reports for Dashboard (Sarah's reports by default)
  const [reports, setReports] = useState(INITIAL_REPORTS);

  // Preloaded active sharing links
  const [sharingLinks, setSharingLinks] = useState(INITIAL_SHARING_LINKS);

  // Pre-loaded Chat History (Felix Jameson is the user shown in the chat design screen)
  const [chatHistory, setChatHistory] = useState(INITIAL_CHAT_HISTORY);

  const [isTyping, setIsTyping] = useState(false);

  // Auto-process reports that are in 'Processing' state
  useEffect(() => {
    const processingReport = reports.find(r => r.status === 'Processing');
    if (processingReport) {
      const timer = setTimeout(() => {
        setReports(prevReports =>
          prevReports.map(r =>
            r.id === processingReport.id
              ? {
                  ...r,
                  status: 'Analysed',
                  summary: {
                    about: 'This lumbar spine magnetic resonance imaging (MRI) scan assesses the vertebral bodies, intervertebral discs, and surrounding soft tissues of your lower spine.',
                    findings: [
                      { name: 'LUMBAR SPINE', value: 'L4-L5 protrusion', status: 'BORDERLINE', desc: 'Mild disc protrusion at L4-L5 level with slight encroachment on the left exiting nerve root. No significant spinal stenosis noted.' },
                      { name: 'SOFT TISSUE', value: 'Unremarkable', status: 'NORMAL', desc: 'Paraspinal soft tissues are unremarkable. Signal intensity of the vertebral bodies is within normal physiological limits.' }
                    ],
                    simpleExplanation: 'Your lower back shows a very mild disc bulge that pushes slightly on a nerve. However, your spinal canal is not narrowed, and the muscle tissue surrounding your back looks completely healthy.',
                    nextSteps: [
                      'Maintain healthy posture and perform core-strengthening exercises.',
                      'Consult a physical therapist if lower back pain or numbness persists.',
                      'Avoid lifting heavy loads without proper knee-bending techniques.'
                    ]
                  }
                }
              : r
          )
        );
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [reports]);

  // Switch profiles
  const toggleProfile = () => {
    if (currentProfile.name === 'Sarah Jenkins') {
      setCurrentProfile({
        name: 'Felix Jameson',
        email: 'felix.j@email.com',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      });
    } else {
      setCurrentProfile({
        name: 'Sarah Jenkins',
        email: 'sarah.j@email.com',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      });
    }
  };

  // Upload Report Action
  const uploadReport = (newReport) => {
    const reportId = 'report-' + Date.now();
    const formattedReport = {
      id: reportId,
      title: newReport.name.replace(/\.[^/.]+$/, ""), // remove extension
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      lang: newReport.language === 'us' ? 'us English' : newReport.language === 'es' ? 'es Spanish' : newReport.language === 'fr' ? 'fr French' : 'de Deutsch',
      langCode: newReport.language,
      status: 'Processing',
      type: newReport.name.endsWith('.pdf') ? 'document' : 'image',
    };
    
    setReports(prev => [formattedReport, ...prev]);
    return reportId;
  };

  // Create doctor share links
  const generateShareLink = (duration, durationUnit) => {
    const randomId = Math.random().toString(36).substring(2, 6) + '-' + Math.random().toString(36).substring(2, 6);
    const linkId = `dr-view-${randomId}`;
    const newLink = {
      id: linkId,
      url: `https://clinquery.app/shared/${linkId}`,
      expiresAt: new Date(Date.now() + parseInt(duration) * (durationUnit === 'Hours' ? 60 : 24 * 60) * 60 * 1000).toISOString(),
      isActive: true,
      duration,
      durationUnit,
      visibility: 'Read-only Access (Default)'
    };
    setSharingLinks(prev => [newLink, ...prev]);
    return newLink;
  };

  // Revoke doctor share links
  const revokeShareLink = (linkId) => {
    setSharingLinks(prev =>
      prev.map(link => (link.id === linkId ? { ...link, isActive: false } : link))
    );
  };

  // Send a chat message & trigger simulated response
  const sendChatMessage = (text) => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: 'chat-user-' + Date.now(),
      sender: 'user',
      userName: currentProfile.name,
      userAvatar: currentProfile.avatar,
      timestamp,
      text
    };

    setChatHistory(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Simulated chatbot responses based on keywords
    setTimeout(() => {
      let replyText = "I have reviewed the clinical reports associated with this context. Please keep in mind that I am an AI assistant designed to help translate medical jargon. It is best to review these results with your healthcare provider.";
      const query = text.toLowerCase();

      if (query.includes('tip') || query.includes('diet') || query.includes('lower ldl')) {
        replyText = "Here are a few clinical guidelines to lower LDL cholesterol naturally:\n\n1. **Incorporate soluble fiber**: Eat oats, kidney beans, Brussels sprouts, and pears. Fiber reduces the absorption of cholesterol into your bloodstream.\n2. **Eliminate trans fats & reduce saturated fats**: Saturated fats (found in red meat and full-fat dairy) and trans fats raise total cholesterol.\n3. **Increase Omega-3s**: Eat salmon, walnuts, and flaxseeds. While they don't lower LDL directly, they raise HDL (\"good\" cholesterol) and lower triglycerides.\n4. **Exercise**: Aim for 30 minutes of moderate activity 5 times a week to help raise HDL.";
      } else if (query.includes('glucose') || query.includes('sugar') || query.includes('diabet')) {
        replyText = "High Fasting Glucose (blood sugar) and borderline high LDL cholesterol often occur together because they share common metabolic roots, such as insulin resistance.\n\nWhen your body becomes less responsive to insulin, it struggles to clear glucose from your blood, leading to high readings. Simultaneously, this metabolic shift alters how your liver processes fats, leading to higher LDL and lower HDL. Managing diet and weight will improve both markers simultaneously.";
      } else if (query.includes('wbc') || query.includes('hematology') || query.includes('infection')) {
        replyText = "The elevated WBC (White Blood Cell) count of 14.2 x 10^9/L in your hematology panel indicates an active immune response. This is commonly seen in acute bacterial or viral infections, physical stress, or inflammation. Your doctor will likely order a differential check to determine which specific white blood cells (like neutrophils or lymphocytes) are elevated to pinpoint the cause.";
      }

      const aiMsg = {
        id: 'chat-ai-' + Date.now(),
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        text: replyText
      };

      setChatHistory(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <ReportContext.Provider
      value={{
        currentProfile,
        toggleProfile,
        reports,
        uploadReport,
        sharingLinks,
        generateShareLink,
        revokeShareLink,
        chatHistory,
        sendChatMessage,
        isTyping,
      }}
    >
      {children}
    </ReportContext.Provider>
  );
};
