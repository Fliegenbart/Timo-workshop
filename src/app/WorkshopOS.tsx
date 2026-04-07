'use client';

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import {
  TrendingUp, ShieldCheck, Calculator, Target, Rocket,
  ChevronRight, Activity, Share2, Zap, CheckCircle2,
  XCircle, FileText, Download, CheckSquare,
  ArrowRightLeft, Milestone, Coffee, Building2, Layers, RefreshCcw, GraduationCap, AlertTriangle
} from 'lucide-react';

// Daten
const engagementData = [
  { name: 'EP_1 (Simon)', 'E.ON Drive (Corp)': 89, 'Timo Feger': 226, 'Gast (Privat)': 108 },
  { name: 'EP_5 (Nadolny)', 'E.ON Drive (Corp)': 53, 'Timo Feger': 70, 'Gast (Privat)': 136 },
  { name: 'EP_6 (Barenkau)', 'E.ON Drive (Corp)': 34, 'Timo Feger': 55, 'Gast (Privat)': 101 },
  { name: 'EP_7 (Villa)', 'E.ON Drive (Corp)': 122, 'Timo Feger': 0, 'Gast (Privat)': 242 },
];

const internalRevenueData = [
  { unit: 'Group Innovation', aktuell: 125, potential: 2500 },
  { unit: 'EDG (B2C)', aktuell: 800, potential: 1000 },
  { unit: 'EIS (B2B)', aktuell: 0, potential: 1000 },
  { unit: 'Hydrogen', aktuell: 0, potential: 500 },
  { unit: 'EDT', aktuell: 250, potential: 500 },
  { unit: 'E.ON Netz', aktuell: 30, potential: 500 },
];

export default function WorkshopOS() {
  const [activeTab, setActiveTab] = useState('reboot');
  const [guestCount, setGuestCount] = useState(3);

  const [todos, setTodos] = useState([
    { id: 1, text: 'Lean-Production freigeben (3 Gäste / Tag)', done: false },
    { id: 2, text: 'electrified Retainer (Ghostwriting, Design, Video) für H1 aktivieren', done: false },
    { id: 3, text: 'Layout-Phase für "Ecosystem Ready" Zertifikate starten', done: false },
    { id: 4, text: 'Erstes Vorstands-Pitch-Deck für internes EIS-Budget in Auftrag geben', done: false }
  ]);

  const totalBudget = 15000;
  const costPerVideo = Math.round(totalBudget / guestCount);
  const isLean = guestCount >= 3;

  const toggleTodo = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const navItems = [
    { id: 'reboot', icon: Target, label: '1. Der Reboot 2026' },
    { id: 'data', icon: TrendingUp, label: '2. Vanity vs. Sanity' },
    { id: 'simulator', icon: Calculator, label: '3. Der 5k-Hack' },
    { id: 'sales', icon: Zap, label: '4. Die Sales-Engine' },
    { id: 'monetization', icon: ShieldCheck, label: '5. Das Anti-TÜV Modell' },
    { id: 'operating', icon: Layers, label: '6. Das Operating Model' },
    { id: 'internal', icon: ArrowRightLeft, label: '7. The Internal Hub' },
    { id: 'roadmap', icon: Milestone, label: '8. 24-Monate Masterplan' },
    { id: 'action', icon: Rocket, label: '9. Action Plan' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden selection:bg-red-200">

      {/* SIDEBAR */}
      <aside className="w-80 bg-slate-900 text-white flex flex-col shadow-2xl z-20 shrink-0">
        <div className="p-8 border-b border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5"><Activity className="w-32 h-32" /></div>
          <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.4)] mb-4 relative z-10">
            <Activity className="text-white w-7 h-7" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight relative z-10">TestingLab</h1>
          <p className="text-red-500 font-bold text-xs uppercase tracking-widest mt-1 relative z-10">Growth OS 2026</p>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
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

        <div className="p-6 border-t border-slate-800 space-y-4">
          <a
            href="/anamnese"
            className="block bg-red-600 hover:bg-red-700 text-white rounded-xl px-4 py-3 font-bold text-sm text-center shadow-lg shadow-red-600/20 transition-all"
          >
            → Anamnese (Teil 1)
          </a>
          <div className="text-xs text-slate-500 font-medium leading-relaxed">
            Powered by <strong className="text-white">electrified</strong><br/>
            Confidential &bull; E.ON Drive Strategy · Archiv Q4 2025
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto bg-slate-50 p-8 md:p-12 lg:p-16 scroll-smooth">
        <div className="max-w-6xl mx-auto pb-20">

          {/* TAB 1: REBOOT */}
          {activeTab === 'reboot' && (
            <div className="space-y-12 max-w-4xl">
              <header>
                <div className="inline-flex items-center bg-red-100 text-red-800 px-4 py-2 rounded-full font-bold text-sm mb-6 border border-red-200">
                  <Target className="w-4 h-4 mr-2" /> Strategischer Fokus
                </div>
                <h2 className="text-5xl lg:text-7xl font-black text-slate-900 mb-6 tracking-tight leading-tight">Willkommen in der <br/><span className="text-red-600">No-Bullshit-Zone.</span></h2>
                <p className="text-xl text-slate-600 leading-relaxed font-light">
                  Das TestingLab bleibt bei <strong className="text-slate-900">E.ON Drive</strong>. Das ist unser größter strategischer Hebel. Schluss mit Group-Innovation-Theorie. Ab heute geht es um harte Hardware, Deal-Enabling und echten B2B-Umsatz.
                </p>
              </header>

              <div className="grid md:grid-cols-2 gap-8 mt-12">
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 opacity-60 grayscale">
                  <div className="bg-slate-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                    <XCircle className="text-slate-600 w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 line-through text-slate-500">Group Innovation</h3>
                  <p className="text-slate-600">Forschungsprojekte, abstrakte Konzepte und B2C-Imagepflege ohne direkten Sales-Fokus.</p>
                </div>

                <div className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-2xl relative overflow-hidden border border-slate-800">
                  <div className="absolute top-0 right-0 p-8 opacity-10"><Zap className="w-48 h-48" /></div>
                  <div className="bg-red-600/20 border border-red-500/30 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 relative z-10">
                    <CheckCircle2 className="text-red-500 w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 relative z-10">E.ON Drive (B2B Sales)</h3>
                  <p className="text-slate-300 relative z-10">Hardware-Freigaben, Interoperabilität, Deal-Enabling für den Vertrieb und knallharte Lead-Generierung auf C-Level.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DATA */}
          {activeTab === 'data' && (
            <div className="space-y-12">
              <header className="max-w-4xl">
                <div className="inline-flex items-center bg-slate-200 text-slate-700 px-4 py-2 rounded-full font-bold text-sm mb-6 uppercase tracking-wider">Der Reality Check</div>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Vanity vs. Sanity.</h2>
                <p className="text-xl text-slate-600 font-light">Warum YouTube Geschichte ist. Die Zahlen beweisen: Unsere stärkste Waffe im B2B-Vertrieb ist das <strong>Audience Hijacking</strong> über unsere Gäste.</p>
              </header>

              <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-md border border-slate-200">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-slate-100 pb-6">
                  <h3 className="text-xl font-bold text-slate-800">Organisches Engagement (Likes)</h3>
                  <span className="bg-red-50 text-red-700 px-4 py-2 rounded-full text-xs font-bold border border-red-100 uppercase tracking-wider">Der Gast-Hebel</span>
                </div>
                <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={engagementData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontWeight: 600}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                      <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '16px', border: 'none'}}/>
                      <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
                      <Bar dataKey="E.ON Drive (Corp)" fill="#94a3b8" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="Timo Feger" fill="#0f172a" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="Gast (Privat)" fill="#dc2626" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SIMULATOR */}
          {activeTab === 'simulator' && (
            <div className="space-y-12 max-w-5xl">
              <header>
                <div className="inline-flex items-center bg-red-100 text-red-800 px-4 py-2 rounded-full font-bold text-sm mb-6 border border-red-200">
                  <Calculator className="w-4 h-4 mr-2" /> Budget Simulator
                </div>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Der 5k-Hack.</h2>
                <p className="text-xl text-slate-600 font-light">Zieh den Regler, Timo. So senken wir die Videoproduktionskosten, arbeiten agil und shiften das Budget in eine ganzheitliche Agenturbetreuung.</p>
              </header>

              <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-14 shadow-2xl relative overflow-hidden border border-slate-800">
                <div className="grid md:grid-cols-2 gap-16 relative z-10">
                  <div className="space-y-10">
                    <div>
                      <h3 className="text-white font-bold text-3xl mb-2">Die &quot;Studio Days&quot;</h3>
                      <p className="text-slate-400 text-sm mb-8">Agentur-Tagesbudget: 15.000 &euro;. Wie viele Gäste batchen wir?</p>
                      <input
                        type="range" min="1" max="4" value={guestCount}
                        onChange={(e) => setGuestCount(parseInt(e.target.value))}
                        className="w-full h-4 bg-slate-800 rounded-full appearance-none cursor-pointer accent-red-500"
                      />
                      <div className="mt-4 flex justify-between">
                         <span className="text-6xl font-black text-white">{guestCount} <span className="text-xl text-slate-500 uppercase">Gäste/Tag</span></span>
                      </div>
                    </div>

                    <div className="space-y-5 pt-8 border-t border-slate-800">
                      <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 opacity-50">Was wir dafür streichen</h4>
                      <div className={`flex items-start gap-4 transition-all duration-300 ${isLean ? 'opacity-100' : 'opacity-30'}`}>
                        <XCircle className="w-6 h-6 text-red-500 shrink-0"/>
                        <div>
                          <span className="font-bold text-white block mb-1">4-Mann Hollywood Set</span>
                          <span className="text-sm text-slate-400">Ersetzt durch agile 2er-Crew (CD &amp; Hybrid-Kamera).</span>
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

                  <div className="bg-slate-800 rounded-[2rem] p-10 border border-slate-700 flex flex-col justify-center text-center">
                    <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-6">Deine Kosten pro Folge</p>
                    <p className={`text-[5rem] leading-none font-black mb-8 ${isLean ? 'text-white drop-shadow-[0_0_25px_rgba(220,38,38,0.5)]' : 'text-slate-500'}`}>
                      {costPerVideo.toLocaleString('de-DE')} <span className="text-3xl">&euro;</span>
                    </p>
                    {isLean ?
                      <span className="bg-green-500/20 text-green-400 font-bold px-6 py-2 rounded-full mx-auto flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Timos 5k-Ziel erreicht!</span> :
                      <span className="bg-red-500/20 text-red-400 font-bold px-6 py-2 rounded-full mx-auto flex items-center gap-2"><AlertTriangle className="w-4 h-4"/> Budget gesprengt</span>
                    }
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SALES ENGINE */}
          {activeTab === 'sales' && (
            <div className="space-y-12">
              <header>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Die Sales-Engine.</h2>
                <p className="text-xl text-slate-600 font-light max-w-3xl">Wir nehmen das gesparte Video-Budget und bauen dir einen echten B2B Inbound-Funnel.</p>
              </header>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-[2rem] border border-slate-200">
                  <Share2 className="w-8 h-8 text-slate-800 mb-6" />
                  <h3 className="text-xl font-bold mb-3 text-slate-900">Guest Ghostwriting</h3>
                  <p className="text-slate-600 text-sm">Die Agentur liefert der CEO von gridX direkt perfekte LinkedIn-Texte zum Video. Garantiertes Audience Hijacking.</p>
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-slate-200">
                  <Download className="w-8 h-8 text-slate-800 mb-6" />
                  <h3 className="text-xl font-bold mb-3 text-slate-900">Reality-Check PDFs</h3>
                  <p className="text-slate-600 text-sm">Wir designen harte Whitepaper. Download auf LinkedIn nur gegen geschäftliche E-Mail-Adresse. Füllt euer B2B-CRM.</p>
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-slate-200">
                  <Coffee className="w-8 h-8 text-slate-800 mb-6" />
                  <h3 className="text-xl font-bold mb-3 text-slate-900">VIP Micro-Events</h3>
                  <p className="text-slate-600 text-sm">Wir laden 5 E.ON-Wunschkunden zum Videodreh ins Publikum ein. Exklusives Netzwerken am Set ohne Orga-Aufwand.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: ANTI TÜV */}
          {activeTab === 'monetization' && (
             <div className="space-y-12">
              <header className="max-w-4xl">
                 <div className="inline-flex items-center bg-slate-900 text-white px-4 py-2 rounded-full font-bold text-sm mb-6 uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 mr-2" /> Neue Umsatzquellen
                </div>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Das Anti-TÜV Modell.</h2>
                <p className="text-xl text-slate-600 font-light">Wir zertifizieren kein Plastik, wir bewerten Code. Wie wir die TestingLab Marke lukrativ monetarisieren, <strong className="text-slate-900">ohne</strong> Produkthaftung zu übernehmen.</p>
              </header>

              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="bg-white p-8 rounded-[2rem] border-l-8 border-red-600 shadow-xl relative overflow-hidden">
                    <h3 className="text-2xl font-black mb-4 relative z-10 text-slate-900">E.ON Ecosystem Ready</h3>
                    <p className="text-slate-600 leading-relaxed text-sm mb-6 relative z-10">Hersteller zahlen uns für einen <strong>Performance Report</strong> über den digitalen Handshake mit dem E.ON Netz. Inklusive wasserdichtem Haftungsausschluss.</p>
                    <ul className="space-y-3 relative z-10">
                      <li className="flex gap-3 text-slate-800 text-sm font-bold"><CheckCircle2 className="w-5 h-5 text-red-500 shrink-0"/> Trust-Faktor für Ausschreibungen der OEMs</li>
                      <li className="flex gap-3 text-slate-800 text-sm font-bold"><CheckCircle2 className="w-5 h-5 text-red-500 shrink-0"/> Agentur liefert High-End PDF Template-Design</li>
                    </ul>
                </div>

                <div className="w-full flex justify-center">
                  <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-200 relative transform rotate-3 hover:rotate-0 transition-all duration-500 hover:shadow-2xl w-full max-w-sm group">
                    <div className="absolute -top-4 -right-4 bg-red-600 text-white text-xs font-black px-4 py-2 rounded-full shadow-2xl transform rotate-12 uppercase tracking-widest group-hover:rotate-0 transition-transform">
                      10.000 &euro; / Report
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
            </div>
          )}

          {/* TAB 6: DAS OPERATING MODEL (RETAINER PITCH) */}
          {activeTab === 'operating' && (
            <div className="space-y-12">
              <header className="max-w-4xl">
                 <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-bold text-sm mb-6 border border-blue-200">
                  <Layers className="w-4 h-4 mr-2" /> Strategische Agentur-Rolle
                </div>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Das Operating Model.</h2>
                <p className="text-xl text-slate-600 font-light max-w-3xl">Timo, du hast keine Zeit für Admin und Event-Management. Damit du dich voll auf Deals konzentrieren kannst, operiert <strong className="text-slate-900">electrified</strong> im Hintergrund als deine verlängerte Werkbank.</p>
              </header>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Timos Bereich */}
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm relative overflow-hidden">
                  <h3 className="text-2xl font-black text-slate-900 mb-2">Timos Fokus</h3>
                  <p className="text-slate-500 font-bold uppercase tracking-wider text-xs mb-8">Der Host &amp; Dealmaker</p>
                  <ul className="space-y-6 relative z-10">
                    <li className="flex items-start gap-4 text-slate-700">
                      <Building2 className="w-6 h-6 text-slate-400 shrink-0 mt-1"/>
                      <div>
                        <strong className="block">C-Level Networking</strong>
                        <span className="text-sm">Gäste empfangen, B2B-Gespräche führen.</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-4 text-slate-700">
                      <Activity className="w-6 h-6 text-slate-400 shrink-0 mt-1"/>
                      <div>
                        <strong className="block">Hardware Sparring</strong>
                        <span className="text-sm">Das TestingLab fachlich weiterentwickeln.</span>
                      </div>
                    </li>
                  </ul>
                </div>

                {/* electrified Bereich (Der Retainer Pitch) */}
                <div className="bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl border-b-8 border-red-600 relative overflow-hidden text-white transform lg:-translate-y-4">
                  <h3 className="text-2xl font-black mb-2">electrified Operations</h3>
                  <p className="text-red-400 font-bold uppercase tracking-wider text-xs mb-8">Der Managed-Service Retainer</p>
                  <ul className="space-y-6 relative z-10">
                    <li className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center shrink-0 mt-1"><RefreshCcw className="w-5 h-5 text-red-500"/></div>
                      <div>
                        <strong className="block text-lg">Always-On Content Desk</strong>
                        <span className="text-slate-400 text-sm">Wir produzieren die Videos und managen als Ghostwriter den kompletten LinkedIn-Feed.</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center shrink-0 mt-1"><Download className="w-5 h-5 text-red-500"/></div>
                      <div>
                        <strong className="block text-lg">Asset &amp; Event Factory</strong>
                        <span className="text-slate-400 text-sm">Redaktion für Whitepaper, Layout der Zertifikate und Orga der Micro-Events am Set.</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: INTERNAL HUB (CROSS-CHARGING) */}
          {activeTab === 'internal' && (
            <div className="space-y-12">
              <header className="max-w-4xl">
                 <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-bold text-sm mb-6 border border-blue-200">
                  <ArrowRightLeft className="w-4 h-4 mr-2" /> E.ON Konzern Synergien
                </div>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">The Internal Hub.</h2>
                <p className="text-xl text-slate-600 font-light max-w-3xl">Das TestingLab verschenkt intern Millionen. Dein PDF zeigt: Wir haben bis 2027 ein <strong>Budget-Potenzial von 6,5 Mio &euro;</strong> bei anderen E.ON Units. Wir müssen anfangen, intern Budgets abzugreifen.</p>
              </header>

              <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-md border border-slate-200">
                <div className="flex justify-between items-end mb-8 border-b border-slate-100 pb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">Potenzial nach Unit (in Tsd. &euro;)</h3>
                    <p className="text-slate-500 text-sm">Status Quo vs. Ziel 2027</p>
                  </div>
                </div>

                <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={internalRevenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="unit" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                      <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '16px', border: 'none'}}/>
                      <Legend wrapperStyle={{paddingTop: '20px'}} />
                      <Bar dataKey="aktuell" name="Aktueller Umsatz" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="potential" name="Ziel 2027" fill="#dc2626" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-slate-900 text-white p-8 rounded-[2rem] flex flex-col md:flex-row items-center md:items-start gap-8 shadow-2xl">
                <Building2 className="w-16 h-16 text-blue-400 shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold mb-3">Euer Vorstands-Cockpit (Agentur Support)</h3>
                  <p className="text-slate-300 leading-relaxed">
                    Um diese internen Budgets bei Leo Birnbaum und Marc Spieker abzugreifen, brauchst du exzellente Pitch-Decks und Management-Reports. <strong>Dafür nutzt du uns.</strong> Wir bauen als strategische Agentur die Cases und Präsentationen, die dir intern Millionen-Budgets sichern.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: ROADMAP 24 MONATE */}
          {activeTab === 'roadmap' && (
            <div className="space-y-12 pb-20">
              <header className="text-center max-w-3xl mx-auto">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-500/30">
                  <Milestone className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Masterplan 26/27.</h2>
                <p className="text-xl text-slate-600 font-light">Wir denken nicht von Video zu Video. Das ist der gemeinsame, verbindliche 24-Monats-Plan zur Transformation des Labs.</p>
              </header>

              <div className="relative max-w-4xl mx-auto mt-16 border-l-4 border-slate-200 ml-4 md:ml-12 space-y-16 pb-12">

                {/* Phase 1 */}
                <div className="relative pl-10">
                  <div className="absolute -left-[14px] top-0 w-6 h-6 bg-red-600 rounded-full border-4 border-slate-50 shadow-md"></div>
                  <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
                    <span className="text-red-600 font-black text-sm uppercase tracking-widest mb-2 block">Phase 1: Q1/Q2 2026</span>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">The Operations Retainer</h3>
                    <p className="text-slate-600 mb-4">Umstellung auf Lean-Video Production (Batch-Shooting). electrified startet den monatlichen &quot;Always-On&quot; Retainer für LinkedIn, Ghostwriting und Asset-Design.</p>
                  </div>
                </div>

                {/* Phase 2 */}
                <div className="relative pl-10">
                  <div className="absolute -left-[14px] top-0 w-6 h-6 bg-slate-400 rounded-full border-4 border-slate-50"></div>
                  <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
                    <span className="text-slate-500 font-black text-sm uppercase tracking-widest mb-2 block">Phase 2: Q3/Q4 2026</span>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Lead Gen &amp; Internal Pitch</h3>
                    <p className="text-slate-600 mb-4">Release der ersten Reality-Check PDFs zur Lead-Generierung. Agentur baut die internen Vorstands-Pitches, um das EIS/EDG-Budget für 2027 zu sichern.</p>
                  </div>
                </div>

                {/* Phase 3 */}
                <div className="relative pl-10">
                  <div className="absolute -left-[14px] top-0 w-6 h-6 bg-slate-400 rounded-full border-4 border-slate-50"></div>
                  <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
                    <span className="text-slate-500 font-black text-sm uppercase tracking-widest mb-2 block">Phase 3: H1 2027</span>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3"><GraduationCap className="w-6 h-6 text-red-600"/> TestingLab Academy</h3>
                    <p className="text-slate-600 mb-4">Wir launchen das TestingLab als &quot;Masterclass&quot;. Produktion einer hochwertigen B2B-Videokurs-Reihe für Flottenbetreiber. Ein massives neues Geschäftsfeld für E.ON Drive.</p>
                  </div>
                </div>

                {/* Phase 4 */}
                <div className="relative pl-10">
                  <div className="absolute -left-[18px] top-0 w-8 h-8 bg-slate-900 rounded-full border-4 border-slate-50 flex items-center justify-center"><Rocket className="w-3 h-3 text-white" /></div>
                  <div className="bg-slate-900 text-white p-8 rounded-[2rem] border border-slate-800 shadow-2xl relative overflow-hidden">
                    <span className="text-red-500 font-black text-sm uppercase tracking-widest mb-2 block relative z-10">Phase 4: H2 2027</span>
                    <h3 className="text-3xl font-black mb-4 relative z-10">Das große Rebranding</h3>
                    <p className="text-slate-300 relative z-10">Vollständige Transformation. Neues Corporate Design, neuer Name (&quot;Product Realisation Hub&quot;) und exklusives C-Level Summit im Lab.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: ACTION PLAN */}
          {activeTab === 'action' && (
            <div className="space-y-12 pb-20">
              <header className="text-center">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-600/20">
                  <Rocket className="w-10 h-10 text-white ml-1 mt-1" />
                </div>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Execution is everything.</h2>
                <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto">Was müssen wir heute entscheiden, um Phase 1 des Masterplans direkt zu zünden?</p>
              </header>

              <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-slate-200 max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-6">
                  <h3 className="text-2xl font-bold text-slate-900">Entscheidungen (Q1/26)</h3>
                  <span className="bg-slate-100 text-slate-700 font-bold px-4 py-2 rounded-full text-sm">
                    {todos.filter(t => t.done).length} / {todos.length} Beschlossen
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
                    Workshop Ergebnisse speichern &amp; loslegen <Rocket className="w-5 h-5" />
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
