import { useState, useRef, useEffect } from "react";
import {
  LayoutDashboard, Users, Shield, Bell, TrendingUp, FileText,
  BarChart2, Settings, LogOut, Search, ChevronDown, Menu, X,
  Sun, Moon, Plus, Eye, Edit, Trash2, Filter, Calendar,
  IndianRupee, Award, AlertCircle, CheckCircle, Clock,
  UserCheck, Phone, ChevronRight, Gift, Cake, Star,
  Home, MapPin, Mic, Sparkles, Send, Bot, User, Copy,
  ThumbsUp, RefreshCw, MessageSquare, Zap, Target, TrendingDown,
  ChevronUp, Minimize2, Maximize2
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";

// ── Dummy Data ──

const monthlyData = [
  { month: "Jan", commission: 42000, premiums: 185000 },
  { month: "Feb", commission: 38000, premiums: 162000 },
  { month: "Mar", commission: 55000, premiums: 210000 },
  { month: "Apr", commission: 48000, premiums: 195000 },
  { month: "May", commission: 62000, premiums: 240000 },
  { month: "Jun", commission: 71000, premiums: 275000 },
  { month: "Jul", commission: 65000, premiums: 258000 },
  { month: "Aug", commission: 79000, premiums: 310000 },
  { month: "Sep", commission: 83000, premiums: 325000 },
  { month: "Oct", commission: 91000, premiums: 355000 },
  { month: "Nov", commission: 87000, premiums: 340000 },
  { month: "Dec", commission: 98000, premiums: 385000 },
];

const customers = [
  { id:1, name:"Rajesh Kumar",   mobile:"9876543210", policy:"LIC-TRM-2847", premium:"₹12,500", due:"15 Jul 2025", status:"Active"   },
  { id:2, name:"Priya Sharma",   mobile:"9123456780", policy:"LIC-END-1923", premium:"₹8,200",  due:"22 Jul 2025", status:"Active"   },
  { id:3, name:"Arun Patel",     mobile:"9988776655", policy:"LIC-WHL-3341", premium:"₹22,000", due:"10 Jul 2025", status:"Overdue"  },
  { id:4, name:"Sunita Reddy",   mobile:"9765432109", policy:"LIC-TRM-0092", premium:"₹6,750",  due:"30 Jul 2025", status:"Upcoming" },
  { id:5, name:"Vikram Singh",   mobile:"9654321087", policy:"LIC-END-2210", premium:"₹18,400", due:"5 Aug 2025",  status:"Active"   },
  { id:6, name:"Meena Iyer",     mobile:"9543210976", policy:"LIC-WHL-1189", premium:"₹31,000", due:"12 Jul 2025", status:"Paid"     },
];

const policies = [
  { name:"Digi Term Plan",     number:"LIC-DTP-001", sum:"₹50,00,000",   premium:"₹12,500/yr", term:"20 Years", type:"Term",        tag:"Popular"     },
  { name:"New Tech Term",      number:"LIC-NTT-002", sum:"₹1,00,00,000", premium:"₹18,200/yr", term:"30 Years", type:"Term",        tag:"New"         },
  { name:"Jeevan Anand",       number:"LIC-JA-003",  sum:"₹25,00,000",   premium:"₹8,750/yr",  term:"15 Years", type:"Endowment",   tag:""            },
  { name:"Jeevan Labh",        number:"LIC-JL-004",  sum:"₹10,00,000",   premium:"₹5,400/yr",  term:"16 Years", type:"Endowment",   tag:""            },
  { name:"Money Back Plan",    number:"LIC-MBP-005", sum:"₹20,00,000",   premium:"₹14,000/yr", term:"25 Years", type:"Money Back",  tag:"Best Seller" },
  { name:"New Jeevan Shanti",  number:"LIC-NJS-006", sum:"₹40,00,000",   premium:"₹22,000/yr", term:"Lifetime", type:"Pension",     tag:""            },
];

const reminders = [
  { customer:"Arun Patel",   policy:"LIC-WHL-3341", due:"10 Jul 2025", amount:"₹22,000", status:"Overdue"  },
  { customer:"Sunita Reddy", policy:"LIC-TRM-0092", due:"15 Jul 2025", amount:"₹6,750",  status:"Upcoming" },
  { customer:"Rajesh Kumar", policy:"LIC-TRM-2847", due:"22 Jul 2025", amount:"₹12,500", status:"Upcoming" },
  { customer:"Meena Iyer",   policy:"LIC-WHL-1189", due:"12 Jun 2025", amount:"₹31,000", status:"Paid"     },
  { customer:"Priya Sharma", policy:"LIC-END-1923", due:"28 Jul 2025", amount:"₹8,200",  status:"Upcoming" },
];

const leads = {
  "New Leads":  [{ name:"Deepak Nair",  phone:"9871234560", interest:"Term Plan"  }, { name:"Ananya Das",   phone:"9760123456", interest:"Endowment" }],
  "Interested": [{ name:"Karan Mehta",  phone:"9650987654", interest:"Money Back" }, { name:"Pooja Joshi",  phone:"9540876543", interest:"Pension"    }, { name:"Rohit Gupta", phone:"9430765432", interest:"Term Plan" }],
  "Follow Up":  [{ name:"Sanjay Verma", phone:"9320654321", interest:"Endowment" }],
  "Converted":  [{ name:"Lakshmi Rao",  phone:"9210543210", interest:"Jeevan Anand" }, { name:"Nitin Chopra", phone:"9100432109", interest:"Digi Term"  }, { name:"Rekha Pillai",phone:"9090321098", interest:"New Tech Term" }],
};

const birthdays = [
  { name:"Rajesh Kumar", date:"10 Jul", policy:"LIC-TRM-2847" },
  { name:"Priya Sharma", date:"14 Jul", policy:"LIC-END-1923" },
  { name:"Vikram Singh", date:"19 Jul", policy:"LIC-END-2210" },
];

const notifications = [
  { text:"Arun Patel's premium is overdue by 5 days",  type:"error"   },
  { text:"Policy maturity alert: Meena Iyer",          type:"warn"    },
  { text:"New lead assigned: Deepak Nair",             type:"info"    },
  { text:"Commission credited ₹91,000 for October",   type:"success" },
];

const navLinks = ["About Us","Products","Group Business","Customer Services","Investor Relations","IIO GIFT City","NRI","NPS"];

// ── AI Quick Prompts ──

const AI_QUICK_PROMPTS = [
  { label:"Risk Summary", icon: AlertCircle, color:"#e53e3e", prompt:"Analyze my customer portfolio and give me a risk summary. I have 248 customers, 312 active policies. Overdue premiums: Arun Patel (LIC-WHL-3341, ₹22,000 overdue), upcoming: Sunita Reddy, Rajesh Kumar, Priya Sharma. Give a concise risk assessment and top 3 action items." },
  { label:"Policy Recommendation", icon: Target, color:"#003B7A", prompt:"Based on LIC's current product portfolio, recommend the best policies for a 35-year-old salaried professional with ₹50,000/year premium budget, who wants to protect family and build wealth. Keep it concise with 3 recommendations." },
  { label:"Follow-up Message", icon: MessageSquare, color:"#16a34a", prompt:"Write a professional WhatsApp follow-up message in Hindi-English mix for Arun Patel whose LIC premium of ₹22,000 for policy LIC-WHL-3341 is 5 days overdue. Friendly but firm tone. Keep it under 100 words." },
  { label:"Commission Insight", icon: TrendingUp, color:"#7C3AED", prompt:"My monthly commissions this year: Jan-Dec ₹98K. Analyze this trend and give me a brief forecast for Q1 next year with growth tips." },
  { label:"Birthday Message", icon: Cake, color:"#EC4899", prompt:"Write a warm birthday message for my LIC policyholder Rajesh Kumar (policy LIC-TRM-2847). Include a subtle reminder about his policy coverage and that I'm here if he needs to review his coverage. Keep it personal and warm, under 80 words." },
  { label:"Lead Strategy", icon: Zap, color:"#D97706", prompt:"I have 3 leads in Follow Up stage: Sanjay Verma (interested in Endowment). My Converted stage has 3 leads. My Interested stage has 3 leads. Give me a specific 5-step strategy to convert my Follow Up leads faster this week." },
];



const statusColor = s => {
  if (s==="Paid")     return "bg-green-100 text-green-700 border border-green-200";
  if (s==="Upcoming") return "bg-amber-100 text-amber-700 border border-amber-200";
  if (s==="Overdue")  return "bg-red-100   text-red-700   border border-red-200";
  return "bg-blue-100 text-blue-700 border border-blue-200";
};

const fmt = n => new Intl.NumberFormat("en-IN").format(n);

// ── LIC Logo ──

function LicLogo({ size=44 }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:6 }}>
      <div style={{ width:size, height:size, background:"#003B7A", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", border:"2px solid #F7C600" }}>
        <span style={{ color:"#F7C600", fontWeight:900, fontSize:size*0.32, letterSpacing:"-0.5px" }}>LIC</span>
      </div>
      <div style={{ lineHeight:1.2 }}>
        <div style={{ fontWeight:800, fontSize:14, color:"#003B7A", letterSpacing:"0.5px" }}>Zindagi ke Saath Bhi</div>
        <div style={{ fontWeight:700, fontSize:10, color:"#003B7A", letterSpacing:"0.3px" }}>Zindagi ke Baad Bhi</div>
        <div style={{ fontWeight:500, fontSize:8, color:"#666", letterSpacing:"0.2px" }}>LIFE INSURANCE CORPORATION</div>
      </div>
    </div>
  );
}

// ── Policy Card ──

function PolicyCard({ p }) {
  return (
    <div style={{ background:"#fff", borderRadius:12, border:"1px solid #e0e7ef", boxShadow:"0 2px 12px rgba(0,59,122,0.07)", overflow:"hidden", display:"flex", flexDirection:"column", transition:"box-shadow 0.2s, transform 0.2s" }}
      onMouseEnter={e=>{e.currentTarget.style.boxShadow="0 8px 32px rgba(0,59,122,0.16)";e.currentTarget.style.transform="translateY(-3px)"}}
      onMouseLeave={e=>{e.currentTarget.style.boxShadow="0 2px 12px rgba(0,59,122,0.07)";e.currentTarget.style.transform="translateY(0)"}}>
      <div style={{ background:"#003B7A", padding:"14px 16px 10px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-20, top:-20, width:80, height:80, background:"#F7C600", opacity:0.15, borderRadius:"50%" }} />
        <div style={{ position:"absolute", right:10, bottom:-10, width:50, height:50, background:"#F7C600", opacity:0.1, borderRadius:"50%" }} />
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", position:"relative", zIndex:1 }}>
          <div>
            <div style={{ display:"flex", gap:6, marginBottom:6, flexWrap:"wrap" }}>
              <span style={{ fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:99, background:p.tag?"#F7C600":"rgba(255,255,255,0.15)", color:p.tag?"#003B7A":"rgba(255,255,255,0.9)" }}>{p.tag || p.type}</span>
              {p.tag && <span style={{ fontSize:10, fontWeight:600, padding:"2px 8px", borderRadius:99, background:"rgba(255,255,255,0.15)", color:"rgba(255,255,255,0.9)" }}>{p.type}</span>}
            </div>
            <div style={{ fontWeight:800, fontSize:15, color:"#fff", lineHeight:1.3 }}>{p.name}</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)", marginTop:2, fontFamily:"monospace" }}>{p.number}</div>
          </div>
          <Shield size={28} color="rgba(247,198,0,0.5)" style={{ flexShrink:0 }} />
        </div>
      </div>
      <div style={{ padding:"12px 16px", flex:1, display:"flex", flexDirection:"column", gap:8 }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:6 }}>
          {[["Sum Assured",p.sum],["Premium",p.premium],["Term",p.term]].map(([k,v])=>(
            <div key={k} style={{ background:"#F0F4FA", borderRadius:8, padding:"6px 8px", textAlign:"center" }}>
              <div style={{ fontSize:9, color:"#888", marginBottom:2 }}>{k}</div>
              <div style={{ fontSize:11, fontWeight:700, color:"#003B7A" }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ display:"flex", gap:8, marginTop:4 }}>
          <button style={{ flex:1, fontSize:11, fontWeight:700, padding:"8px 0", borderRadius:8, border:"2px solid #003B7A", background:"transparent", color:"#003B7A", cursor:"pointer" }}>View Details</button>
          <button style={{ flex:1, fontSize:11, fontWeight:700, padding:"8px 0", borderRadius:8, border:"none", background:"#F7C600", color:"#003B7A", cursor:"pointer" }}>Update Policy</button>
        </div>
      </div>
    </div>
  );
}

// ── AI Chat Message ──

function ChatMessage({ msg, onCopy }) {
  const isAI = msg.role === "assistant";
  return (
    <div style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:16,
      flexDirection: isAI ? "row" : "row-reverse" }}>
      {/* Avatar */}
      <div style={{ width:30, height:30, borderRadius:8, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center",
        background: isAI ? "linear-gradient(135deg,#003B7A,#0052a8)" : "#F7C600" }}>
        {isAI ? <Bot size={14} color="#F7C600" /> : <User size={14} color="#003B7A" />}
      </div>
      {/* Bubble */}
      <div style={{ maxWidth:"80%", position:"relative" }}>
        <div style={{
          background: isAI ? "#fff" : "#003B7A",
          color: isAI ? "#1a1a2e" : "#fff",
          padding:"10px 14px", borderRadius: isAI ? "4px 12px 12px 12px" : "12px 4px 12px 12px",
          fontSize:13, lineHeight:1.6,
          boxShadow: isAI ? "0 2px 12px rgba(0,59,122,0.08)" : "0 2px 12px rgba(0,59,122,0.2)",
          border: isAI ? "1px solid #E5EAF2" : "none",
          whiteSpace:"pre-wrap"
        }}>
          {msg.content}
        </div>
        {isAI && (
          <button onClick={() => onCopy(msg.content)} style={{ marginTop:4, padding:"2px 8px", fontSize:10, color:"#888", background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:3 }}>
            <Copy size={10} /> Copy
          </button>
        )}
        {msg.loading && (
          <div style={{ display:"flex", gap:4, padding:"10px 14px", background:"#fff", borderRadius:"4px 12px 12px 12px", border:"1px solid #E5EAF2", boxShadow:"0 2px 12px rgba(0,59,122,0.08)" }}>
            {[0,1,2].map(i => (
              <div key={i} style={{ width:6, height:6, borderRadius:"50%", background:"#003B7A", animation:`bounce 1.2s ease-in-out ${i*0.2}s infinite` }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── AI Assistant Panel ──

function AIAssistantPanel({ dark, onClose, minimized, onToggleMinimize }) {
  const [messages, setMessages] = useState([
    { role:"assistant", content:"Namaste! 🙏 I'm your LIC AI Assistant. I can help you:\n\n• Summarize customer risk\n• Recommend policies for leads\n• Draft follow-up messages\n• Analyze commission trends\n• Answer LIC product questions\n\nTry a quick action below or ask me anything!" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const cardBg = dark ? "#1F2937" : "#fff";
  const border = dark ? "#374151" : "#E5EAF2";
  const txt = dark ? "#F3F4F6" : "#1a1a2e";
  const sub = dark ? "#9CA3AF" : "#6B7280";

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior:"smooth" });
  }, [messages]);

  const sendMessage = async (text) => {
    if (!text.trim() || loading) return;
    const userMsg = { role:"user", content:text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // Add loading indicator
    setMessages(prev => [...prev, { role:"assistant", content:"", loading:true }]);

    try {
      const conversationHistory = [...messages, userMsg].map(m => ({
        role: m.role,
        content: m.content
      }));

      const response = await fetch("http://localhost:3001/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
       body: JSON.stringify({
  message: text
})
      });

      const data = await response.json();
      const aiText = data.reply || "Sorry, I couldn't generate a response. Please try again.";

      setMessages(prev => {
        const updated = prev.filter(m => !m.loading);
        return [...updated, { role:"assistant", content:aiText }];
      });
    } catch (err) {
      setMessages(prev => {
        const updated = prev.filter(m => !m.loading);
        return [...updated, { role:"assistant", content:"❌ Connection error. Please check your API key configuration and try again." }];
      });
    }
    setLoading(false);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text).catch(() => {});
  };

  const handleClear = () => {
    setMessages([{ role:"assistant", content:"Chat cleared. How can I assist you today?" }]);
  };

  return (
    <div style={{
      position:"fixed", bottom:20, right:20, zIndex:1000,
      width: minimized ? 280 : 420,
      boxShadow:"0 20px 60px rgba(0,59,122,0.2), 0 4px 20px rgba(0,0,0,0.1)",
      borderRadius:16, overflow:"hidden",
      border:`1px solid ${border}`,
      transition:"width 0.3s ease, height 0.3s ease",
      fontFamily:"'Segoe UI',system-ui,sans-serif"
    }}>
      {/* Header */}
      <div style={{ background:"linear-gradient(135deg,#003B7A,#0052a8)", padding:"12px 16px", display:"flex", alignItems:"center", gap:10 }}>
        <div style={{ width:32, height:32, borderRadius:8, background:"rgba(247,198,0,0.2)", border:"1.5px solid rgba(247,198,0,0.5)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <Sparkles size={14} color="#F7C600" />
        </div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#fff" }}>LIC AI Assistant</div>
          {!minimized && <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)" }}>Powered by Claude • Always available</div>}
        </div>
        <div style={{ display:"flex", gap:6 }}>
          {!minimized && (
            <button onClick={handleClear} title="Clear chat" style={{ width:26, height:26, borderRadius:6, background:"rgba(255,255,255,0.1)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,0.7)" }}>
              <RefreshCw size={12} />
            </button>
          )}
          <button onClick={onToggleMinimize} style={{ width:26, height:26, borderRadius:6, background:"rgba(255,255,255,0.1)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,0.7)" }}>
            {minimized ? <Maximize2 size={12} /> : <Minimize2 size={12} />}
          </button>
          <button onClick={onClose} style={{ width:26, height:26, borderRadius:6, background:"rgba(255,255,255,0.1)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,0.7)" }}>
            <X size={12} />
          </button>
        </div>
      </div>

      {!minimized && (
        <>
          {/* Quick Actions */}
          <div style={{ background: dark ? "#111827" : "#F8FAFD", padding:"10px 12px", borderBottom:`1px solid ${border}`, display:"flex", gap:6, overflowX:"auto" }}>
            {AI_QUICK_PROMPTS.map(({ label, icon:Icon, color, prompt }) => (
              <button key={label} onClick={() => sendMessage(prompt)}
                style={{ display:"flex", alignItems:"center", gap:5, padding:"5px 10px", borderRadius:99, border:`1px solid ${border}`, background:cardBg, color, fontSize:11, fontWeight:600, cursor:"pointer", whiteSpace:"nowrap", flexShrink:0, transition:"all 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.background = color; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = color; }}
                onMouseLeave={e => { e.currentTarget.style.background = cardBg; e.currentTarget.style.color = color; e.currentTarget.style.borderColor = border; }}>
                <Icon size={10} />
                {label}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div style={{ height:340, overflowY:"auto", padding:"16px 12px", background: dark ? "#111827" : "#F8FAFD" }}>
            {messages.map((msg, i) => (
              !msg.loading ? (
                <ChatMessage key={i} msg={msg} onCopy={handleCopy} />
              ) : (
                <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:16 }}>
                  <div style={{ width:30, height:30, borderRadius:8, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", background:"linear-gradient(135deg,#003B7A,#0052a8)" }}>
                    <Bot size={14} color="#F7C600" />
                  </div>
                  <div style={{ background:"#fff", border:"1px solid #E5EAF2", borderRadius:"4px 12px 12px 12px", padding:"12px 16px", display:"flex", gap:5, alignItems:"center" }}>
                    {[0,1,2].map(j => (
                      <div key={j} style={{ width:6, height:6, borderRadius:"50%", background:"#003B7A",
                        animation:`bounce 1.2s ease-in-out ${j*0.2}s infinite` }} />
                    ))}
                  </div>
                </div>
              )
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div style={{ padding:"10px 12px", background:cardBg, borderTop:`1px solid ${border}`, display:"flex", gap:8, alignItems:"center" }}>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
              placeholder="Ask about policies, customers, leads..."
              style={{ flex:1, padding:"8px 12px", borderRadius:8, border:`1px solid ${border}`, background: dark ? "#1F2937" : "#F5F7FA", color:txt, fontSize:12, outline:"none", fontFamily:"inherit" }}
            />
            <button onClick={() => sendMessage(input)} disabled={loading || !input.trim()}
              style={{ width:36, height:36, borderRadius:8, border:"none", background: input.trim() && !loading ? "#003B7A" : "#ccc", color:"#fff", cursor: input.trim() && !loading ? "pointer" : "default", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"background 0.15s" }}>
              <Send size={14} />
            </button>
          </div>
        </>
      )}

      {/* Minimized preview */}
      {minimized && (
        <div style={{ background:cardBg, padding:"10px 16px", display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ width:8, height:8, borderRadius:"50%", background:"#22c55e", flexShrink:0 }} />
          <span style={{ fontSize:12, color:sub }}>AI Assistant ready</span>
        </div>
      )}
    </div>
  );
}


// ── AI Insight Card (inline in dashboard) ──

function AIInsightCard({ dark, onOpenChat }) {
  const [insight, setInsight] = useState("");
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const cardBg = dark ? "#1F2937" : "#fff";
  const border = dark ? "#374151" : "#E5EAF2";
  const txt = dark ? "#F3F4F6" : "#1a1a2e";
  const sub = dark ? "#9CA3AF" : "#6B7280";

  const generateInsight = async () => {
    setLoading(true);
    setGenerated(true);
    try {
      const res = await fetch("http://localhost:3001/api/chat", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:1000,
          messages:[{
            role:"user",
            content:`You are an LIC agent assistant. Generate a brief daily briefing for agent Ravi Kumar. Today's data:
- 1 overdue premium: Arun Patel, ₹22,000 (5 days overdue)
- 3 upcoming premiums this week: Sunita Reddy (₹6,750), Rajesh Kumar (₹12,500), Priya Sharma (₹8,200)
- Commission this month: ₹91,000 (+18% vs last month)
- 3 leads in Follow Up stage, 3 Converted
- Upcoming birthday: Rajesh Kumar on 10 Jul

Write a crisp 4-5 line morning briefing with the most important actions for today. Start with "Good morning, Ravi ji! ☀️". Be specific and actionable. No markdown headers, just flowing text with bullet points for actions.`
          }]
        })
      });
      const data = await res.json();
      setInsight(data.reply || "Could not load insight.");
    } catch {
      setInsight("❌ Could not load AI insight. Check API configuration.");
    }
    setLoading(false);
  };

  return (
    <div style={{ background:"linear-gradient(135deg,#003B7A 0%,#0052a8 50%,#003B7A 100%)", borderRadius:12, padding:"20px 24px", position:"relative", overflow:"hidden" }}>
      {/* Decorative */}
      <div style={{ position:"absolute", right:-30, top:-30, width:120, height:120, background:"rgba(247,198,0,0.1)", borderRadius:"50%" }} />
      <div style={{ position:"absolute", right:30, bottom:-20, width:80, height:80, background:"rgba(247,198,0,0.08)", borderRadius:"50%" }} />

      <div style={{ position:"relative", zIndex:1 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:32, height:32, borderRadius:8, background:"rgba(247,198,0,0.2)", border:"1px solid rgba(247,198,0,0.4)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Sparkles size={15} color="#F7C600" />
            </div>
            <div>
              <div style={{ fontSize:13, fontWeight:700, color:"#fff" }}>AI Daily Briefing</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)" }}>Powered by Claude</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            {generated && !loading && (
              <button onClick={generateInsight} style={{ padding:"5px 10px", borderRadius:6, background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.2)", color:"rgba(255,255,255,0.8)", fontSize:11, cursor:"pointer", display:"flex", alignItems:"center", gap:4 }}>
                <RefreshCw size={10} /> Refresh
              </button>
            )}
            <button onClick={onOpenChat} style={{ padding:"5px 12px", borderRadius:6, background:"rgba(247,198,0,0.2)", border:"1px solid rgba(247,198,0,0.4)", color:"#F7C600", fontSize:11, cursor:"pointer", fontWeight:600, display:"flex", alignItems:"center", gap:4 }}>
              <MessageSquare size={10} /> Open Chat
            </button>
          </div>
        </div>

        {!generated ? (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"16px 0", gap:10 }}>
            <div style={{ color:"rgba(255,255,255,0.7)", fontSize:13, textAlign:"center" }}>Get your AI-powered daily briefing with today's priorities, alerts, and action items.</div>
            <button onClick={generateInsight}
              style={{ padding:"9px 24px", borderRadius:8, background:"#F7C600", border:"none", color:"#003B7A", fontWeight:700, fontSize:13, cursor:"pointer", display:"flex", alignItems:"center", gap:6 }}>
              <Sparkles size={14} /> Generate Today's Briefing
            </button>
          </div>
        ) : loading ? (
          <div style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 0" }}>
            <div style={{ display:"flex", gap:4 }}>
              {[0,1,2].map(i => <div key={i} style={{ width:6, height:6, borderRadius:"50%", background:"#F7C600", animation:`bounce 1.2s ease-in-out ${i*0.2}s infinite` }} />)}
            </div>
            <span style={{ color:"rgba(255,255,255,0.7)", fontSize:12 }}>Generating your briefing...</span>
          </div>
        ) : (
          <div style={{ color:"rgba(255,255,255,0.92)", fontSize:13, lineHeight:1.7, whiteSpace:"pre-wrap" }}>{insight}</div>
        )}
      </div>
    </div>
  );
}

// ── Main Dashboard ──

export default function LICDashboard() {
  const [dark, setDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [aiOpen, setAiOpen] = useState(false);
  const [aiMinimized, setAiMinimized] = useState(false);
  const [activePolicyTab, setActivePolicyTab] = useState("All Plans");

  const bg    = dark ? "#111827" : "#F0F4FA";
  const cardBg= dark ? "#1F2937" : "#fff";
  const border= dark ? "#374151" : "#E5EAF2";
  const txt   = dark ? "#F3F4F6" : "#1a1a2e";
  const sub   = dark ? "#9CA3AF" : "#6B7280";
  const rowHover = dark ? "rgba(255,255,255,0.03)" : "rgba(0,59,122,0.03)";

  const policyTabs = ["All Plans","Protect my Family","Wealth Creation","Children's Future","Retirement Planning"];
  const policyFilter = {
    "All Plans": policies,
    "Protect my Family": policies.filter(p => p.type === "Term"),
    "Wealth Creation": policies.filter(p => p.type === "Endowment" || p.type === "Money Back"),
    "Children's Future": policies.filter(p => p.type === "Endowment"),
    "Retirement Planning": policies.filter(p => p.type === "Pension"),
  };

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchQ.toLowerCase()) ||
    c.policy.toLowerCase().includes(searchQ.toLowerCase())
  );

  const navItems = [
    { label:"Dashboard",  icon:LayoutDashboard },
    { label:"Customers",  icon:Users           },
    { label:"Policies",   icon:Shield          },
    { label:"Reminders",  icon:Bell            },
    { label:"Leads",      icon:UserCheck       },
    { label:"Commission", icon:IndianRupee     },
    { label:"Documents",  icon:FileText        },
    { label:"Reports",    icon:BarChart2       },
    { label:"Settings",   icon:Settings        },
  ];

  const statCards = [
    { label:"Total Customers",   value:"248",  change:"+12%", icon:Users,        pos:true  },
    { label:"Active Policies",   value:"312",  change:"+8%",  icon:Shield,       pos:true  },
    { label:"Premiums Due",      value:"₹4.2L",change:"-3%",  icon:AlertCircle,  pos:false },
    { label:"Monthly Commission",value:"₹91K", change:"+18%", icon:IndianRupee,  pos:true  },
  ];

  return (
    <div style={{ minHeight:"100vh", background:bg, fontFamily:"'Segoe UI',system-ui,sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width:4px; height:4px; }
        ::-webkit-scrollbar-track { background:transparent; }
        ::-webkit-scrollbar-thumb { background:#CBD5E1; border-radius:99px; }
        .lic-sidebar { transition: width 0.25s ease; }
        .nav-link:hover { color: #003B7A !important; background: #F0F4FA !important; }
        .sidebar-item:hover { background: rgba(247,198,0,0.1) !important; }
        .row-hover:hover { background: ${rowHover} !important; }
        .card-hover { transition: box-shadow 0.2s, transform 0.2s; }
        .card-hover:hover { box-shadow: 0 8px 32px rgba(0,59,122,0.14) !important; transform: translateY(-2px); }
        .btn-primary { background: #003B7A; color: #fff; border: none; border-radius: 6px; padding: 8px 20px; font-weight: 700; font-size: 13px; cursor: pointer; transition: background 0.15s; }
        .btn-primary:hover { background: #002a5a; }
        .btn-yellow { background: #F7C600; color: #003B7A; border: none; border-radius: 6px; padding: 8px 20px; font-weight: 700; font-size: 13px; cursor: pointer; }
        .btn-yellow:hover { background: #e6b800; }
        @keyframes ticker { 0%{transform:translateX(100%)} 100%{transform:translateX(-100%)} }
        @keyframes bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-6px)} }
        @keyframes fadeInUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        .ai-fab { animation: fadeInUp 0.4s ease; }
        .policy-tab-active { background:#003B7A !important; color:#fff !important; border-color:#003B7A !important; }
      `}</style>

      
      <aside className="lic-sidebar" style={{
        position:"fixed", top:0, left:0, height:"100%", zIndex:40,
        background:"#003B7A", display:"flex", flexDirection:"column",
        width: sidebarOpen ? 220 : 64, overflow:"hidden",
        borderRight:"2px solid rgba(247,198,0,0.3)"
      }}>
        <div style={{ padding:"14px 12px", borderBottom:"1px solid rgba(255,255,255,0.1)", minHeight:68, display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:40, height:40, background:"#F7C600", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, boxShadow:"0 2px 10px rgba(247,198,0,0.4)" }}>
            <span style={{ fontWeight:900, fontSize:12, color:"#003B7A" }}>LIC</span>
          </div>
          <div style={{ overflow:"hidden", opacity: sidebarOpen?1:0, transition:"opacity 0.2s", whiteSpace:"nowrap" }}>
            <div style={{ fontWeight:800, fontSize:13, color:"#fff" }}>Agent Portal</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.5)" }}>LIC India</div>
          </div>
        </div>
        <nav style={{ flex:1, padding:"8px 8px", display:"flex", flexDirection:"column", gap:2, overflowY:"auto" }}>
          {navItems.map(({ label, icon:Icon }) => {
            const active = activeSection === label;
            return (
              <button key={label} className="sidebar-item" onClick={()=>{setActiveSection(label);setSidebarOpen(false)}}
                style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 10px", borderRadius:8, border:"none", cursor:"pointer", textAlign:"left", width:"100%",
                  background: active ? "#F7C600" : "transparent",
                  color: active ? "#003B7A" : "rgba(255,255,255,0.8)",
                  fontWeight: active ? 700 : 500, fontSize:13 }}>
                <Icon size={18} style={{ flexShrink:0 }} />
                <span style={{ whiteSpace:"nowrap", opacity:sidebarOpen?1:0, transition:"opacity 0.15s" }}>{label}</span>
              </button>
            );
          })}

          {/* AI Button in sidebar */}
          <button onClick={() => { setAiOpen(true); setAiMinimized(false); setSidebarOpen(false); }}
            style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 10px", borderRadius:8, border:"1px solid rgba(247,198,0,0.3)", cursor:"pointer", textAlign:"left", width:"100%", marginTop:8,
              background:"rgba(247,198,0,0.1)", color:"#F7C600", fontWeight:700, fontSize:13 }}>
            <Sparkles size={18} style={{ flexShrink:0 }} />
            <span style={{ whiteSpace:"nowrap", opacity:sidebarOpen?1:0, transition:"opacity 0.15s" }}>AI Assistant</span>
          </button>
        </nav>
        <div style={{ padding:"8px", borderTop:"1px solid rgba(255,255,255,0.1)" }}>
          <button style={{ display:"flex", alignItems:"center", gap:12, padding:"10px", borderRadius:8, border:"none", cursor:"pointer", width:"100%", background:"transparent", color:"#f87171", fontWeight:600, fontSize:13 }}>
            <LogOut size={18} />
            <span style={{ whiteSpace:"nowrap", opacity:sidebarOpen?1:0 }}>Logout</span>
          </button>
        </div>
      </aside>

      {sidebarOpen && <div onClick={()=>setSidebarOpen(false)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.4)", zIndex:30 }} />}

      
      <div style={{ marginLeft: 64, display:"flex", flexDirection:"column", minHeight:"100vh" }}>

        {/* TOP NAVBAR */}
        <header style={{ position:"sticky", top:0, zIndex:20, background:cardBg, borderBottom:`1px solid ${border}`, boxShadow:"0 2px 12px rgba(0,0,0,0.06)" }}>
          <div style={{ background:"#fff", borderBottom:"1px solid #e5eaf2", padding:"4px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:12 }}>
            <div style={{ display:"flex", alignItems:"center", gap:16 }}>
              <button onClick={()=>setSidebarOpen(!sidebarOpen)} style={{ background:"none", border:"none", cursor:"pointer", color:"#003B7A", display:"flex" }}>
                <Menu size={20} />
              </button>
              <LicLogo size={36} />
            </div>
            <div style={{ flex:1, maxWidth:340, display:"flex", alignItems:"center", gap:6, background:dark?"#374151":"#f5f7fa", border:`1px solid ${border}`, borderRadius:6, padding:"5px 10px" }}>
              <Search size={15} color={sub} />
              <input value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder="Search..."
                style={{ background:"transparent", border:"none", outline:"none", fontSize:13, flex:1, color:txt }} />
              <Mic size={14} color={sub} />
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ fontSize:12, color:"#003B7A", fontWeight:600 }}>8976862090</div>
              <div style={{ fontSize:12, color:"#666" }}>+91-22-68276827</div>
              <button style={{ display:"flex", alignItems:"center", gap:5, fontSize:12, color:"#003B7A", background:"none", border:"none", cursor:"pointer", fontWeight:600 }}>
                <MapPin size={13} />Branch Locator
              </button>

              {/* AI Assistant button in navbar */}
              <button onClick={() => { setAiOpen(true); setAiMinimized(false); }}
                style={{ display:"flex", alignItems:"center", gap:5, padding:"5px 10px", borderRadius:6, border:"1px solid rgba(247,198,0,0.5)", background:"rgba(0,59,122,0.06)", cursor:"pointer", color:"#003B7A", fontSize:12, fontWeight:700 }}>
                <Sparkles size={13} color="#F7C600" />
                <span>AI</span>
              </button>

              <button onClick={()=>setDark(!dark)} style={{ padding:"5px 8px", borderRadius:6, border:`1px solid ${border}`, background:"transparent", cursor:"pointer", color:txt, display:"flex", alignItems:"center" }}>
                {dark ? <Sun size={15}/> : <Moon size={15}/>}
              </button>
              <div style={{ position:"relative" }}>
                <button onClick={()=>setNotifOpen(!notifOpen)} style={{ padding:"5px 8px", borderRadius:6, border:`1px solid ${border}`, background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", color:txt }}>
                  <Bell size={15} />
                  <span style={{ position:"absolute", top:3, right:3, width:7, height:7, background:"#e53e3e", borderRadius:"50%", border:"1px solid #fff" }} />
                </button>
                {notifOpen && (
                  <div style={{ position:"absolute", right:0, top:38, width:300, background:cardBg, border:`1px solid ${border}`, borderRadius:10, boxShadow:"0 8px 32px rgba(0,0,0,0.15)", zIndex:99, padding:12 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                      <span style={{ fontWeight:700, fontSize:13, color:txt }}>Notifications</span>
                      <span style={{ fontSize:11, color:"#003B7A", cursor:"pointer", fontWeight:600 }}>Mark all read</span>
                    </div>
                    {notifications.map((n,i)=>(
                      <div key={i} style={{ display:"flex", gap:8, padding:"7px 8px", borderRadius:8, marginBottom:4, background:dark?"#374151":"#f8fafc", alignItems:"flex-start" }}>
                        <div style={{ width:8, height:8, borderRadius:"50%", marginTop:4, flexShrink:0,
                          background: n.type==="error"?"#e53e3e":n.type==="warn"?"#F7C600":n.type==="success"?"#22c55e":"#003B7A" }} />
                        <span style={{ fontSize:12, color:txt, lineHeight:1.4 }}>{n.text}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:6, cursor:"pointer" }}>
                <div style={{ width:32, height:32, borderRadius:8, background:"#003B7A", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:11, color:"#F7C600" }}>RK</div>
                <ChevronDown size={13} color={sub} />
              </div>
            </div>
          </div>
          <div style={{ background:dark?"#1a2744":"#fff", padding:"0 20px", display:"flex", alignItems:"center", gap:2, overflowX:"auto", borderTop:`1px solid ${border}` }}>
            <button className="nav-link" style={{ display:"flex", alignItems:"center", padding:"10px 6px", background:"none", border:"none", cursor:"pointer", color:sub, fontSize:12, fontWeight:500, whiteSpace:"nowrap", borderBottom:"3px solid transparent" }}>
              <Home size={14} />
            </button>
            {navLinks.map(l=>(
              <button key={l} className="nav-link" style={{ padding:"10px 12px", background:"none", border:"none", cursor:"pointer", color:sub, fontSize:12, fontWeight:500, whiteSpace:"nowrap", borderBottom:"3px solid transparent" }}>{l}</button>
            ))}
            <button className="btn-yellow" style={{ marginLeft:"auto", padding:"6px 16px", fontSize:12, borderRadius:4 }}>Pay Premium</button>
            <button className="btn-primary" style={{ padding:"6px 16px", fontSize:12, borderRadius:4, marginLeft:6 }}>Login</button>
          </div>
          <div style={{ background:"#fff", borderTop:`1px solid ${border}`, padding:"4px 0", overflow:"hidden" }}>
            <div style={{ animation:"ticker 25s linear infinite", whiteSpace:"nowrap", fontSize:11, color:"#c0392b", fontWeight:500 }}>
              &nbsp;&nbsp;&nbsp; 🔔 Invitation for Earnings Call 🔔  FY26 on 21st May, 2025 &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; New Jeevan Sathi: Joint life cover, guaranteed additions of 7% &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; Pay premiums online instantly – click Pay Premium above &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;  ✨ NEW: AI Assistant now available –  click the AI button to get smart insights
            </div>
          </div>
        </header>

        {/* PAGE BODY */}
        <main style={{ flex:1, padding:"20px 20px 32px", display:"flex", flexDirection:"column", gap:20, maxWidth:1400, margin:"0 auto", width:"100%" }}>

          
          <div style={{ background:"#c0392b", borderRadius:12, overflow:"hidden", position:"relative", display:"flex", minHeight:220 }}>
            <div style={{ position:"absolute", left:0, bottom:0, width:220, height:"100%", background:"#F7C600", clipPath:"polygon(0 0,60% 0,100% 100%,0 100%)", zIndex:0 }} />
            <div style={{ position:"relative", zIndex:2, padding:"28px 24px", width:200, display:"flex", flexDirection:"column", alignItems:"flex-start", justifyContent:"flex-end", gap:6 }}>
              <div style={{ background:"#003B7A", border:"3px solid #F7C600", borderRadius:"50%", width:80, height:80, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 16px rgba(0,0,0,0.3)" }}>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:8, color:"#F7C600", fontWeight:700, lineHeight:1.2 }}>LIC's</div>
                  <div style={{ fontSize:11, color:"#fff", fontWeight:900, lineHeight:1.2 }}>NEW</div>
                  <div style={{ fontSize:9, color:"#F7C600", fontWeight:900 }}>AGENT</div>
                  <div style={{ fontSize:9, color:"#F7C600", fontWeight:900 }}>PORTAL</div>
                </div>
              </div>
              <div style={{ background:"rgba(0,0,0,0.3)", borderRadius:4, padding:"4px 10px" }}>
                <div style={{ fontSize:9, color:"#fff", fontWeight:600 }}>Welcome Back</div>
                <div style={{ fontSize:13, color:"#F7C600", fontWeight:800 }}>Agent Ravi Kumar</div>
              </div>
            </div>
            <div style={{ flex:1, padding:"28px 32px", zIndex:2, position:"relative" }}>
              <div style={{ background:"rgba(0,0,0,0.15)", display:"inline-block", borderRadius:6, padding:"4px 12px", marginBottom:10 }}>
                <span style={{ color:"#F7C600", fontWeight:700, fontSize:11 }}>Financial Year 2025 • Senior Agent Dashboard</span>
              </div>
              <ul style={{ listStyle:"disc", paddingLeft:22, marginBottom:16 }}>
                {["Manage customers, policies and premium reminders efficiently",
                  "Track lead conversions across all pipeline stages",
                  "Monitor monthly commission and yearly growth",
                  "AI-powered insights and follow-up message generation"].map(t=>(
                  <li key={t} style={{ color:"#fff", fontSize:15, fontWeight:500, marginBottom:6, lineHeight:1.4 }}>{t}</li>
                ))}
              </ul>
              <div style={{ display:"flex", gap:10 }}>
                <button className="btn-yellow" style={{ borderRadius:4, fontSize:13 }}>View Policies</button>
                <button onClick={() => { setAiOpen(true); setAiMinimized(false); }}
                  style={{ background:"rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.4)", borderRadius:4, color:"#fff", padding:"8px 20px", fontWeight:700, fontSize:13, cursor:"pointer", display:"flex", alignItems:"center", gap:6 }}>
                  <Sparkles size={14} /> Ask AI Assistant
                </button>
              </div>
            </div>
            <div style={{ position:"absolute", right:20, bottom:16, zIndex:2, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
              <div style={{ background:"#fff", border:"2px solid #F7C600", borderRadius:8, padding:"8px 14px", display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:36, height:36, background:"#003B7A", borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <span style={{ color:"#F7C600", fontWeight:900, fontSize:11 }}>LIC</span>
                </div>
                <div>
                  <div style={{ fontSize:14, fontWeight:900, color:"#003B7A" }}>Zindagi ke Saath Bhi</div>
                  <div style={{ fontSize:10, color:"#666" }}>Life Insurance Corporation of India</div>
                </div>
              </div>
              <div style={{ color:"rgba(255,255,255,0.8)", fontSize:11, fontStyle:"italic", fontWeight:600 }}>Har Pal Aapke Saath</div>
            </div>
          </div>

          {/* AI DAILY BRIEFING */}
          <AIInsightCard dark={dark} onOpenChat={() => { setAiOpen(true); setAiMinimized(false); }} />

          {/* "I want to / I am" */}
          <div style={{ background:"#003B7A", borderRadius:12, padding:"18px 24px", display:"flex", alignItems:"center", gap:20, flexWrap:"wrap" }}>
            <div style={{ flex:1, minWidth:180 }}>
              <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)", marginBottom:6, fontWeight:500 }}>I want to</div>
              <select style={{ width:"100%", padding:"8px 12px", borderRadius:6, border:"1px solid rgba(255,255,255,0.2)", background:"rgba(255,255,255,0.1)", color:"#fff", fontSize:13, outline:"none", cursor:"pointer" }}>
                {["Select","Add New Customer","Record Payment","Issue Policy","File Claim","View Reports"].map(o=><option key={o} style={{color:"#000"}}>{o}</option>)}
              </select>
            </div>
            <div style={{ flex:1, minWidth:180 }}>
              <div style={{ fontSize:12, color:"rgba(255,255,255,0.7)", marginBottom:6, fontWeight:500 }}>I am</div>
              <select style={{ width:"100%", padding:"8px 12px", borderRadius:6, border:"1px solid rgba(255,255,255,0.2)", background:"rgba(255,255,255,0.1)", color:"#fff", fontSize:13, outline:"none", cursor:"pointer" }}>
                {["Select","Agent","Development Officer","Branch Manager","New Agent"].map(o=><option key={o} style={{color:"#000"}}>{o}</option>)}
              </select>
            </div>
            <div style={{ display:"flex", gap:10, flexShrink:0, marginTop:"auto" }}>
              <div style={{ background:"#fff", borderRadius:8, padding:"8px 16px", display:"flex", alignItems:"center", gap:8, cursor:"pointer" }}>
                <div style={{ width:28, height:28, background:"#003B7A", borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <span style={{ color:"#F7C600", fontWeight:900, fontSize:9 }}>BIMA</span>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:"#003B7A" }}>Bima Bharosa</div>
                  <div style={{ fontSize:9, color:"#666" }}>Grievance Portal</div>
                </div>
              </div>
              <div style={{ background:"#fff", borderRadius:8, padding:"8px 16px", display:"flex", alignItems:"center", gap:8, cursor:"pointer" }}>
                <div style={{ width:28, height:28, background:"#F7C600", borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <span style={{ color:"#003B7A", fontWeight:900, fontSize:9 }}>LIC</span>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:"#003B7A" }}>Bima Sakhi</div>
                  <div style={{ fontSize:9, color:"#666" }}>Agent Network</div>
                </div>
              </div>
            </div>
          </div>

          {/* Section heading + tabs */}
          <div>
            <h2 style={{ fontSize:24, fontWeight:800, color:"#003B7A", marginBottom:4 }}>Your Dashboard at a Glance!</h2>
            <p style={{ fontSize:14, color:sub }}>Manage your portfolio as per your targets</p>
            <div style={{ display:"flex", gap:12, marginTop:14, flexWrap:"wrap", borderBottom:`2px solid ${border}`, paddingBottom:0 }}>
              {["Overview","Customers","Policies","Commissions","Leads"].map((t,i)=>(
                <button key={t} style={{ padding:"8px 20px", border:"none", cursor:"pointer", fontWeight:700, fontSize:13,
                  background: i===0 ? "#003B7A" : "transparent",
                  color: i===0 ? "#fff" : sub,
                  borderRadius:"6px 6px 0 0",
                  borderBottom: i===0 ? "3px solid #F7C600" : "3px solid transparent"
                }}>{t}</button>
              ))}
            </div>
          </div>

          {/* Stats cards */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:14 }}>
            {statCards.map(({ label, value, change, icon:Icon, pos }) => (
              <div key={label} className="card-hover" style={{ background:cardBg, border:`1px solid ${border}`, borderRadius:10, padding:"18px 20px", boxShadow:"0 2px 8px rgba(0,0,0,0.05)", borderTop:"3px solid #003B7A" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                  <span style={{ fontSize:12, color:sub, fontWeight:500 }}>{label}</span>
                  <div style={{ width:34, height:34, borderRadius:8, background:"rgba(0,59,122,0.08)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <Icon size={16} color="#003B7A" />
                  </div>
                </div>
                <div style={{ fontSize:28, fontWeight:800, color:txt, marginBottom:6 }}>{value}</div>
                <div style={{ fontSize:11, color: pos ? "#16a34a" : "#e53e3e", display:"flex", alignItems:"center", gap:4, fontWeight:600 }}>
                  <TrendingUp size={12} /> {change} vs last month
                </div>
              </div>
            ))}
          </div>

          
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:16 }}>
            {[
              { title:"Commission Tracker", sub:"Monthly commission earnings", key:"commission", color:"#003B7A", type:"area" },
              { title:"Premium Collections", sub:"Monthly premiums collected", key:"premiums",   color:"#F7C600", type:"bar"  },
            ].map(({ title, sub:s, key, color, type }) => (
              <div key={title} className="card-hover" style={{ background:cardBg, border:`1px solid ${border}`, borderRadius:10, padding:"18px 20px", boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
                  <div>
                    <div style={{ fontWeight:700, fontSize:14, color:txt }}>{title}</div>
                    <div style={{ fontSize:11, color:sub, marginTop:2 }}>{s}</div>
                  </div>
                  <span style={{ fontSize:11, fontWeight:600, padding:"3px 10px", borderRadius:99, background:"rgba(0,59,122,0.08)", color:"#003B7A" }}>2025</span>
                </div>
                <ResponsiveContainer width="100%" height={190}>
                  {type === "area" ? (
                    <AreaChart data={monthlyData} margin={{ top:5, right:5, bottom:0, left:0 }}>
                      <defs>
                        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%"  stopColor="#003B7A" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#003B7A" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={dark?"#374151":"#f0f0f0"} />
                      <XAxis dataKey="month" tick={{ fontSize:10, fill:sub }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize:10, fill:sub }} axisLine={false} tickLine={false} tickFormatter={v=>`₹${v/1000}K`} />
                      <Tooltip formatter={v=>[`₹${fmt(v)}`,"Commission"]} contentStyle={{ borderRadius:8, border:"none", boxShadow:"0 4px 20px rgba(0,0,0,0.12)", background:dark?"#1F2937":"#fff", color:txt, fontSize:12 }} />
                      <Area type="monotone" dataKey={key} stroke="#003B7A" strokeWidth={2.5} fill="url(#areaGrad)" dot={false} activeDot={{ r:4, fill:"#003B7A" }} />
                    </AreaChart>
                  ) : (
                    <BarChart data={monthlyData} margin={{ top:5, right:5, bottom:0, left:0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={dark?"#374151":"#f0f0f0"} vertical={false} />
                      <XAxis dataKey="month" tick={{ fontSize:10, fill:sub }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize:10, fill:sub }} axisLine={false} tickLine={false} tickFormatter={v=>`₹${v/1000}K`} />
                      <Tooltip formatter={v=>[`₹${fmt(v)}`,"Premiums"]} contentStyle={{ borderRadius:8, border:"none", boxShadow:"0 4px 20px rgba(0,0,0,0.12)", background:dark?"#1F2937":"#fff", color:txt, fontSize:12 }} />
                      <Bar dataKey={key} fill="#F7C600" radius={[4,4,0,0]} maxBarSize={22} />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            ))}
          </div>

          {/* Policy Portfolio with working tabs */}
          <div style={{ borderTop:`1px solid ${border}`, paddingTop:24 }}>
            <h2 style={{ fontSize:22, fontWeight:800, color:"#003B7A", marginBottom:4 }}>Policy Portfolio</h2>
            <p style={{ fontSize:14, color:sub, marginBottom:16 }}>Manage LIC policies in your book of business</p>
            <div style={{ display:"flex", gap:6, marginBottom:16, flexWrap:"wrap" }}>
              {policyTabs.map((t) => (
                <button key={t} onClick={() => setActivePolicyTab(t)}
                  style={{ padding:"7px 16px", borderRadius:99, border:`1px solid ${activePolicyTab===t?"#003B7A":border}`, background: activePolicyTab===t?"#003B7A":"transparent", color: activePolicyTab===t?"#fff":sub, fontSize:12, fontWeight:600, cursor:"pointer", transition:"all 0.15s" }}>{t}</button>
              ))}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))", gap:14 }}>
              {(policyFilter[activePolicyTab] || []).map(p=><PolicyCard key={p.number} p={p} />)}
              {(policyFilter[activePolicyTab] || []).length === 0 && (
                <div style={{ gridColumn:"1/-1", textAlign:"center", padding:40, color:sub, fontSize:14 }}>No policies in this category.</div>
              )}
            </div>
          </div>

          {/* Customer Table */}
          <div className="card-hover" style={{ background:cardBg, border:`1px solid ${border}`, borderRadius:10, boxShadow:"0 2px 8px rgba(0,0,0,0.05)", overflow:"hidden" }}>
            <div style={{ padding:"16px 20px", borderBottom:`1px solid ${border}`, display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
              <div>
                <div style={{ fontWeight:700, fontSize:15, color:txt }}>Customer Management</div>
                <div style={{ fontSize:12, color:sub }}>All policyholders in your portfolio</div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
                <div style={{ display:"flex", alignItems:"center", gap:6, background:dark?"#374151":"#f5f7fa", border:`1px solid ${border}`, borderRadius:6, padding:"6px 10px" }}>
                  <Search size={13} color={sub} />
                  <input value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder="Search customer..." style={{ background:"transparent", border:"none", outline:"none", fontSize:12, width:140, color:txt }} />
                </div>
                <button style={{ display:"flex", alignItems:"center", gap:4, padding:"6px 12px", border:`1px solid ${border}`, borderRadius:6, background:"transparent", color:sub, fontSize:12, cursor:"pointer", fontWeight:500 }}>
                  <Filter size={13} /> Filter
                </button>
                <button className="btn-primary" style={{ display:"flex", alignItems:"center", gap:4, fontSize:12, padding:"6px 14px" }}>
                  <Plus size={14} /> Add Customer
                </button>
              </div>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                <thead>
                  <tr style={{ background:dark?"rgba(255,255,255,0.04)":"#F8FAFD" }}>
                    {["Customer Name","Mobile","Policy No.","Premium","Due Date","Status","Actions"].map(h=>(
                      <th key={h} style={{ padding:"10px 16px", textAlign:"left", fontSize:11, fontWeight:700, color:sub, whiteSpace:"nowrap", borderBottom:`1px solid ${border}` }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((c)=>(
                    <tr key={c.id} className="row-hover" style={{ borderBottom:`1px solid ${border}` }}>
                      <td style={{ padding:"11px 16px", fontWeight:600, color:txt }}>{c.name}</td>
                      <td style={{ padding:"11px 16px", color:sub, fontSize:12 }}>{c.mobile}</td>
                      <td style={{ padding:"11px 16px" }}>
                        <span style={{ background:"rgba(0,59,122,0.07)", color:"#003B7A", padding:"2px 8px", borderRadius:4, fontFamily:"monospace", fontSize:11, fontWeight:600 }}>{c.policy}</span>
                      </td>
                      <td style={{ padding:"11px 16px", fontWeight:700, color:txt }}>{c.premium}</td>
                      <td style={{ padding:"11px 16px", color:sub, fontSize:12 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:4 }}><Calendar size={11}/>{c.due}</div>
                      </td>
                      <td style={{ padding:"11px 16px" }}>
                        <span style={{ padding:"3px 10px", borderRadius:99, fontSize:11, fontWeight:700,
                          background: c.status==="Paid"?"#DCFCE7":c.status==="Overdue"?"#FEE2E2":c.status==="Upcoming"?"#FEF3C7":"#DBEAFE",
                          color: c.status==="Paid"?"#16A34A":c.status==="Overdue"?"#DC2626":c.status==="Upcoming"?"#D97706":"#1D4ED8",
                          border: `1px solid ${c.status==="Paid"?"#86EFAC":c.status==="Overdue"?"#FCA5A5":c.status==="Upcoming"?"#FDE68A":"#BFDBFE"}`
                        }}>{c.status}</span>
                      </td>
                      <td style={{ padding:"11px 16px" }}>
                        <div style={{ display:"flex", gap:4 }}>
                          {[{Icon:Eye,col:"#3B82F6"},{Icon:Edit,col:"#F59E0B"},{Icon:Trash2,col:"#EF4444"}].map(({Icon,col},j)=>(
                            <button key={j} style={{ padding:"4px", borderRadius:6, border:"none", background:"transparent", cursor:"pointer", color:col, display:"flex", alignItems:"center" }}>
                              <Icon size={14} />
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Reminders + Activities */}
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:16 }}>
            <div className="card-hover" style={{ background:cardBg, border:`1px solid ${border}`, borderRadius:10, padding:"18px 20px", boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                <div>
                  <div style={{ fontWeight:700, fontSize:14, color:txt }}>Premium Reminders</div>
                  <div style={{ fontSize:11, color:sub }}>Upcoming and overdue premiums</div>
                </div>
                <Bell size={16} color="#003B7A" />
              </div>
              {reminders.map((r,i)=>(
                <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 12px", borderRadius:8, background:dark?"rgba(255,255,255,0.03)":"#F8FAFD", marginBottom:8, border:`1px solid ${border}` }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:32, height:32, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0,
                      background: r.status==="Overdue"?"#FEE2E2":r.status==="Paid"?"#DCFCE7":"#FEF3C7",
                      color: r.status==="Overdue"?"#DC2626":r.status==="Paid"?"#16A34A":"#D97706" }}>
                      {r.status==="Paid"?<CheckCircle size={14}/>:r.status==="Overdue"?<AlertCircle size={14}/>:<Clock size={14}/>}
                    </div>
                    <div>
                      <div style={{ fontSize:13, fontWeight:600, color:txt }}>{r.customer}</div>
                      <div style={{ fontSize:11, color:sub, fontFamily:"monospace" }}>{r.policy}</div>
                    </div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:13, fontWeight:700, color:txt }}>{r.amount}</div>
                    <div style={{ fontSize:11, color:sub }}>{r.due}</div>
                  </div>
                  <span style={{ marginLeft:10, fontSize:11, fontWeight:700, padding:"2px 10px", borderRadius:99,
                    background: r.status==="Paid"?"#DCFCE7":r.status==="Overdue"?"#FEE2E2":"#FEF3C7",
                    color: r.status==="Paid"?"#16A34A":r.status==="Overdue"?"#DC2626":"#D97706",
                    border:`1px solid ${r.status==="Paid"?"#86EFAC":r.status==="Overdue"?"#FCA5A5":"#FDE68A"}`
                  }}>{r.status}</span>
                </div>
              ))}
            </div>

            <div className="card-hover" style={{ background:cardBg, border:`1px solid ${border}`, borderRadius:10, padding:"18px 20px", boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontWeight:700, fontSize:14, color:txt, marginBottom:14 }}>Recent Activities</div>
              {[
                { text:"Policy issued for Deepak Nair",      time:"2 min ago" },
                { text:"Premium collected from Meena Iyer",  time:"1 hr ago"  },
                { text:"Lead converted: Lakshmi Rao",        time:"3 hr ago"  },
                { text:"Reminder sent to Arun Patel",        time:"5 hr ago"  },
                { text:"Document uploaded by Priya Sharma",  time:"Yesterday" },
              ].map((a,i)=>(
                <div key={i} style={{ display:"flex", gap:10, marginBottom:12, alignItems:"flex-start" }}>
                  <div style={{ width:26, height:26, borderRadius:6, background:"rgba(0,59,122,0.08)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <Star size={11} color="#003B7A" />
                  </div>
                  <div>
                    <div style={{ fontSize:12, color:txt, lineHeight:1.4 }}>{a.text}</div>
                    <div style={{ fontSize:10, color:sub, marginTop:2 }}>{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lead Kanban */}
          <div className="card-hover" style={{ background:cardBg, border:`1px solid ${border}`, borderRadius:10, padding:"18px 20px", boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <div>
                <div style={{ fontWeight:700, fontSize:15, color:txt }}>Lead Management</div>
                <div style={{ fontSize:11, color:sub }}>Track your sales pipeline</div>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <button onClick={() => { setAiOpen(true); setAiMinimized(false); }}
                  style={{ display:"flex", alignItems:"center", gap:5, padding:"6px 12px", borderRadius:6, border:"1px solid rgba(247,198,0,0.4)", background:"rgba(0,59,122,0.06)", color:"#003B7A", fontSize:12, cursor:"pointer", fontWeight:600 }}>
                  <Sparkles size={12} color="#F7C600" /> AI Strategy
                </button>
                <button className="btn-yellow" style={{ display:"flex", alignItems:"center", gap:5, fontSize:12, padding:"6px 14px" }}>
                  <Plus size={13}/> New Lead
                </button>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:12 }}>
              {Object.entries(leads).map(([col,items])=>{
                const accents = { "New Leads":["#DBEAFE","#1D4ED8"], Interested:["#FEF9C3","#A16207"], "Follow Up":["#FEF3C7","#D97706"], Converted:["#DCFCE7","#15803D"] };
                const [bg2, textC] = accents[col];
                return (
                  <div key={col} style={{ background:dark?"rgba(255,255,255,0.04)":bg2+"44", borderRadius:10, padding:12, border:`1.5px solid ${bg2}` }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                      <span style={{ fontSize:12, fontWeight:700, color:textC }}>{col}</span>
                      <span style={{ fontSize:11, fontWeight:800, background:"#fff", borderRadius:"50%", width:20, height:20, display:"flex", alignItems:"center", justifyContent:"center", color:textC, boxShadow:"0 1px 4px rgba(0,0,0,0.1)" }}>{items.length}</span>
                    </div>
                    {items.map((lead,j)=>(
                      <div key={j} style={{ background:"#fff", borderRadius:8, padding:"8px 10px", marginBottom:6, boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
                        <div style={{ fontSize:12, fontWeight:700, color:"#1a1a2e" }}>{lead.name}</div>
                        <div style={{ fontSize:10, color:"#888", display:"flex", alignItems:"center", gap:3, margin:"2px 0" }}><Phone size={9}/>{lead.phone}</div>
                        <div style={{ fontSize:10, fontWeight:600, color:"#003B7A", background:"#EFF6FF", padding:"1px 6px", borderRadius:4, display:"inline-block" }}>{lead.interest}</div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Birthdays + Maturity */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:16 }}>
            <div className="card-hover" style={{ background:cardBg, border:`1px solid ${border}`, borderRadius:10, padding:"18px 20px", boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <Cake size={16} color="#EC4899" />
                  <span style={{ fontWeight:700, fontSize:14, color:txt }}>Upcoming Birthdays</span>
                </div>
                <button onClick={() => { setAiOpen(true); setAiMinimized(false); }}
                  title="Generate birthday message with AI"
                  style={{ padding:"4px 8px", borderRadius:6, border:"1px solid rgba(236,72,153,0.3)", background:"rgba(236,72,153,0.06)", color:"#EC4899", fontSize:10, cursor:"pointer", display:"flex", alignItems:"center", gap:3, fontWeight:600 }}>
                  <Sparkles size={9} /> AI Message
                </button>
              </div>
              {birthdays.map((b,i)=>(
                <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"8px 12px", borderRadius:8, background:"#FDF2F8", marginBottom:8, border:"1px solid #FBCFE8" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:34, height:34, borderRadius:8, background:"linear-gradient(135deg,#EC4899,#F43F5E)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, color:"#fff", fontSize:13 }}>{b.name[0]}</div>
                    <div>
                      <div style={{ fontSize:12, fontWeight:700, color:"#831843" }}>{b.name}</div>
                      <div style={{ fontSize:10, color:"#BE185D", fontFamily:"monospace" }}>{b.policy}</div>
                    </div>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <span style={{ fontSize:12, fontWeight:700, color:"#BE185D" }}>{b.date}</span>
                    <Gift size={14} color="#EC4899" />
                  </div>
                </div>
              ))}
            </div>

            <div className="card-hover" style={{ background:cardBg, border:`1px solid ${border}`, borderRadius:10, padding:"18px 20px", boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
                <AlertCircle size={16} color="#D97706" />
                <span style={{ fontWeight:700, fontSize:14, color:txt }}>Policy Maturity Alerts</span>
              </div>
              {[
                { name:"Meena Iyer",   policy:"LIC-WHL-1189", maturity:"Dec 2025", amount:"₹25,00,000" },
                { name:"Vikram Singh", policy:"LIC-END-2210", maturity:"Mar 2026", amount:"₹10,00,000" },
                { name:"Rajesh Kumar", policy:"LIC-TRM-2847", maturity:"Jun 2026", amount:"₹50,00,000" },
              ].map((m,i)=>(
                <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"8px 12px", borderRadius:8, background:"#FFFBEB", marginBottom:8, border:"1px solid #FDE68A" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:34, height:34, borderRadius:8, background:"linear-gradient(135deg,#F59E0B,#EF9F27)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, color:"#fff", fontSize:13 }}>{m.name[0]}</div>
                    <div>
                      <div style={{ fontSize:12, fontWeight:700, color:"#92400E" }}>{m.name}</div>
                      <div style={{ fontSize:10, color:"#B45309", fontFamily:"monospace" }}>{m.policy}</div>
                    </div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:12, fontWeight:700, color:"#B45309" }}>{m.maturity}</div>
                    <div style={{ fontSize:10, color:"#92400E" }}>{m.amount}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </main>

        
        <footer style={{ background:"#003B7A", padding:"16px 24px", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:30, height:30, background:"#F7C600", borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ fontWeight:900, fontSize:9, color:"#003B7A" }}>LIC</span>
            </div>
            <span style={{ color:"rgba(255,255,255,0.7)", fontSize:12 }}>Life Insurance Corporation of India • Agent Portal • 2025</span>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <span style={{ color:"rgba(255,255,255,0.5)", fontSize:11, fontStyle:"italic" }}>Har Pal Aapke Saath • IRDAI Regn No.: 512</span>
            <div style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(247,198,0,0.15)", border:"1px solid rgba(247,198,0,0.3)", borderRadius:6, padding:"3px 8px" }}>
              <Sparkles size={10} color="#F7C600" />
              <span style={{ fontSize:10, color:"#F7C600", fontWeight:600 }}>AI-Powered</span>
            </div>
          </div>
        </footer>
      </div>

      {/* FLOATING AI BUTTON (when panel closed) */}
      {!aiOpen && (
        <button className="ai-fab" onClick={() => setAiOpen(true)}
          style={{ position:"fixed", bottom:24, right:24, zIndex:999, width:56, height:56, borderRadius:16, background:"linear-gradient(135deg,#003B7A,#0052a8)", border:"2px solid rgba(247,198,0,0.5)", boxShadow:"0 8px 32px rgba(0,59,122,0.35), 0 2px 8px rgba(0,0,0,0.2)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
          <Sparkles size={22} color="#F7C600" />
        </button>
      )}

      {/* AI ASSISTANT PANEL */}
      {aiOpen && (
        <AIAssistantPanel
          dark={dark}
          onClose={() => setAiOpen(false)}
          minimized={aiMinimized}
          onToggleMinimize={() => setAiMinimized(!aiMinimized)}
        />
      )}
    </div>
  );
}