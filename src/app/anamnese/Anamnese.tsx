'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Activity, Clock, Play, Pause, RotateCcw, Download,
  ChevronRight, ChevronLeft, CheckCircle2, Circle,
  Rewind, Heart, Video, Archive, Flag, Coffee
} from 'lucide-react';

// ============================================================================
// TYPES & INITIAL STATE
// ============================================================================

type ItemStatus = 'done' | 'partial' | 'notstarted' | 'abandoned' | null;

type RueckblickItem = {
  id: string;
  text: string;
  status: ItemStatus;
  note: string;
};

type AnamneseState = {
  rueckblick: {
    items: RueckblickItem[];
    surprise: string;
  };
  bauch: {
    reframe: string;
    pain: string;
    freiraum: string;
    dream: string;
  };
  video: {
    kostenProFolge: string;
    offeneDeals: string;
    timoPosition: string;
    timoAnnahmen: string;
    electrifiedPosition: string;
    electrifiedAnnahmen: string;
    datenBedarf: string;
  };
  parking: {
    fragen: string;
    daten: string;
    aufgaben: string;
    vergessen: string;
  };
};

const INITIAL_STATE: AnamneseState = {
  rueckblick: {
    items: [
      { id: '1', text: 'Lean-Production freigeben (3 Gäste / Tag)', status: null, note: '' },
      { id: '2', text: 'electrified Retainer für H1 aktivieren', status: null, note: '' },
      { id: '3', text: 'Layout-Phase für "Ecosystem Ready" Zertifikate starten', status: null, note: '' },
      { id: '4', text: 'Erstes Vorstands-Pitch-Deck für internes EIS-Budget', status: null, note: '' },
    ],
    surprise: '',
  },
  bauch: {
    reframe: '',
    pain: '',
    freiraum: '',
    dream: '',
  },
  video: {
    kostenProFolge: '',
    offeneDeals: '',
    timoPosition: '',
    timoAnnahmen: '',
    electrifiedPosition: '',
    electrifiedAnnahmen: '',
    datenBedarf: '',
  },
  parking: {
    fragen: '',
    daten: '',
    aufgaben: '',
    vergessen: '',
  },
};

// Module time budgets in seconds
const MODULES = [
  { id: 'opening',   label: 'Opening',         seconds: 5 * 60,  icon: Flag },
  { id: 'rueckblick',label: '1. Rückblick',    seconds: 13 * 60, icon: Rewind },
  { id: 'bauch',     label: '2. Timos Bauch',  seconds: 25 * 60, icon: Heart },
  { id: 'pause',     label: 'Pause',           seconds: 5 * 60,  icon: Coffee },
  { id: 'video',     label: '3. Video-Dissens',seconds: 27 * 60, icon: Video },
  { id: 'parking',   label: '4. Parking Lot',  seconds: 10 * 60, icon: Archive },
  { id: 'close',     label: 'Close',           seconds: 5 * 60,  icon: CheckCircle2 },
] as const;

type ModuleId = typeof MODULES[number]['id'];

const STORAGE_KEY = 'timo-anamnese-v1';

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function Anamnese() {
  const [state, setState] = useState<AnamneseState>(INITIAL_STATE);
  const [activeModule, setActiveModule] = useState<ModuleId>('opening');
  const [loaded, setLoaded] = useState(false);

  // Timer
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.state) setState(parsed.state);
        if (parsed.activeModule) setActiveModule(parsed.activeModule);
        if (typeof parsed.totalSeconds === 'number') setTotalSeconds(parsed.totalSeconds);
      }
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  // Persist on change
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ state, activeModule, totalSeconds })
      );
    } catch {
      /* ignore */
    }
  }, [state, activeModule, totalSeconds, loaded]);

  // Tick timer
  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTotalSeconds((s) => s + 1);
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  // ---- derived: current module budget / elapsed ----
  const moduleIndex = MODULES.findIndex((m) => m.id === activeModule);
  const secondsBefore = MODULES.slice(0, moduleIndex).reduce((a, m) => a + m.seconds, 0);
  const currentModule = MODULES[moduleIndex];
  const moduleElapsed = Math.max(0, totalSeconds - secondsBefore);
  const moduleBudget = currentModule.seconds;
  const moduleRemaining = moduleBudget - moduleElapsed;
  const overBudget = moduleRemaining < 0;
  const warning = !overBudget && moduleRemaining <= 120; // last 2 min

  const totalBudget = MODULES.reduce((a, m) => a + m.seconds, 0);
  const totalRemaining = totalBudget - totalSeconds;

  // ---- handlers ----
  const goNext = () => {
    if (moduleIndex < MODULES.length - 1) {
      setActiveModule(MODULES[moduleIndex + 1].id);
    }
  };
  const goPrev = () => {
    if (moduleIndex > 0) {
      setActiveModule(MODULES[moduleIndex - 1].id);
    }
  };

  const resetAll = () => {
    if (!confirm('Alles zurücksetzen? Antworten, Timer und Fortschritt werden gelöscht.')) return;
    setState(INITIAL_STATE);
    setActiveModule('opening');
    setTotalSeconds(0);
    setRunning(false);
  };

  const exportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      totalSecondsUsed: totalSeconds,
      state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `timo-anamnese-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Shortcut helpers for deep state updates
  const updateRueckblickItem = (id: string, patch: Partial<RueckblickItem>) => {
    setState((s) => ({
      ...s,
      rueckblick: {
        ...s.rueckblick,
        items: s.rueckblick.items.map((it) => (it.id === id ? { ...it, ...patch } : it)),
      },
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-red-200">
      {/* ================= TOP BAR ================= */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-md">
              <Activity className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-black leading-tight">TestingLab</h1>
              <p className="text-[10px] font-bold uppercase tracking-widest text-red-600 leading-tight">
                Anamnese · Teil 1
              </p>
            </div>
          </div>

          {/* Timer block */}
          <div className="flex-1 flex items-center justify-center gap-8">
            <div className="text-center">
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Modul · {currentModule.label}
              </div>
              <div
                className={`text-4xl font-black font-mono tabular-nums ${
                  overBudget ? 'text-red-600' : warning ? 'text-orange-500' : 'text-slate-900'
                }`}
              >
                {formatTime(Math.abs(moduleRemaining))}
                {overBudget && <span className="text-lg ml-2">über</span>}
              </div>
            </div>

            <div className="h-12 w-px bg-slate-200" />

            <div className="text-center">
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Gesamt · Rest
              </div>
              <div className="text-2xl font-black font-mono tabular-nums text-slate-600">
                {formatTime(Math.max(0, totalRemaining))}
              </div>
            </div>
          </div>

          {/* Timer controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setRunning((r) => !r)}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all ${
                running
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-600/20'
              }`}
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {running ? 'Pause' : 'Start'}
            </button>
            <button
              onClick={resetAll}
              title="Alles zurücksetzen"
              className="p-2.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={exportJson}
              title="Antworten als JSON exportieren"
              className="p-2.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Module dots nav */}
        <div className="max-w-7xl mx-auto px-6 pb-4">
          <div className="flex items-center gap-2">
            {MODULES.map((m, i) => {
              const Icon = m.icon;
              const isActive = m.id === activeModule;
              const isPast = i < moduleIndex;
              return (
                <button
                  key={m.id}
                  onClick={() => setActiveModule(m.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                      : isPast
                      ? 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                      : 'bg-white border border-slate-200 text-slate-500 hover:border-slate-400'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <main className="max-w-5xl mx-auto px-6 py-12 pb-40">
        {activeModule === 'opening' && <OpeningModule />}

        {activeModule === 'rueckblick' && (
          <RueckblickModule
            items={state.rueckblick.items}
            surprise={state.rueckblick.surprise}
            onItemUpdate={updateRueckblickItem}
            onSurpriseChange={(v) =>
              setState((s) => ({ ...s, rueckblick: { ...s.rueckblick, surprise: v } }))
            }
          />
        )}

        {activeModule === 'bauch' && (
          <BauchModule
            bauch={state.bauch}
            onChange={(patch) => setState((s) => ({ ...s, bauch: { ...s.bauch, ...patch } }))}
          />
        )}

        {activeModule === 'pause' && <PauseModule />}

        {activeModule === 'video' && (
          <VideoModule
            video={state.video}
            onChange={(patch) => setState((s) => ({ ...s, video: { ...s.video, ...patch } }))}
          />
        )}

        {activeModule === 'parking' && (
          <ParkingModule
            parking={state.parking}
            onChange={(patch) => setState((s) => ({ ...s, parking: { ...s.parking, ...patch } }))}
          />
        )}

        {activeModule === 'close' && (
          <CloseModule onExport={exportJson} />
        )}
      </main>

      {/* ================= FOOTER NAV ================= */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-30">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <button
            onClick={goPrev}
            disabled={moduleIndex === 0}
            className="flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            Zurück
          </button>
          <div className="text-xs text-slate-500 font-medium">
            Modul {moduleIndex + 1} / {MODULES.length}
          </div>
          <button
            onClick={goNext}
            disabled={moduleIndex === MODULES.length - 1}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
          >
            Weiter
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </nav>
    </div>
  );
}

// ============================================================================
// HELPERS
// ============================================================================

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// ============================================================================
// SHARED UI
// ============================================================================

function ModuleHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: React.ReactNode;
}) {
  return (
    <header className="mb-12">
      <div className="inline-flex items-center bg-red-100 text-red-800 px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-widest mb-6 border border-red-200">
        {eyebrow}
      </div>
      <h2 className="text-5xl lg:text-6xl font-black tracking-tight leading-tight mb-6 text-slate-900">
        {title}
      </h2>
      <p className="text-xl text-slate-600 font-light leading-relaxed max-w-3xl">
        {intro}
      </p>
    </header>
  );
}

function TextArea({
  label,
  hint,
  value,
  onChange,
  rows = 4,
  placeholder,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <label className="block">
        <span className="block text-sm font-bold text-slate-900">{label}</span>
        {hint && <span className="block text-xs text-slate-500 font-medium mt-0.5">{hint}</span>}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl text-base leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none transition-all resize-y"
      />
    </div>
  );
}

// ============================================================================
// MODULE 0 — OPENING
// ============================================================================

function OpeningModule() {
  return (
    <div className="space-y-12">
      <ModuleHeader
        eyebrow="Willkommen · 5 min"
        title="Kurze Ansage vorab."
        intro={
          <>
            Wir sind heute <strong className="text-slate-900">in 90 Minuten fertig</strong>. Das ist
            Teil 1 — die Anamnese. Wir sammeln, wir entscheiden nichts. Alles, was
            nach einer Lösung klingt, landet im Parking Lot und wird in der Klausur bearbeitet.
          </>
        }
      />

      <div className="grid md:grid-cols-2 gap-6">
        <Rule icon="🟢" title="Was wir heute tun">
          Ehrlich zurückblicken, zuhören was Timo drückt, den Video-Konflikt auf
          Fakten reduzieren, offene Fragen für die Klausur sammeln.
        </Rule>
        <Rule icon="🔴" title="Was wir heute nicht tun">
          Keine Strategie-Entscheidungen. Keine neuen Roadmaps. Kein Pitch. Keine
          Agentur-Themen. Alles Inhaltliche kommt in Teil 2.
        </Rule>
        <Rule icon="⏱️" title="Zeit ist hart">
          Timer läuft oben mit. Wenn ein Modul überzieht, wird das sichtbar — wir
          springen trotzdem weiter, sonst sind wir nicht durch.
        </Rule>
        <Rule icon="👥" title="Dynamik">
          Informelle Runde. Beim Modul &quot;Timos Bauch&quot; sprechen Timo und David ausführlich, Mathias und Jonas hören eher zu und haken nur nach. Beim Video-Modul reden alle mit.
        </Rule>
      </div>

      <div className="bg-slate-900 text-white rounded-[2rem] p-10 shadow-2xl">
        <h3 className="text-2xl font-black mb-4">Die Agenda in 90 Minuten</h3>
        <div className="space-y-3 text-slate-300">
          {MODULES.map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.id} className="flex items-center gap-4 py-2 border-b border-slate-800 last:border-b-0">
                <Icon className="w-5 h-5 text-red-500 shrink-0" />
                <span className="flex-1 font-semibold text-white">{m.label}</span>
                <span className="text-sm font-mono tabular-nums text-slate-500">
                  {Math.round(m.seconds / 60)} min
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex gap-4">
        <Clock className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-red-900 mb-1">Bereit?</p>
          <p className="text-sm text-red-800">
            Oben rechts auf <strong>Start</strong> drücken, dann geht&apos;s los mit Modul 1.
          </p>
        </div>
      </div>
    </div>
  );
}

function Rule({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="font-black text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{children}</p>
    </div>
  );
}

// ============================================================================
// MODULE 1 — RÜCKBLICK
// ============================================================================

function RueckblickModule({
  items,
  surprise,
  onItemUpdate,
  onSurpriseChange,
}: {
  items: RueckblickItem[];
  surprise: string;
  onItemUpdate: (id: string, patch: Partial<RueckblickItem>) => void;
  onSurpriseChange: (v: string) => void;
}) {
  const statusOptions: { value: ItemStatus; label: string; color: string }[] = [
    { value: 'done', label: 'Umgesetzt', color: 'bg-green-100 text-green-800 border-green-300' },
    { value: 'partial', label: 'Angefangen', color: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
    { value: 'notstarted', label: 'Nicht angefangen', color: 'bg-slate-100 text-slate-700 border-slate-300' },
    { value: 'abandoned', label: 'Verworfen', color: 'bg-red-100 text-red-800 border-red-300' },
  ];

  return (
    <div className="space-y-12">
      <ModuleHeader
        eyebrow="Modul 1 · 13 min"
        title="Was ist seit dem letzten Workshop passiert?"
        intro={
          <>
            Ehrlicher Abgleich mit den vier To-Dos aus dem Workshop Q4 2025.
            Keine Scham, keine Rechtfertigung — nur Status und ein Satz <em>warum</em>.
          </>
        }
      />

      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={item.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-black text-slate-700 shrink-0">
                {idx + 1}
              </div>
              <h3 className="text-lg font-bold text-slate-900 pt-2">{item.text}</h3>
            </div>

            <div className="flex flex-wrap gap-2 mb-4 ml-14">
              {statusOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => onItemUpdate(item.id, { status: opt.value })}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                    item.status === opt.value
                      ? opt.color + ' ring-2 ring-offset-1 ring-slate-400'
                      : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="ml-14">
              <input
                type="text"
                value={item.note}
                onChange={(e) => onItemUpdate(item.id, { note: e.target.value })}
                placeholder="Warum? (ein Satz)"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-white rounded-[2rem] p-8">
        <h3 className="text-xl font-black mb-4">Die Überraschung der letzten Monate war…</h3>
        <textarea
          value={surprise}
          onChange={(e) => onSurpriseChange(e.target.value)}
          rows={3}
          placeholder="Was hat euch selbst am meisten überrascht — positiv oder negativ?"
          className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-2xl text-base text-white placeholder:text-slate-500 focus:border-red-400 focus:ring-2 focus:ring-red-900 outline-none resize-y"
        />
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 2 — TIMOS BAUCH
// ============================================================================

function BauchModule({
  bauch,
  onChange,
}: {
  bauch: AnamneseState['bauch'];
  onChange: (patch: Partial<AnamneseState['bauch']>) => void;
}) {
  return (
    <div className="space-y-12">
      <ModuleHeader
        eyebrow="Modul 2 · 25 min · Timo spricht"
        title="Was geht dir wirklich durch den Kopf?"
        intro={
          <>
            Vier Fragen an Timo. Kein Widerspruch, kein Kommentar — wir hören zu und schreiben
            mit. Interpretation kommt in der Klausur, nicht hier.
          </>
        }
      />

      <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-2xl p-5 flex gap-4">
        <div className="text-2xl">💡</div>
        <div>
          <p className="font-bold text-amber-900 mb-1">Regel für dieses Modul</p>
          <p className="text-sm text-amber-800 leading-relaxed">
            Mathias und Jonas fragen nur bei Unklarheit nach. Keine Gegenargumente, keine
            &quot;Ja aber&quot;-Einwürfe. Das ist Timos Bühne für 25 Minuten.
          </p>
        </div>
      </div>

      <div className="space-y-10">
        <QuestionBlock
          number="1"
          question="Beschreib das TestingLab in einem Satz — ohne die Wörter Video, LinkedIn, YouTube, Content, Folge oder Post."
          hint="Der Reframe-Trick: was ist das Lab, wenn wir den Kanal wegnehmen?"
        >
          <TextArea
            label=""
            value={bauch.reframe}
            onChange={(v) => onChange({ reframe: v })}
            rows={3}
          />
        </QuestionBlock>

        <QuestionBlock
          number="2"
          question="Was drückt dich gerade am meisten? Top 3."
          hint="Operativ, politisch, persönlich — alles zählt."
        >
          <TextArea
            label=""
            value={bauch.pain}
            onChange={(v) => onChange({ pain: v })}
            rows={5}
            placeholder="1. ...&#10;2. ...&#10;3. ..."
          />
        </QuestionBlock>

        <QuestionBlock
          number="3"
          question="Wenn du freie Hand hättest — was würdest du morgen sofort ändern?"
          hint="Ohne Vorstand, ohne Budget-Bedenken, ohne Rücksicht auf gewachsene Strukturen."
        >
          <TextArea
            label=""
            value={bauch.freiraum}
            onChange={(v) => onChange({ freiraum: v })}
            rows={4}
          />
        </QuestionBlock>

        <QuestionBlock
          number="4"
          question="Wovon träumst du — traust es aber noch nicht so richtig auszusprechen?"
          hint="Der heimliche Wunsch. Darf groß sein. Darf unrealistisch klingen."
        >
          <TextArea
            label=""
            value={bauch.dream}
            onChange={(v) => onChange({ dream: v })}
            rows={4}
          />
        </QuestionBlock>
      </div>
    </div>
  );
}

function QuestionBlock({
  number,
  question,
  hint,
  children,
}: {
  number: string;
  question: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm">
      <div className="flex items-start gap-5 mb-5">
        <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center font-black text-xl shrink-0 shadow-md shadow-red-600/20">
          {number}
        </div>
        <div className="pt-1">
          <h3 className="text-xl font-black text-slate-900 leading-snug mb-1">{question}</h3>
          {hint && <p className="text-sm text-slate-500 font-medium">{hint}</p>}
        </div>
      </div>
      <div className="ml-0 md:ml-17">{children}</div>
    </div>
  );
}

// ============================================================================
// PAUSE
// ============================================================================

function PauseModule() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="text-center space-y-6">
        <div className="w-24 h-24 bg-amber-100 border-4 border-amber-300 rounded-full flex items-center justify-center mx-auto shadow-lg">
          <Coffee className="w-12 h-12 text-amber-600" />
        </div>
        <h2 className="text-6xl font-black text-slate-900 tracking-tight">5 Minuten Pause.</h2>
        <p className="text-xl text-slate-600 font-light max-w-xl">
          Kaffee holen, durchatmen. Kamera darf aus. Danach geht&apos;s mit dem Video-Dissens weiter — der brenzligste Teil.
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 3 — VIDEO DISSENS
// ============================================================================

function VideoModule({
  video,
  onChange,
}: {
  video: AnamneseState['video'];
  onChange: (patch: Partial<AnamneseState['video']>) => void;
}) {
  return (
    <div className="space-y-12">
      <ModuleHeader
        eyebrow="Modul 3 · 27 min"
        title="TestingLab connects — weiter, umbauen, stoppen?"
        intro={
          <>
            Timo und electrified sehen das Format unterschiedlich. Wir reden heute{' '}
            <strong className="text-slate-900">nicht</strong> über die Entscheidung. Wir sammeln
            Fakten, Annahmen und Datenbedarf — dann geht das Ganze in die Klausur.
          </>
        }
      />

      {/* Zahlenbasis */}
      <div className="bg-slate-900 text-white rounded-[2rem] p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center">
            <span className="text-red-500 font-black">€</span>
          </div>
          <h3 className="text-xl font-black">Zahlen-Grundlage (5 min)</h3>
        </div>
        <p className="text-slate-400 text-sm mb-6">
          Timos Schätzung aus dem Pre-Work. Wenn nicht vorbereitet, jetzt live Daumen-mal-Pi.
        </p>
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 block mb-2">
              Kosten einer Folge all-in
            </label>
            <input
              type="text"
              value={video.kostenProFolge}
              onChange={(e) => onChange({ kostenProFolge: e.target.value })}
              placeholder="€ Agentur + Timos Zeit + Gäste-Orga + Nachbereitung"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:border-red-400 focus:ring-2 focus:ring-red-900 outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 block mb-2">
              Offene Drive-Deals, bei denen ein Video helfen könnte
            </label>
            <input
              type="text"
              value={video.offeneDeals}
              onChange={(e) => onChange({ offeneDeals: e.target.value })}
              placeholder="Anzahl + ggf. Namen"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:border-red-400 focus:ring-2 focus:ring-red-900 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Symmetrische Positionen */}
      <div>
        <h3 className="text-xl font-black text-slate-900 mb-6">
          Beide Positionen — gleichberechtigt (10 min)
        </h3>
        <p className="text-sm text-slate-500 mb-8">
          Regel: Jede Seite beschreibt die <em>eigene</em> Position in einem Satz und dann die
          Annahmen dahinter. Keine Verteidigung, keine Angriffe auf die andere Seite.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <PositionCard
            title="Timos Position"
            accent="border-slate-900"
            position={video.timoPosition}
            assumptions={video.timoAnnahmen}
            onPositionChange={(v) => onChange({ timoPosition: v })}
            onAssumptionsChange={(v) => onChange({ timoAnnahmen: v })}
            positionPlaceholder="z.B. „Für nur LinkedIn lohnen sich 15k pro Folge nicht — ich will kein Social-Media-Star werden."
            assumptionsPlaceholder="Worauf basiert das? (Kosten, eigene Rolle, Zielgruppe, …)"
          />
          <PositionCard
            title="electrified Position"
            accent="border-red-600"
            position={video.electrifiedPosition}
            assumptions={video.electrifiedAnnahmen}
            onPositionChange={(v) => onChange({ electrifiedPosition: v })}
            onAssumptionsChange={(v) => onChange({ electrifiedAnnahmen: v })}
            positionPlaceholder="z.B. „Auf LinkedIn reicht 1 qualifizierter View — das Video ist ein Sales-Asset, nicht Reichweiten-Content."
            assumptionsPlaceholder="Worauf basiert das? (Lead-Qualität, Deal-Hebel, Trust-Effekt, …)"
          />
        </div>
      </div>

      {/* Datenbedarf */}
      <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm">
        <h3 className="text-xl font-black text-slate-900 mb-2">
          Was müssten wir wissen, um das in der Klausur zu entscheiden? (10 min)
        </h3>
        <p className="text-sm text-slate-500 mb-6">
          Das ist der eigentliche Output dieses Moduls. Liste von harten Datenpunkten, die wir bis
          zur Klausur besorgen.
        </p>
        <TextArea
          label=""
          value={video.datenBedarf}
          onChange={(v) => onChange({ datenBedarf: v })}
          rows={8}
          placeholder="- Durchschnittliche LinkedIn-Views pro Folge&#10;- Conversion View → Gespräch&#10;- Deal-Size im Drive B2B&#10;- Alternative Kosten (was ersetzt das Video?)&#10;- ..."
        />
      </div>
    </div>
  );
}

function PositionCard({
  title,
  accent,
  position,
  assumptions,
  onPositionChange,
  onAssumptionsChange,
  positionPlaceholder,
  assumptionsPlaceholder,
}: {
  title: string;
  accent: string;
  position: string;
  assumptions: string;
  onPositionChange: (v: string) => void;
  onAssumptionsChange: (v: string) => void;
  positionPlaceholder: string;
  assumptionsPlaceholder: string;
}) {
  return (
    <div className={`bg-white border-t-8 ${accent} rounded-[2rem] p-7 shadow-md border-slate-200 border-x border-b`}>
      <h4 className="text-lg font-black text-slate-900 mb-5">{title}</h4>
      <div className="space-y-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
            Position (ein Satz)
          </label>
          <textarea
            value={position}
            onChange={(e) => onPositionChange(e.target.value)}
            rows={3}
            placeholder={positionPlaceholder}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none resize-y"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
            Annahmen dahinter
          </label>
          <textarea
            value={assumptions}
            onChange={(e) => onAssumptionsChange(e.target.value)}
            rows={5}
            placeholder={assumptionsPlaceholder}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none resize-y"
          />
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 4 — PARKING LOT
// ============================================================================

function ParkingModule({
  parking,
  onChange,
}: {
  parking: AnamneseState['parking'];
  onChange: (patch: Partial<AnamneseState['parking']>) => void;
}) {
  return (
    <div className="space-y-12">
      <ModuleHeader
        eyebrow="Modul 4 · 10 min"
        title="Parking Lot."
        intro={
          <>
            Alles was in die Klausur gehört — Fragen, Daten-Aufgaben, Verantwortlichkeiten und
            Dinge, die wir auf keinen Fall vergessen dürfen.
          </>
        }
      />

      <div className="grid md:grid-cols-2 gap-6">
        <ParkingCard
          icon="❓"
          title="Offene Fragen für die Klausur"
          hint="Was muss in Teil 2 geklärt werden? 3–5 Punkte."
          value={parking.fragen}
          onChange={(v) => onChange({ fragen: v })}
        />
        <ParkingCard
          icon="📊"
          title="Daten & Fakten, die wir besorgen müssen"
          hint="Was fehlt uns an Zahlen/Kontext bis zur Klausur?"
          value={parking.daten}
          onChange={(v) => onChange({ daten: v })}
        />
        <ParkingCard
          icon="👤"
          title="Wer macht was bis wann?"
          hint="Konkret, mit Namen und Deadline."
          value={parking.aufgaben}
          onChange={(v) => onChange({ aufgaben: v })}
        />
        <ParkingCard
          icon="⚠️"
          title="Was dürfen wir nicht vergessen?"
          hint="Sachen, die sonst zwischen den Stühlen landen."
          value={parking.vergessen}
          onChange={(v) => onChange({ vergessen: v })}
        />
      </div>
    </div>
  );
}

function ParkingCard({
  icon,
  title,
  hint,
  value,
  onChange,
}: {
  icon: string;
  title: string;
  hint: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-[2rem] p-7 shadow-sm">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-lg font-black text-slate-900 mb-1">{title}</h3>
      <p className="text-xs text-slate-500 mb-4">{hint}</p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:border-red-400 focus:ring-2 focus:ring-red-100 outline-none resize-y"
      />
    </div>
  );
}

// ============================================================================
// CLOSE
// ============================================================================

function CloseModule({ onExport }: { onExport: () => void }) {
  return (
    <div className="space-y-12">
      <ModuleHeader
        eyebrow="Close · 5 min"
        title="Das war Teil 1."
        intro={
          <>
            Anamnese komplett. Jetzt: Export sichern, Regnose-Homework an Timo schicken, Klausur-Termin fixieren.
          </>
        }
      />

      <div className="bg-slate-900 text-white rounded-[2rem] p-10 shadow-2xl space-y-8">
        <div>
          <h3 className="text-2xl font-black mb-2">Homework für Timo bis Klausur</h3>
          <p className="text-slate-400 text-sm mb-6">
            Das ist die Regnose 2030. Ruhige 15 Minuten allein, kein Gruppen-Brainstorm.
          </p>
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 text-slate-300 leading-relaxed text-sm">
            <p className="mb-3 font-semibold text-white">
              &quot;Es ist März 2030. Das TestingLab wird im Handelsblatt portraitiert.&quot;
            </p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Was ist die Überschrift des Artikels? (ein Satz)</li>
              <li>Drei Schlüsselmomente aus 2026 / 2027 / 2028, die den Unterschied gemacht haben</li>
              <li>Eine Sache, die wir 2026 <em>nicht</em> gemacht haben — und die sich rückblickend als genau richtig erwies</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6">
          <h3 className="text-lg font-black mb-3">Nächste Schritte</h3>
          <ol className="space-y-2 text-sm text-slate-300 list-decimal list-inside">
            <li>David exportiert jetzt die Antworten als JSON</li>
            <li>Kurzes Protokoll in WhatsApp / Doc für alle vier</li>
            <li>Regnose-Prompt an Timo per Mail</li>
            <li>Klausur-Termin fixieren (electrified intern + Jonas)</li>
            <li>Daten-Aufgaben aus dem Parking Lot verteilen</li>
          </ol>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onExport}
          className="px-10 py-5 bg-red-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-red-600/30 hover:bg-red-700 hover:-translate-y-0.5 transition-all flex items-center gap-3"
        >
          <Download className="w-5 h-5" />
          Antworten als JSON exportieren
        </button>
      </div>
    </div>
  );
}
