import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Bot, CalendarDays,
  Check, ChevronDown, ChevronRight, CircleHelp, Clock3, Filter,
  Home, LayoutDashboard, MessageSquare, MoreHorizontal, Plus,
  Search, Send, Settings, Sparkles, Users, X
} from "lucide-react";

const initialLeads = [
  { id: 1, name: "Olivia Martinez", initials: "OM", email: "olivia.m@email.com", phone: "(305) 555-0182", type: "Buyer", interest: "2-bed condo · Brickell", budget: "$650k–$750k", source: "Website", status: "New", time: "8 min ago", color: "lavender" },
  { id: 2, name: "James Wilson", initials: "JW", email: "j.wilson@email.com", phone: "(786) 555-0144", type: "Seller", interest: "Home valuation · Coral Gables", budget: "$900k estimated", source: "Facebook", status: "Contacted", time: "32 min ago", color: "mint" },
  { id: 3, name: "Sophia Chen", initials: "SC", email: "schen@email.com", phone: "(305) 555-0109", type: "Buyer", interest: "Single-family · Miami Beach", budget: "$1.2m–$1.5m", source: "Zillow", status: "Qualified", time: "1 hr ago", color: "peach" },
  { id: 4, name: "Noah Thompson", initials: "NT", email: "noah.t@email.com", phone: "(954) 555-0177", type: "Buyer", interest: "Townhouse · Fort Lauderdale", budget: "$480k–$550k", source: "Referral", status: "Appointment", time: "2 hrs ago", color: "blue" },
  { id: 5, name: "Isabella Garcia", initials: "IG", email: "isabella.g@email.com", phone: "(305) 555-0161", type: "Seller", interest: "Condo listing · Downtown Miami", budget: "$520k estimated", source: "Website", status: "New", time: "3 hrs ago", color: "rose" }
];

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Leads", icon: Users, count: "12" },
  { label: "AI Assistant", icon: Bot },
  { label: "Appointments", icon: CalendarDays },
  { label: "Analytics", icon: Activity }
];

function App() {
  const [leads, setLeads] = useState(initialLeads);
  const [activeNav, setActiveNav] = useState("Overview");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All leads");
  const [selectedLead, setSelectedLead] = useState(initialLeads[0]);
  const [showAdd, setShowAdd] = useState(false);
  const [showAssistant, setShowAssistant] = useState(false);
  const [draft, setDraft] = useState("");
  const [assistantPrompt, setAssistantPrompt] = useState("");
  const [toast, setToast] = useState("");

  const visibleLeads = useMemo(() => leads.filter((lead) => {
    const matchesSearch = [lead.name, lead.email, lead.interest].join(" ").toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All leads" || lead.status === filter;
    return matchesSearch && matchesFilter;
  }), [leads, search, filter]);

  function notify(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  function addLead(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name").trim();
    if (!name) return;
    const lead = {
      id: Date.now(), name, initials: name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase(),
      email: data.get("email"), phone: data.get("phone"), type: data.get("type"),
      interest: data.get("interest"), budget: data.get("budget") || "Not specified",
      source: "Manual", status: "New", time: "Just now", color: "blue"
    };
    setLeads((current) => [lead, ...current]);
    setSelectedLead(lead);
    setShowAdd(false);
    notify("New lead added successfully");
  }

  function updateStatus(status) {
    if (!selectedLead) return;
    setLeads((current) => current.map((lead) => lead.id === selectedLead.id ? { ...lead, status } : lead));
    setSelectedLead((current) => ({ ...current, status }));
    notify("Lead status updated");
  }

  function generateDraft() {
    if (!selectedLead) return;
    const greeting = selectedLead.name.split(" ")[0];
    const message = selectedLead.type === "Seller"
      ? `Hi ${greeting}, thanks for reaching out! I'd love to learn a little more about your property in ${selectedLead.interest.split("·")[1]?.trim() || "Miami"} and what you're hoping to achieve. Would you be available for a quick call this week to discuss a complimentary home valuation?`
      : `Hi ${greeting}, thanks for your interest in ${selectedLead.interest.split("·")[0].trim()}! I'd be happy to help you explore options in the Miami area. Are you available for a quick call so I can learn more about your timeline and must-haves?`;
    setDraft(message);
    setShowAssistant(true);
    setActiveNav("AI Assistant");
  }

  function sendPrompt(event) {
    event.preventDefault();
    if (!assistantPrompt.trim()) return;
    setDraft(`Thanks for sharing. Here's a suggested next step for your real estate lead: ${assistantPrompt.trim()}. I'd be happy to help you explore the best options. Would you be available for a quick call this week?`);
    setAssistantPrompt("");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Sparkles size={19} /></div><div><strong>AI LeadPilot</strong><span>REAL ESTATE GROWTH</span></div></div>
        <div className="workspace"><div className="workspace-avatar">MP</div><div><strong>Miami Property Group</strong><span>Free trial workspace</span></div><ChevronDown size={15} /></div>
        <div className="nav-label">WORKSPACE</div>
        <nav>{navItems.map(({ label, icon: Icon, count }) => <button key={label} className={activeNav === label ? "nav-item active" : "nav-item"} onClick={() => { setActiveNav(label); if (label === "AI Assistant") setShowAssistant(true); }}><Icon size={18} /><span>{label}</span>{count && <em>{count}</em>}</button>)}</nav>
        <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17} /></div><strong>Need a hand?</strong><p>Explore the quick-start guide to get the most out of LeadPilot.</p><button onClick={() => notify("Quick-start guide coming soon")}>View guide <ChevronRight size={14} /></button></div><button className="nav-item"><Settings size={18} /><span>Settings</span></button><div className="profile"><div className="profile-avatar">JD</div><div><strong>Jordan Davis</strong><span>Agent account</span></div><MoreHorizontal size={18} /></div></div>
      </aside>

      <main className="main-area">
        <header className="topbar"><div className="breadcrumb">Workspace <ChevronRight size={14} /> <strong>{activeNav}</strong></div><div className="top-actions"><div className="status-pill"><span /> All systems operational</div><button className="icon-button" aria-label="Notifications" onClick={() => notify("You're all caught up")}><Bell size={18} /><i /></button><div className="top-avatar">JD</div></div></header>
        <div className="page-content">
          <section className="welcome-row"><div><div className="eyebrow">MONDAY, DECEMBER 28, 2026 <span className="live-dot" /></div><h1>Good morning, Jordan <span>✦</span></h1><p>Here's what's happening with your leads today.</p></div><button className="primary-button" onClick={() => setShowAdd(true)}><Plus size={17} /> Add new lead</button></section>

          <section className="stats-grid">
            <StatCard title="Total leads" value={String(leads.length + 7)} change="+12.8%" note="vs. last month" icon={<Users size={18} />} trend="up" />
            <StatCard title="New this week" value="18" change="+8.2%" note="vs. last week" icon={<Sparkles size={18} />} trend="up" />
            <StatCard title="Appointments" value="09" change="+3 this week" note="2 pending confirmation" icon={<CalendarDays size={18} />} trend="up" />
            <StatCard title="Conversion rate" value="24.6%" change="+2.4%" note="vs. last month" icon={<Activity size={18} />} trend="up" />
          </section>

          <section className="content-grid">
            <div className="panel leads-panel">
              <div className="panel-heading"><div><h2>Recent leads</h2><p>Stay on top of every opportunity.</p></div><button className="text-button" onClick={() => setActiveNav("Leads")}>View all leads <ChevronRight size={15} /></button></div>
              <div className="lead-toolbar"><div className="search-box"><Search size={16} /><input placeholder="Search leads..." value={search} onChange={(e) => setSearch(e.target.value)} /></div><select value={filter} onChange={(e) => setFilter(e.target.value)}><option>All leads</option><option>New</option><option>Contacted</option><option>Qualified</option><option>Appointment</option></select><button className="filter-button" onClick={() => { setSearch(""); setFilter("All leads"); }}><Filter size={16} /></button></div>
              <div className="table-wrap"><table><thead><tr><th>CONTACT</th><th>INTEREST</th><th>LEAD TYPE</th><th>STATUS</th><th>RECEIVED</th><th /></tr></thead><tbody>{visibleLeads.map((lead) => <tr key={lead.id} onClick={() => setSelectedLead(lead)} className={selectedLead?.id === lead.id ? "selected-row" : ""}><td><div className="contact-cell"><div className={`lead-avatar ${lead.color}`}>{lead.initials}</div><div><strong>{lead.name}</strong><span>{lead.email}</span></div></div></td><td><strong className="interest-text">{lead.interest}</strong><span className="budget-text">{lead.budget}</span></td><td><span className="type-tag">{lead.type}</span></td><td><Status status={lead.status} /></td><td className="time-cell">{lead.time}</td><td><button className="row-more" aria-label={`Select ${lead.name}`}><MoreHorizontal size={17} /></button></td></tr>)}</tbody></table>{visibleLeads.length === 0 && <div className="empty-state">No leads match your search.</div>}</div>
              <div className="table-footer"><span>Showing {visibleLeads.length} of {leads.length} sample leads</span><button onClick={() => setActiveNav("Leads")}>Open lead pipeline <ArrowUpRight size={14} /></button></div>
            </div>

            <div className="right-column">
              <div className="panel assistant-card"><div className="assistant-top"><div className="ai-orb"><Sparkles size={20} /></div><span className="ai-label">AI POWERED</span></div><h2>Your AI copilot is ready.</h2><p>Turn conversations into opportunities. Get smart reply suggestions and follow-up ideas in seconds.</p><button className="assistant-button" onClick={() => { setShowAssistant(true); setActiveNav("AI Assistant"); }}>Open AI assistant <ChevronRight size={16} /></button><div className="assistant-foot"><span><span className="green-dot" /> Ready to assist</span><span>English · US</span></div></div>
              <div className="panel selected-card"><div className="panel-heading compact"><div><h2>Lead snapshot</h2><p>Selected opportunity</p></div><button className="row-more"><MoreHorizontal size={17} /></button></div>{selectedLead ? <><div className="snapshot-person"><div className={`lead-avatar large ${selectedLead.color}`}>{selectedLead.initials}</div><div><strong>{selectedLead.name}</strong><span>{selectedLead.type} lead</span></div></div><div className="snapshot-details"><div><span>Interested in</span><strong>{selectedLead.interest}</strong></div><div><span>Budget</span><strong>{selectedLead.budget}</strong></div><div><span>Lead source</span><strong>{selectedLead.source}</strong></div></div><div className="snapshot-actions"><button className="outline-button" onClick={generateDraft}><Sparkles size={15} /> Draft AI reply</button><button className="square-button" onClick={() => notify(`Contact details: ${selectedLead.email} · ${selectedLead.phone}`)}><MessageSquare size={16} /></button></div></> : <p>Select a lead to see details.</p>}</div>
              <div className="tip-card"><div className="tip-icon"><Clock3 size={17} /></div><div><strong>Speed wins deals</strong><p>Leads contacted within 5 minutes are more likely to convert. Make every first response count.</p></div></div>
            </div>
          </section>
          <footer className="footer"><span>© 2026 AI LeadPilot. Built for real estate professionals.</span><span>Miami, Florida <span className="footer-sep">·</span> <a href="mailto:hello@aileadpilot.com">Get support</a></span></footer>
        </div>
      </main>

      {showAssistant && <div className="drawer-backdrop" onClick={() => setShowAssistant(false)}><aside className="assistant-drawer" onClick={(e) => e.stopPropagation()}><div className="drawer-header"><div className="drawer-title"><div className="ai-orb small"><Bot size={17} /></div><div><strong>AI Lead Assistant</strong><span>Drafting copilot · Demo mode</span></div></div><button className="icon-button" onClick={() => setShowAssistant(false)}><X size={19} /></button></div><div className="drawer-body"><div className="ai-intro"><div className="ai-orb"><Sparkles size={20} /></div><h2>Let's move this lead forward.</h2><p>Choose a lead and create a thoughtful, personalized response. You stay in control before anything is sent.</p></div>{selectedLead && <div className="context-box"><span>SELECTED LEAD</span><strong>{selectedLead.name}</strong><small>{selectedLead.type} · {selectedLead.interest}</small></div>}<div className="draft-area"><div className="draft-heading"><strong>Suggested reply</strong><span>REVIEW BEFORE SENDING</span></div><textarea value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Select a lead and click Draft AI reply to create a message..." /><div className="draft-actions"><button className="outline-button" onClick={generateDraft}><Sparkles size={14} /> Generate reply</button><button className="primary-button" disabled={!draft.trim()} onClick={() => notify("Demo only — connect an email provider to send messages.")}><Send size={14} /> Send (demo)</button></div></div><div className="disclaimer"><Check size={15} /> You approve every message. Nothing is sent automatically.</div></div><form className="assistant-input" onSubmit={sendPrompt}><input value={assistantPrompt} onChange={(e) => setAssistantPrompt(e.target.value)} placeholder="Ask your assistant for help..." /><button aria-label="Submit prompt" type="submit"><Send size={17} /></button></form></aside></div>}

      {showAdd && <div className="modal-backdrop" onClick={() => setShowAdd(false)}><div className="modal" onClick={(e) => e.stopPropagation()}><div className="modal-header"><div><h2>Add a new lead</h2><p>Save a prospect to your workspace.</p></div><button className="icon-button" onClick={() => setShowAdd(false)}><X size={19} /></button></div><form onSubmit={addLead} className="lead-form"><label>Full name<input name="name" required placeholder="e.g. Taylor Morgan" /></label><div className="form-two"><label>Email address<input name="email" type="email" placeholder="taylor@email.com" /></label><label>Phone number<input name="phone" placeholder="(305) 555-0123" /></label></div><div className="form-two"><label>Lead type<select name="type"><option>Buyer</option><option>Seller</option></select></label><label>Budget<input name="budget" placeholder="$500k–$650k" /></label></div><label>Property interest<input name="interest" required placeholder="e.g. Condo · Brickell" /></label><div className="modal-actions"><button type="button" className="outline-button" onClick={() => setShowAdd(false)}>Cancel</button><button type="submit" className="primary-button"><Plus size={15} /> Save lead</button></div></form></div></div>}
      {toast && <div className="toast"><Check size={16} /> {toast}</div>}
    </div>
  );
}

function StatCard({ title, value, change, note, icon, trend }) {
  return <div className="stat-card"><div className="stat-top"><span>{title}</span><div className="stat-icon">{icon}</div></div><div className="stat-value">{value}</div><div className="stat-bottom"><span className={trend === "up" ? "trend-up" : ""}><ArrowUpRight size={14} /> {change}</span><small>{note}</small></div></div>;
}
function Status({ status }) {
  const className = status.toLowerCase().replace(" ", "-");
  return <span className={`status-tag ${className}`}><i />{status}</span>;
}

export default App;