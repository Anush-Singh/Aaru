import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  MessageCircle, 
  BookOpen, 
  Info, 
  Send, 
  X, 
  Activity, 
  AlertTriangle,
  Zap,
  Leaf,
  Home,
  Sparkles,
  User,
  Thermometer,
  Smile,
  Bandage,
  Brain
} from 'lucide-react';

// --- CONFIGURATION ---
// Make sure this file exists in your public folder
const USER_UPLOADED_LOGO = "logo_Aaru.png"; 
const AGENT_NAME = "Aaru";

// --- SMART LOGO COMPONENT ---
const AaruAvatar = ({ size = 40, className = "" }) => {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <img 
        src={USER_UPLOADED_LOGO} 
        alt={AGENT_NAME}
        className={`object-cover rounded-full ${className}`}
        style={{ width: size, height: size }}
        onError={() => setImgError(true)}
      />
    );
  }

  // Fallback SVG
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      <circle cx="50" cy="50" r="50" fill="#E0E7FF" />
      <path d="M50 80C50 80 20 60 20 40C20 28 30 20 40 20C46 20 49 24 50 24C51 24 54 20 60 20C70 20 80 28 80 40C80 60 50 80 50 80Z" fill="white" fillOpacity="0.9" />
      <path d="M50 80C50 80 65 65 75 50C82 38 75 25 75 25C75 25 62 18 50 25C38 32 50 80 50 80Z" fill="#818CF8" fillOpacity="0.8" />
      <text x="36" y="62" fontFamily="sans-serif" fontWeight="bold" fontSize="28" fill="#4F46E5">A</text>
    </svg>
  );
};

// --- KNOWLEDGE BASE ---
const REMEDY_DATABASE = {
  cramps: {
    category: 'Period Care',
    keywords: ['cramp', 'pain', 'hurt', 'stomach', 'ache', 'dysmenorrhea', 'pelvic'],
    title: "Menstrual Cramps",
    overview: "Pain caused by uterine contractions.",
    home_remedy: { what: "Hot Water Bottle", how: "Place on lower abdomen for 20 mins.", for: "Relaxing muscles." },
    ayurvedic_remedy: { what: "Ginger Tea", how: "Boil fresh ginger, strain and sip.", for: "Reducing inflammation." },
    when_to_see_doctor: "If pain disrupts daily life significantly."
  },
  vomiting: {
    category: 'General Health',
    keywords: ['vomit', 'nausea', 'puke', 'throw up', 'sick', 'queasy'],
    title: "Vomiting & Nausea",
    overview: "Forceful expulsion of stomach contents.",
    home_remedy: { what: "Ice Chips", how: "Suck on ice chips slowly.", for: "Hydration without upsetting stomach." },
    ayurvedic_remedy: { what: "Ginger & Lemon", how: "Mix ginger juice, lemon, and black salt.", for: "Settling digestive fire." },
    when_to_see_doctor: "If vomiting lasts >24 hrs or has blood."
  },
  dizziness: {
    category: 'General Health',
    keywords: ['dizzy', 'faint', 'spin', 'vertigo', 'lightheaded'],
    title: "Dizziness",
    overview: "Feeling unsteady or lightheaded.",
    home_remedy: { what: "Salt & Sugar Water", how: "Drink water with pinch of salt/sugar.", for: "Electrolyte balance." },
    ayurvedic_remedy: { what: "Raisin Water", how: "Soak raisins overnight, eat in morning.", for: "Boosting iron/energy." },
    when_to_see_doctor: "If accompanied by chest pain or fainting."
  },
  weakness: {
    category: 'General Health',
    keywords: ['weak', 'tired', 'fatigue', 'exhausted', 'low energy'],
    title: "General Weakness",
    overview: "Lack of physical energy.",
    home_remedy: { what: "Banana & Honey", how: "Eat a ripe banana with honey.", for: "Instant energy boost." },
    ayurvedic_remedy: { what: "Ashwagandha Milk", how: "Mix powder in warm milk at night.", for: "Building vitality." },
    when_to_see_doctor: "Chronic unexplained fatigue."
  },
  fever: {
    category: 'Acute Health',
    keywords: ['fever', 'hot', 'temperature', 'shiver'],
    title: "High Fever",
    overview: "Elevated body temperature.",
    home_remedy: { what: "Lukewarm Sponge", how: "Sponge skin with tepid water.", for: "Gentle cooling." },
    ayurvedic_remedy: { what: "Coriander Tea", how: "Boil coriander seeds and drink.", for: "Reducing internal heat." },
    when_to_see_doctor: "Fever > 103°F or lasts > 3 days."
  },
  headache: {
    category: 'General Health',
    keywords: ['headache', 'migraine', 'head hurt', 'throbbing'],
    title: "Headache",
    overview: "Pain in the head or neck region.",
    home_remedy: { what: "Dark Room & Cold Pack", how: "Rest in dark with cold compress.", for: "Reducing sensitivity." },
    ayurvedic_remedy: { what: "Ginger Mint Tea", how: "Brew ginger and fresh mint.", for: "Soothing nausea/pain." },
    when_to_see_doctor: "Sudden, severe pain or vision loss."
  },
  flu: {
    category: 'Acute Health',
    keywords: ['flu', 'cold', 'sneeze', 'cough', 'congestion'],
    title: "Cold & Flu",
    overview: "Viral respiratory infection.",
    home_remedy: { what: "Steam Inhalation", how: "Inhale steam with towel over head.", for: "Clearing sinuses." },
    ayurvedic_remedy: { what: "Golden Milk", how: "Warm milk + turmeric + black pepper.", for: "Immunity boost." },
    when_to_see_doctor: "Difficulty breathing."
  },
  digestion: {
    category: 'General Health',
    keywords: ['indigestion', 'gas', 'acid', 'stomach'],
    title: "Indigestion",
    overview: "Upset stomach or acidity.",
    home_remedy: { what: "Pomegranate Juice", how: "Drink with black salt.", for: "Balancing acid." },
    ayurvedic_remedy: { what: "Ginger & Salt", how: "Eat crushed ginger + salt before meal.", for: "Igniting digestion." },
    when_to_see_doctor: "Severe pain or bloody stool."
  },
  acne: {
    category: 'Skin',
    keywords: ['acne', 'pimple', 'skin', 'breakout'],
    title: "Acne",
    overview: "Skin inflammation.",
    home_remedy: { what: "Ice & Hygiene", how: "Apply ice, keep clean.", for: "Reducing redness." },
    ayurvedic_remedy: { what: "Neem Paste", how: "Apply crushed neem leaves.", for: "Antibacterial action." },
    when_to_see_doctor: "Deep painful cysts."
  }
};

const ChatMessage = ({ message }) => {
  const isBot = message.type === 'bot';
  return (
    <div className={`flex w-full mb-3 ${isBot ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-[90%] ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        {isBot && (
          <div className="flex-shrink-0 mr-2 mt-1">
            <AaruAvatar size={42} className="border-2 border-indigo-100 shadow-sm" />
          </div>
        )}
        <div className={`p-4 rounded-2xl shadow-sm text-sm ${isBot ? 'bg-white border border-indigo-50 text-slate-700' : 'bg-indigo-500 text-white'}`}>
          <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>
          {message.data && (
            <div className="mt-4 space-y-3">
              <div className="bg-sky-50 p-3 rounded-xl border border-sky-100">
                <h4 className="font-bold text-sky-700 text-xs mb-1 flex items-center gap-1"><Home size={14} /> 1. Home Remedy</h4>
                <div className="text-xs text-sky-900 space-y-1">
                  <p><span className="font-semibold">What:</span> {message.data.home_remedy.what}</p>
                  <p><span className="font-semibold">How:</span> {message.data.home_remedy.how}</p>
                </div>
              </div>
              <div className="bg-purple-50 p-3 rounded-xl border border-purple-100">
                <h4 className="font-bold text-purple-700 text-xs mb-1 flex items-center gap-1"><Leaf size={14} /> 2. Ayurveda</h4>
                <div className="text-xs text-purple-900 space-y-1">
                  <p><span className="font-semibold">What:</span> {message.data.ayurvedic_remedy.what}</p>
                  <p><span className="font-semibold">How:</span> {message.data.ayurvedic_remedy.how}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const LibraryCard = ({ data, expanded, onClick }) => (
  <div onClick={onClick} className="bg-white rounded-xl border border-indigo-50 overflow-hidden cursor-pointer hover:shadow-md transition-shadow mb-3 p-4">
    <div className="flex justify-between items-start mb-2">
      <div>
         <span className="inline-block px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded mb-1 bg-indigo-100 text-indigo-600">{data.category}</span>
         <h3 className="text-base font-bold text-slate-800">{data.title}</h3>
      </div>
      <Heart size={16} className="text-indigo-400"/>
    </div>
    {!expanded && <p className="text-slate-500 text-xs truncate">{data.overview}</p>}
    {expanded && (
      <div className="space-y-3 mt-2">
        <p className="text-slate-600 text-xs">{data.overview}</p>
        <div className="bg-sky-50 p-3 rounded-lg"><p className="text-xs text-sky-900"><strong>Home:</strong> {data.home_remedy.what}</p></div>
        <div className="bg-purple-50 p-3 rounded-lg"><p className="text-xs text-purple-900"><strong>Ayurveda:</strong> {data.ayurvedic_remedy.what}</p></div>
      </div>
    )}
  </div>
);

export default function CycleCareWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('chat'); 
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ type: 'bot', text: `Hi there! I'm ${AGENT_NAME}. 🌿\n\nI can help with Cramps, Vomiting, Weakness, and more. How are you feeling?` }]);
  const messagesEndRef = useRef(null);
  const [expandedCard, setExpandedCard] = useState(null);

  useEffect(() => { if (isOpen && activeTab === 'chat') messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isOpen, activeTab]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userText = input.toLowerCase();
    setMessages(prev => [...prev, { type: 'user', text: input }]);
    setInput('');

    setTimeout(() => {
      let responseText = "", responseData = null, matched = false;
      for (const [key, data] of Object.entries(REMEDY_DATABASE)) {
        if (data.keywords.some(k => userText.includes(k))) {
          responseText = `I understand. Here are gentle remedies for **${data.title}**:`;
          responseData = data;
          matched = true;
          break;
        }
      }
      if (!matched) responseText = "I'm listening. Try asking about 'Vomiting', 'Dizziness', 'Cramps', or 'Headache'.";
      setMessages(prev => [...prev, { type: 'bot', text: responseText, data: responseData }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end font-sans">
      {/* Changes made here:
        w-[90vw] md:w-[500px] -> Increased width
        h-[700px] -> Increased height
      */}
      <div 
        className={`bg-white w-[90vw] md:w-[500px] h-[700px] rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden mb-4 transition-all duration-300 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 h-0 w-0 mb-0'}`}
      >
        <div className="bg-gradient-to-r from-indigo-400 to-purple-400 p-5 flex items-center justify-between text-white shrink-0">
          <div className="flex items-center gap-4">
            <div className="relative"><AaruAvatar size={48} className="border-2 border-white/50" /><span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-indigo-500 rounded-full"></span></div>
            <div><h2 className="font-bold text-lg">{AGENT_NAME}</h2><p className="text-xs text-indigo-50 opacity-90">Your Health Companion</p></div>
          </div>
          <button onClick={() => setIsOpen(false)}><X size={20} /></button>
        </div>
        <div className="flex border-b border-slate-100">
          <button onClick={() => setActiveTab('chat')} className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 ${activeTab === 'chat' ? 'text-indigo-500 border-b-2 border-indigo-400 bg-indigo-50/30' : 'text-slate-500'}`}><MessageCircle size={16} /> Chat</button>
          <button onClick={() => setActiveTab('library')} className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 ${activeTab === 'library' ? 'text-indigo-500 border-b-2 border-indigo-400 bg-indigo-50/30' : 'text-slate-500'}`}><BookOpen size={16} /> Library</button>
        </div>
        <div className="flex-1 overflow-y-auto bg-slate-50/50 p-5">
          {activeTab === 'chat' ? (
            <div className="space-y-4">{messages.map((m, i) => <ChatMessage key={i} message={m} />)}<div ref={messagesEndRef} /></div>
          ) : (
            <div className="space-y-3">{Object.entries(REMEDY_DATABASE).map(([k, d]) => <LibraryCard key={k} data={d} expanded={expandedCard === k} onClick={() => setExpandedCard(expandedCard === k ? null : k)} />)}</div>
          )}
        </div>
        {activeTab === 'chat' && (
          <div className="p-4 bg-white border-t border-slate-100">
            <form onSubmit={handleSendMessage} className="relative flex items-center">
              <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask Aaru something..." className="w-full pl-5 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-indigo-400" />
              <button type="submit" disabled={!input.trim()} className="absolute right-2 p-2 bg-indigo-500 text-white rounded-full hover:bg-indigo-600 disabled:opacity-50"><Send size={18} /></button>
            </form>
          </div>
        )}
      </div>
      
      {/* Changes made here:
        h-24 w-24 -> Increased button size (was 20)
        Avatar size={96} -> Increased icon size
      */}
      <button onClick={() => setIsOpen(!isOpen)} className="group relative h-24 w-24 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center overflow-hidden border-4 border-white ring-2 ring-indigo-100 bg-indigo-400">
        {isOpen ? <X className="text-white" size={36} /> : <AaruAvatar size={96} className="w-full h-full opacity-90 transition-opacity" />}
      </button>
    </div>
  );
}