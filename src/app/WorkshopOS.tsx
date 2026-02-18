'use client';

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import {
  ShieldCheck, Zap, CheckCircle2,
  XCircle, FileText, Calculator, Target, Rocket,
  ChevronRight, Activity, Share2, Coffee, AlertTriangle, CheckSquare
} from 'lucide-react';

// Eure echten Daten aus der Excel-Tabelle
const engagementData = [
  { name: 'EP_1 (Simon)', 'E.ON Drive (Corp)': 89, 'Timo Feger': 226, 'Gast (Privat)': 108 },
  { name: 'EP_5 (Nadolny)', 'E.ON Drive (Corp)': 53, 'Timo Feger': 70, 'Gast (Privat)': 136 },
  { name: 'EP_6 (Barenkau)', 'E.ON Drive (Corp)': 34, 'Timo Feger': 55, 'Gast (Privat)': 101 },
  { name: 'EP_7 (Villa)', 'E.ON Drive (Corp)': 122, 'Timo Feger': 0, 'Gast (Privat)': 242 },
];

export default function WorkshopOS() {
  const [activeTab, setActiveTab] = useState('reboot');
  const [guestCount, setGuestCount] = useState(3);
  const [todos, setTodos] = useState([
    { id: 1, text: 'Lean-Production freigeben (Kill your Darlings: 5-Minüter 16:9 fällt weg)', done: false },
    { id: 2, text: 'Datum für 1. "Studio Day" (3 Gäste an einem Tag) im Lab blocken', done: false },
    { id: 3, text: 'Ghostwriting-Service für gridX CEO abstimmen', done: false },
    { id: 4, text: 'Agentur baut Layout für erstes "Ecosystem Ready" Zertifikat (PDF)', done: false },
  ]);

  // 5k Hack Logic
  const totalBudget = 15000;
  const costPerVideo = Math.round(totalBudget / guestCount);
  const isLean = guestCount >= 3;

  const toggleTodo = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const navItems = [
    { id: 'reboot', icon: Target, label: '1. Der Reboot 2026', time: '09:00' },
    { id: 'data', icon: Activity, label: '2. Vanity vs. Sanity', time: '09:30' },
    { id: 'strategy', icon: Share2, label: '3. Dealmaker Setup', time: '10:30' },
    { id: 'simulator', icon: Calculator, label: '4. Der 5k-Hack', time: '11:30' },
    { id: 'sales', icon: Zap, label: '5. Die Lead-Maschine', time: '12:30' },
    { id: 'roadmap', icon: Rocket, label: '6. Action Plan', time: '13:00' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden selection:bg-red-200">

      {/* SIDEBAR NAVIGATION */}
      <aside className="w-80 bg-slate-900 text-white flex flex-col shadow-2xl z-20 shrink-0">
        <div className="p-8 border-b border-slate-800">
          <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.4)] mb-4">
            <Activity className="text-white w-7 h-7" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">TestingLab</h1>
          <p className="text-red-500 font-bold text-xs uppercase tracking-widest mt-1">Workshop OS</p>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-4 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  isActive
                    ? 'bg-red-600 text-white shadow-lg transform scale-105'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                  {item.label}
                </div>
                {isActive && <ChevronRight className="w-4 h-4 ml-auto opacity-50" />}
              </button>
            );
          })}
        </nav>

        <div className="p-6 border-t border-slate-800 text-xs text-slate-500 font-medium">
          Confidential • E.ON Drive Strategy
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto bg-slate-50 p-8 md:p-12 lg:p-16 scroll-smooth">
        <div className="max-w-5xl mx-auto pb-20">

          {/* --- TAB 1: REBOOT --- */}
          {activeTab === 'reboot' && (
            <div className="space-y-12">
              <header>
                <div className="inline-flex items-center bg-red-100 text-red-800 px-4 py-2 rounded-full font-bold text-sm mb-6 border border-red-200">
                  <Target className="w-4 h-4 mr-2" /> Die Entscheidung steht
                </div>
                <h2 className="text-5xl lg:text-7xl font-black text-slate-900 mb-6 tracking-tight leading-tight">Willkommen in der <br/><span className="text-red-600">No-Bullshit-Zone.</span></h2>
                <p className="text-xl text-slate-600 leading-relaxed max-w-3xl font-light">
                  Das TestingLab bleibt bei <strong className="text-slate-900">E.ON Drive</strong>. Das ist unser größter strategischer Hebel. Schluss mit Group-Innovation-Theorie. Ab heute geht es um harte Hardware, Deal-Enabling und echten B2B-Umsatz.
                </p>
              </header>

              <div className="grid md:grid-cols-2 gap-8 mt-12">
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 hover:shadow-lg transition-shadow opacity-60 grayscale">
                  <div className="bg-slate-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                    <XCircle className="text-slate-600 w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 line-through text-slate-500">Group Innovation</h3>
                  <p className="text-slate-600">Forschungsprojekte, abstrakte PowerPoint-Konzepte und weiche B2C-Imagepflege ohne direkten Go-to-Market-Fokus.</p>
                </div>

                <div className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-2xl relative overflow-hidden border border-slate-800 transform hover:-translate-y-2 transition-all">
                  <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none"><Zap className="w-48 h-48" /></div>
                  <div className="bg-red-600/20 border border-red-500/30 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 relative z-10">
                    <CheckCircle2 className="text-red-500 w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 relative z-10">E.ON Drive (B2B Sales)</h3>
                  <p className="text-slate-300 relative z-10">Hardware-Freigaben, Interoperabilität, Deal-Enabling für den Vertrieb und knallharte Lead-Generierung auf C-Level.</p>
                </div>
              </div>
            </div>
          )}

          {/* --- TAB 2: DATA & VANITY VS SANITY --- */}
          {activeTab === 'data' && (
            <div className="space-y-12">
              <header>
                <div className="inline-flex items-center bg-slate-200 text-slate-700 px-4 py-2 rounded-full font-bold text-sm mb-6 uppercase tracking-wider">Der Reality Check</div>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Vanity vs. Sanity.</h2>
                <p className="text-xl text-slate-600 font-light max-w-3xl">Warum das Ende des YouTube-Kanals unser größter Gewinn ist. Die nackten Zahlen beweisen: Unsere stärkste Waffe im B2B-Vertrieb ist das <strong>Audience Hijacking</strong> über unsere Gäste.</p>
              </header>

              <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-md border border-slate-200">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-slate-100 pb-6">
                  <h3 className="text-xl font-bold text-slate-800">Organisches Engagement (Likes) nach LinkedIn-Profil</h3>
                  <span className="bg-red-50 text-red-700 px-4 py-2 rounded-full text-xs font-bold border border-red-100 uppercase tracking-wider">Der &quot;Gast&quot; Multiplikator</span>
                </div>

                <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={engagementData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontWeight: 600}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                      <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}/>
                      <Legend iconType="circle" wrapperStyle={{paddingTop: '20px', fontWeight: 'bold'}} />
                      <Bar dataKey="E.ON Drive (Corp)" fill="#94a3b8" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="Timo Feger" fill="#0f172a" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="Gast (Privat)" fill="#dc2626" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                 <div className="bg-slate-100 p-8 rounded-[2rem] border border-slate-200 flex flex-col justify-center">
                  <h3 className="font-bold text-2xl mb-2 text-slate-900">Die YouTube Illusion</h3>
                  <p className="text-slate-600 leading-relaxed">75.000 anonyme YouTube Views von Studenten bringen 0 Leads (Vanity). Auf LinkedIn erzielen wir B2B-Engagement Raten von <strong className="text-slate-900 bg-red-100 px-2 py-0.5 rounded">über 9%</strong> (Sanity). Hier füllen wir die Sales-Pipeline.</p>
                </div>
                <div className="bg-red-50 p-8 rounded-[2rem] border border-red-100 flex flex-col justify-center">
                  <h3 className="font-bold text-red-900 text-2xl mb-2">Die Konsequenz</h3>
                  <p className="text-red-800 leading-relaxed">Gesicht schlägt Logo! Das Format braucht keinen E.ON-Kanal, der E.ON-Kanal braucht dein Format. Der Verlust von YouTube zwingt uns in die exakt richtige B2B-Nische.</p>
                </div>
              </div>
            </div>
          )}

          {/* --- TAB 3: DEALMAKER SETUP --- */}
          {activeTab === 'strategy' && (
            <div className="space-y-12">
              <header>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Das Trojanische Pferd.</h2>
                <p className="text-xl text-slate-600 font-light max-w-3xl">TestingLab connects ist kein Content-Format mehr. Es ist ab heute ein Inbound-Sales-Kanal.</p>
              </header>

              <div className="grid lg:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 relative pt-14">
                  <div className="absolute top-0 left-8 -translate-y-1/2 w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-2xl font-black shadow-lg">1</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Der Köder</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">Du pitche Wunschkunden (wie gridX) keine Werbung, sondern eine Bühne. 2h exklusive 1-on-1 Zeit mit dir im Lab zum Netzwerken. Das Video ist nur das &quot;Abfallprodukt&quot;.</p>
                </div>
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 relative pt-14 border-b-4 border-red-600">
                  <div className="absolute top-0 left-8 -translate-y-1/2 w-14 h-14 bg-red-600 text-white rounded-2xl flex items-center justify-center text-2xl font-black shadow-lg shadow-red-500/30">2</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Audience Hijacking</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">Wir drehen nicht für unsere Kanäle. Die Gäste posten das Video! Wir kapern hoch-organisch und 100% kostenlos <strong className="text-slate-900">IHR komplettes C-Level Netzwerk</strong>.</p>
                </div>
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 relative pt-14">
                  <div className="absolute top-0 left-8 -translate-y-1/2 w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-2xl font-black shadow-lg">3</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Ghostwriting</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">Damit Schritt 2 klappt, überlassen wir nichts dem Zufall. Wir liefern der CEO nicht nur das Video, sondern auch 2 fertige LinkedIn-Texte für ihre PR-Abteilung. Sie muss nur noch &quot;Posten&quot; drücken.</p>
                </div>
              </div>
            </div>
          )}

          {/* --- TAB 4: SIMULATOR (5K HACK) --- */}
          {activeTab === 'simulator' && (
            <div className="space-y-12">
              <header>
                <div className="inline-flex items-center bg-red-100 text-red-800 px-4 py-2 rounded-full font-bold text-sm mb-6 border border-red-200">
                  <Calculator className="w-4 h-4 mr-2" /> Budget Rettung
                </div>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Der 5k-Hack Simulator.</h2>
                <p className="text-xl text-slate-600 font-light max-w-3xl">Timo, spiel mit dem Regler. So senken wir die Produktionskosten drastisch, arbeiten profitabel und maximieren den Output für den Vertrieb.</p>
              </header>

              <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-14 shadow-2xl relative overflow-hidden border border-slate-800">
                <div className="absolute top-0 right-0 p-16 opacity-5 pointer-events-none"><Calculator className="w-96 h-96" /></div>

                <div className="grid md:grid-cols-2 gap-16 relative z-10">
                  <div className="space-y-10">
                    <div>
                      <h3 className="text-white font-bold text-3xl mb-2">Die &quot;Studio Days&quot;</h3>
                      <p className="text-slate-400 text-sm mb-8">Ein Agentur-Tag kostet 15.000 €. Wie viele Gäste batchen wir?</p>

                      <label className="block text-sm font-bold text-red-500 mb-4 uppercase tracking-widest">
                        Gäste pro Drehtag anpassen:
                      </label>
                      <div className="flex items-center gap-6 mb-2">
                        <input
                          type="range" min="1" max="4" value={guestCount}
                          onChange={(e) => setGuestCount(parseInt(e.target.value))}
                          className="w-full h-4 bg-slate-800 rounded-full appearance-none cursor-pointer accent-red-500 hover:accent-red-400 transition-all"
                        />
                        <span className="text-6xl font-black text-white w-20 text-center bg-slate-800 rounded-2xl py-2 border border-slate-700">{guestCount}</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-4 px-1">
                        <span>Teuer & Ineffizient</span>
                        <span>Lean & Skalierbar</span>
                      </div>
                    </div>

                    <div className="space-y-5 pt-8 border-t border-slate-800">
                      <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 opacity-50">Was wir dafür streichen</h4>
                      <div className={`flex items-start gap-4 transition-all duration-300 ${isLean ? 'opacity-100' : 'opacity-30'}`}>
                        <XCircle className="w-6 h-6 text-red-500 shrink-0"/>
                        <div>
                          <span className="font-bold text-white block mb-1">4-Mann Hollywood Set</span>
                          <span className="text-sm text-slate-400">Ersetzt durch agile 2er-Crew (CD & Hybrid-Kamera).</span>
                        </div>
                      </div>
                      <div className={`flex items-start gap-4 transition-all duration-300 ${isLean ? 'opacity-100' : 'opacity-30'}`}>
                        <XCircle className="w-6 h-6 text-red-500 shrink-0"/>
                        <div>
                          <span className="font-bold text-white block mb-1">5-Minuten Querformat Video</span>
                          <span className="text-sm text-slate-400">Niemand schaut das mobil. Nur noch 60-90s Vertical Hero-Cuts!</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-800 rounded-[2rem] p-10 border border-slate-700 flex flex-col justify-center shadow-inner text-center h-full">
                    <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-6">Deine Kosten pro Folge</p>
                    <p className={`text-[6rem] leading-none font-black mb-8 transition-all duration-500 ${isLean ? 'text-white drop-shadow-[0_0_25px_rgba(220,38,38,0.5)]' : 'text-slate-600'}`}>
                      {costPerVideo.toLocaleString('de-DE')} <span className="text-4xl">€</span>
                    </p>
                    <div className="flex justify-center mb-6">
                      {isLean ?
                          <span className="bg-green-500/20 text-green-400 text-sm font-bold px-6 py-2 rounded-full border border-green-500/30 flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Timos 5k-Vorgabe erreicht!</span> :
                          <span className="bg-red-500/20 text-red-400 text-sm font-bold px-6 py-2 rounded-full border border-red-500/30 flex items-center gap-2"><AlertTriangle className="w-4 h-4"/> Budget gesprengt</span>
                        }
                    </div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest border-t border-slate-700 pt-6">Agentur Tagesbudget: {totalBudget.toLocaleString('de-DE')} €</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* --- TAB 5: SALES / ANTI-TÜV --- */}
          {activeTab === 'sales' && (
            <div className="space-y-12">
              <header>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Die Anti-TÜV-Strategie.</h2>
                <p className="text-xl text-slate-600 font-light max-w-3xl">Das rechtliche Dilemma gelöst: Wie wir die TestingLab Marke monetarisieren, <strong className="text-slate-900">ohne</strong> jemals Produkthaftung zu übernehmen.</p>
              </header>

              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                  <div className="bg-slate-100 p-8 rounded-[2rem] border border-slate-200">
                    <h3 className="text-xl font-bold mb-3 flex items-center gap-3 text-slate-800"><XCircle className="w-6 h-6 text-slate-500"/> Das Legal-Problem</h3>
                    <p className="text-slate-600 leading-relaxed text-sm">Ein &quot;Approved by TestingLab&quot; Logo auf einem Stecker zieht bei einem Brandfall sofort E.ON in die Haftung. Jonas Prudlo blockt das sofort ab (zu Recht!).</p>
                  </div>

                  <div className="bg-slate-900 text-white p-8 rounded-[2rem] border-b-8 border-red-600 shadow-2xl relative overflow-hidden">
                    <ShieldCheck className="absolute -right-4 -bottom-4 w-32 h-32 text-slate-800 opacity-50" />
                    <h3 className="text-2xl font-black mb-4 relative z-10">Wir bewerten Code,<br/>kein brennendes Plastik.</h3>
                    <p className="text-slate-300 leading-relaxed text-sm mb-6 relative z-10">Wir zertifizieren ausschließlich die digitale Interoperabilität. Hersteller zahlen uns für einen <strong>Performance Report</strong> über den digitalen Handshake mit dem Netz. Das perfekte Deal-Asset für deren B2B-Sales.</p>
                    <ul className="space-y-3 relative z-10">
                      <li className="flex gap-3 text-slate-200 text-sm font-medium"><CheckCircle2 className="w-5 h-5 text-red-500 shrink-0"/> &quot;E.ON Ecosystem Ready&quot; (PDF Format)</li>
                      <li className="flex gap-3 text-slate-200 text-sm font-medium"><CheckCircle2 className="w-5 h-5 text-red-500 shrink-0"/> Zwingend inkl. rechtlichem Disclaimer</li>
                    </ul>
                  </div>
                </div>

                {/* Visual Mockup */}
                <div className="w-full flex justify-center lg:justify-end">
                  <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-200 relative transform rotate-3 hover:rotate-0 transition-all duration-500 hover:shadow-2xl w-full max-w-sm group">
                    <div className="absolute -top-4 -right-4 bg-red-600 text-white text-xs font-black px-4 py-2 rounded-full shadow-2xl transform rotate-12 uppercase tracking-widest group-hover:rotate-0 transition-transform">
                      10.000 € / Report
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                        <div className="flex items-center gap-2">
                           <div className="w-6 h-6 bg-red-600 rounded-md"></div>
                           <div className="text-sm font-black text-slate-900 tracking-tighter">e.on</div>
                        </div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 px-2 py-1 rounded">2026 Audit</span>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-black text-slate-800 text-lg leading-tight">Interoperability<br/>Report</h4>
                        <div className="flex gap-1 mt-2">
                          <div className="h-1.5 bg-slate-800 rounded-full w-1/3"></div>
                          <div className="h-1.5 bg-slate-200 rounded-full w-1/3"></div>
                          <div className="h-1.5 bg-slate-200 rounded-full w-1/3"></div>
                        </div>
                      </div>

                      <div className="h-24 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center">
                        <Activity className="w-10 h-10 text-slate-300" />
                      </div>

                      <div className="p-3 bg-slate-100 rounded-lg border border-slate-200">
                        <p className="text-[8px] text-slate-500 uppercase leading-relaxed text-justify font-bold">
                          Disclaimer: Dieser Report dokumentiert die Software-Interoperabilität. Er ist keine Hardware-Zertifizierung und befreit den Hersteller nicht von der Produkthaftung.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 pt-8">
                 <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex gap-4">
                  <FileText className="w-8 h-8 text-slate-800 shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold mb-1">Reality-Check PDFs (Lead Magnet)</h3>
                    <p className="text-sm text-slate-600">Wir publizieren 2x im Jahr harte B2B-Analysen (z.B. &quot;Bidirektionales Laden: Praxis vs. PPT&quot;). Download gegen E-Mail. Füllt die Sales-Pipeline.</p>
                  </div>
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex gap-4">
                  <Coffee className="w-8 h-8 text-slate-800 shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold mb-1">Micro-Events am Set</h3>
                    <p className="text-sm text-slate-600">Wenn gridX zum Videodreh da ist, laden wir morgens 5 deiner B2B-Wunschkunden als &quot;Zuschauer&quot; ins Lab ein. 100% Netzwerk, 0% Orga-Aufwand.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* --- TAB 6: ROADMAP --- */}
          {activeTab === 'roadmap' && (
            <div className="space-y-12 pb-20">
              <header className="text-center">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-600/20">
                  <Rocket className="w-10 h-10 text-white ml-1 mt-1" />
                </div>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Let&apos;s build it.</h2>
                <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto">Ideen sind billig, Execution ist alles. Was müssen wir heute entscheiden, um den ersten Studio-Tag in 2026 auf die Straße zu bringen?</p>
              </header>

              <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-slate-200 max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-6">
                  <h3 className="text-2xl font-bold text-slate-900">Action Plan (Q1)</h3>
                  <span className="bg-slate-100 text-slate-700 font-bold px-4 py-2 rounded-full text-sm">
                    {todos.filter(t => t.done).length} / {todos.length} Erledigt
                  </span>
                </div>

                <div className="space-y-4">
                  {todos.map(task => (
                    <button
                      key={task.id}
                      onClick={() => toggleTodo(task.id)}
                      className={`w-full flex items-center gap-5 p-6 rounded-2xl border-2 transition-all text-left ${task.done ? 'bg-slate-50 border-slate-200 opacity-60' : 'bg-white border-slate-200 hover:border-red-400 hover:shadow-md shadow-sm'}`}
                    >
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${task.done ? 'bg-slate-800 text-white border-slate-800' : 'border-2 border-slate-300 text-transparent'}`}>
                        {task.done && <CheckSquare className="w-5 h-5" />}
                      </div>
                      <span className={`text-lg font-medium transition-all ${task.done ? 'line-through text-slate-500' : 'text-slate-800'}`}>
                        {task.text}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-12 pt-8 border-t border-slate-100 flex justify-center">
                   <button
                    className={`px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-xl flex items-center gap-3 ${todos.every(t => t.done) ? 'bg-red-600 text-white hover:bg-red-700 transform hover:-translate-y-1' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                    disabled={!todos.every(t => t.done)}
                  >
                    Workshop Ergebnisse speichern & loslegen <Rocket className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
