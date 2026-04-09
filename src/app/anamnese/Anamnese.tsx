'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Play, Pause, RotateCcw, Download,
  ChevronRight, ChevronLeft, CheckCircle2,
  Flag, Eye, Building2, GitCompare, Coffee, Lightbulb,
  Wrench, Compass, Plus, X, ThumbsUp, ThumbsDown, HelpCircle, FileText
} from 'lucide-react';

// ============================================================================
// TYPES
// ============================================================================

type ThesisStatus = 'confirmed' | 'rejected' | 'unclear' | null;

type Delta = {
  id: string;
  lab: string;
  konzern: string;
  implikation: string;
};

type Thesis = {
  id: string;
  title: string;
  body: string;
  status: ThesisStatus;
  note: string;
};

type OpsTask = {
  id: string;
  aufgabe: string;
  frequenz: string;
  kritikalitaet: string;
  uebernahme: string;
};

type OpenQuestion = {
  id: string;
  frage: string;
  owner: string;
};

type PerspectiveFields = {
  portfolio: string;
  deals: string;
  slots: string;
  frei: string;
};

type LagebildState = {
  opening: { ziel: string };
  lab: PerspectiveFields;
  konzern: PerspectiveFields;
  deltas: Delta[];
  thesen: Thesis[];
  ops: OpsTask[];
  close: {
    richtung: string;
    fragen: OpenQuestion[];
  };
};

// ============================================================================
// INITIAL STATE
// ============================================================================

const uid = () => Math.random().toString(36).slice(2, 10);

const EMPTY_PERSPECTIVE: PerspectiveFields = {
  portfolio: '',
  deals: '',
  slots: '',
  frei: '',
};

const INITIAL_THESEN: Thesis[] = [
  {
    id: 't1',
    title: 'Lab-Slots sind knappes Inventar',
    body: 'Das Lab verkauft keine Dienstleistungen, sondern zeitlich verderbliche Buchungsplätze. Alles Weitere (Preisbildung, Priorisierung, Kunden-Gespräche) folgt daraus.',
    status: null,
    note: '',
  },
  {
    id: 't2',
    title: '„E.ON-Ready" als publizierter Markt-Standard',
    body: 'Eine veröffentlichte Golden-Device-Liste macht das Lab vom internen Filter zum Gatekeeper eines De-facto-Standards. Vergleich: Tesla Supercharger, Apple MFi.',
    status: null,
    note: '',
  },
  {
    id: 't3',
    title: 'BU-übergreifende Wiederverwendung',
    body: 'Test-Ergebnisse müssen systematisch zwischen Fleet, Home, Drive, EIS, EDG wiederverwendbar werden. Ein Test bezahlt, mehrere BUs profitieren — das verändert die interne Budget-Conversation.',
    status: null,
    note: '',
  },
  {
    id: 't4',
    title: 'Early Access für externe Kunden',
    body: 'Kunden, die ihre Roadmap frühzeitig teilen, bekommen Priority-Slots. Das Lab gewinnt Marktintel, der Kunde spart Zeit. Gegenteil von First-come-first-served.',
    status: null,
    note: '',
  },
];

const INITIAL_STATE: LagebildState = {
  opening: { ziel: '' },
  lab: { ...EMPTY_PERSPECTIVE },
  konzern: { ...EMPTY_PERSPECTIVE },
  deltas: [
    { id: uid(), lab: '', konzern: '', implikation: '' },
    { id: uid(), lab: '', konzern: '', implikation: '' },
    { id: uid(), lab: '', konzern: '', implikation: '' },
  ],
  thesen: INITIAL_THESEN,
  ops: [
    { id: uid(), aufgabe: '', frequenz: '', kritikalitaet: '', uebernahme: '' },
  ],
  close: {
    richtung: '',
    fragen: [{ id: uid(), frage: '', owner: '' }],
  },
};

// ============================================================================
// MODULES
// ============================================================================

const MODULES = [
  { id: 'opening',  label: 'Opening',                 seconds:  5 * 60, icon: Flag },
  { id: 'lab',      label: '1 · Perspektive Lab',     seconds: 15 * 60, icon: Eye },
  { id: 'konzern',  label: '2 · Perspektive Konzern', seconds: 15 * 60, icon: Building2 },
  { id: 'deltas',   label: '3 · Deltas',              seconds: 10 * 60, icon: GitCompare },
  { id: 'pause',    label: 'Pause',                   seconds:  5 * 60, icon: Coffee },
  { id: 'thesen',   label: '4 · Thesen',              seconds: 20 * 60, icon: Lightbulb },
  { id: 'ops',      label: '5 · Operative Übernahme', seconds: 10 * 60, icon: Wrench },
  { id: 'close',    label: '6 · Richtung & Fragen',   seconds: 10 * 60, icon: Compass },
] as const;

type ModuleId = typeof MODULES[number]['id'];

const STORAGE_KEY = 'timo-lagebild-v1';

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function Anamnese() {
  const [state, setState] = useState<LagebildState>(INITIAL_STATE);
  const [activeModule, setActiveModule] = useState<ModuleId>('opening');
  const [loaded, setLoaded] = useState(false);

  const [totalSeconds, setTotalSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Load
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.state) setState({ ...INITIAL_STATE, ...parsed.state });
        if (parsed.activeModule) setActiveModule(parsed.activeModule);
        if (typeof parsed.totalSeconds === 'number') setTotalSeconds(parsed.totalSeconds);
      }
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  // Persist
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

  // Timer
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

  // Derived time
  const moduleIndex = MODULES.findIndex((m) => m.id === activeModule);
  const secondsBefore = MODULES.slice(0, moduleIndex).reduce((a, m) => a + m.seconds, 0);
  const currentModule = MODULES[moduleIndex];
  const moduleElapsed = Math.max(0, totalSeconds - secondsBefore);
  const moduleBudget = currentModule.seconds;
  const moduleRemaining = moduleBudget - moduleElapsed;
  const overBudget = moduleRemaining < 0;
  const warning = !overBudget && moduleRemaining <= 120;

  const totalBudget = MODULES.reduce((a, m) => a + m.seconds, 0);
  const totalRemaining = totalBudget - totalSeconds;

  // Nav
  const goNext = () => {
    if (moduleIndex < MODULES.length - 1) setActiveModule(MODULES[moduleIndex + 1].id);
  };
  const goPrev = () => {
    if (moduleIndex > 0) setActiveModule(MODULES[moduleIndex - 1].id);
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
    a.download = `timo-lagebild-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportMarkdown = () => {
    const md = buildMarkdown(state);
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `timo-lagebild-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // State helpers
  const setField = <K extends keyof LagebildState>(key: K, value: LagebildState[K]) => {
    setState((s) => ({ ...s, [key]: value }));
  };

  const setPerspective = (key: 'lab' | 'konzern', field: keyof PerspectiveFields, value: string) => {
    setState((s) => ({ ...s, [key]: { ...s[key], [field]: value } }));
  };

  const setDelta = (id: string, field: keyof Omit<Delta, 'id'>, value: string) => {
    setState((s) => ({
      ...s,
      deltas: s.deltas.map((d) => (d.id === id ? { ...d, [field]: value } : d)),
    }));
  };

  const setThesis = (id: string, patch: Partial<Thesis>) => {
    setState((s) => ({
      ...s,
      thesen: s.thesen.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));
  };

  const addOpsTask = () => {
    setState((s) => ({
      ...s,
      ops: [...s.ops, { id: uid(), aufgabe: '', frequenz: '', kritikalitaet: '', uebernahme: '' }],
    }));
  };
  const removeOpsTask = (id: string) => {
    setState((s) => ({ ...s, ops: s.ops.filter((t) => t.id !== id) }));
  };
  const setOpsTask = (id: string, field: keyof Omit<OpsTask, 'id'>, value: string) => {
    setState((s) => ({
      ...s,
      ops: s.ops.map((t) => (t.id === id ? { ...t, [field]: value } : t)),
    }));
  };

  const addQuestion = () => {
    setState((s) => ({
      ...s,
      close: { ...s.close, fragen: [...s.close.fragen, { id: uid(), frage: '', owner: '' }] },
    }));
  };
  const removeQuestion = (id: string) => {
    setState((s) => ({
      ...s,
      close: { ...s.close, fragen: s.close.fragen.filter((q) => q.id !== id) },
    }));
  };
  const setQuestion = (id: string, field: keyof Omit<OpenQuestion, 'id'>, value: string) => {
    setState((s) => ({
      ...s,
      close: {
        ...s.close,
        fragen: s.close.fragen.map((q) => (q.id === id ? { ...q, [field]: value } : q)),
      },
    }));
  };

  // ==========================================================================
  // RENDER
  // ==========================================================================

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* SIDEBAR */}
      <aside className="w-80 bg-slate-900 text-white flex flex-col shadow-2xl z-20 shrink-0">
        <div className="p-8 border-b border-slate-800">
          <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.4)] mb-4">
            <Compass className="text-white w-7 h-7" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">TestingLab</h1>
          <p className="text-red-500 font-bold text-xs uppercase tracking-widest mt-1">Teil 1 · Lagebild</p>
          <p className="text-slate-400 text-xs mt-3 leading-relaxed">
            90 Min · Videocall · Zwei Perspektiven, eine Landkarte, offene Fragen für Teil 2.
          </p>
        </div>

        {/* Timer */}
        <div className="px-6 py-5 border-b border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs uppercase tracking-wider text-slate-500 font-bold">Gesamt</span>
            <span className={`text-xs font-mono ${totalRemaining < 0 ? 'text-red-400' : 'text-slate-400'}`}>
              {fmt(totalRemaining)} übrig
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setRunning((r) => !r)}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-lg px-3 py-2 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {running ? 'Pause' : 'Start'}
            </button>
            <button
              onClick={resetAll}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg px-3 py-2 transition-colors"
              title="Alles zurücksetzen"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-3 text-center">
            <div className="text-2xl font-mono font-bold text-white">{fmt(totalSeconds)}</div>
            <div className={`text-xs font-semibold mt-1 ${overBudget ? 'text-red-400' : warning ? 'text-amber-400' : 'text-slate-500'}`}>
              Modul: {overBudget ? `+${fmt(-moduleRemaining)} über` : `${fmt(moduleRemaining)} übrig`}
            </div>
          </div>
        </div>

        {/* Module nav */}
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {MODULES.map((m) => {
            const Icon = m.icon;
            const isActive = activeModule === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveModule(m.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold text-xs transition-all ${
                  isActive
                    ? 'bg-red-600 text-white shadow-lg'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span className="flex-1 text-left">{m.label}</span>
                <span className="text-[10px] font-mono opacity-60">{Math.round(m.seconds / 60)}&apos;</span>
              </button>
            );
          })}
        </nav>

        {/* Export */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <button
            onClick={exportMarkdown}
            className="w-full bg-slate-800 hover:bg-slate-700 text-white rounded-lg px-3 py-2 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <FileText className="w-4 h-4" /> Protokoll (.md)
          </button>
          <button
            onClick={exportJson}
            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg px-3 py-2 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4" /> JSON
          </button>
          <a
            href="/"
            className="block text-center text-slate-500 hover:text-slate-300 text-xs pt-2"
          >
            ← zurück zu WorkshopOS
          </a>
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 overflow-y-auto bg-slate-50">
        <div className="max-w-5xl mx-auto px-10 py-12 pb-32">
          <ModuleHeader
            module={currentModule}
            moduleIndex={moduleIndex}
            total={MODULES.length}
            overBudget={overBudget}
            warning={warning}
          />

          <div className="mt-10">
            {activeModule === 'opening' && (
              <OpeningModule
                ziel={state.opening.ziel}
                onZiel={(v) => setField('opening', { ziel: v })}
              />
            )}
            {activeModule === 'lab' && (
              <PerspectiveModule
                accent="red"
                title="Perspektive Lab"
                subtitle="Timo spricht. Ihr hört zu und tippt mit. Keine Unterbrechungen durch die Konzern-Sicht — die kommt gleich."
                fields={state.lab}
                onChange={(f, v) => setPerspective('lab', f, v)}
                labels={LAB_LABELS}
              />
            )}
            {activeModule === 'konzern' && (
              <PerspectiveModule
                accent="blue"
                title="Perspektive Konzern"
                subtitle="Die Außensicht aus dem Konzern. Was sieht man von dort, das aus dem Lab heraus unsichtbar ist?"
                fields={state.konzern}
                onChange={(f, v) => setPerspective('konzern', f, v)}
                labels={KONZERN_LABELS}
              />
            )}
            {activeModule === 'deltas' && (
              <DeltasModule deltas={state.deltas} onChange={setDelta} />
            )}
            {activeModule === 'pause' && <PauseModule />}
            {activeModule === 'thesen' && (
              <ThesenModule thesen={state.thesen} onChange={setThesis} />
            )}
            {activeModule === 'ops' && (
              <OpsModule
                ops={state.ops}
                onAdd={addOpsTask}
                onRemove={removeOpsTask}
                onChange={setOpsTask}
              />
            )}
            {activeModule === 'close' && (
              <CloseModule
                richtung={state.close.richtung}
                onRichtung={(v) =>
                  setField('close', { ...state.close, richtung: v })
                }
                fragen={state.close.fragen}
                onAddQuestion={addQuestion}
                onRemoveQuestion={removeQuestion}
                onChangeQuestion={setQuestion}
              />
            )}
          </div>

          {/* Footer nav */}
          <div className="mt-16 flex items-center justify-between border-t border-slate-200 pt-6">
            <button
              onClick={goPrev}
              disabled={moduleIndex === 0}
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Zurück
            </button>
            <div className="text-xs text-slate-400 font-mono">
              {moduleIndex + 1} / {MODULES.length}
            </div>
            <button
              onClick={goNext}
              disabled={moduleIndex === MODULES.length - 1}
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Weiter <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

function ModuleHeader({
  module,
  moduleIndex,
  total,
  overBudget,
  warning,
}: {
  module: typeof MODULES[number];
  moduleIndex: number;
  total: number;
  overBudget: boolean;
  warning: boolean;
}) {
  const Icon = module.icon;
  return (
    <header className="flex items-start gap-5">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
        overBudget ? 'bg-red-100 text-red-700' : warning ? 'bg-amber-100 text-amber-700' : 'bg-slate-900 text-white'
      }`}>
        <Icon className="w-7 h-7" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest font-bold text-slate-500 mb-1">
          Modul {moduleIndex + 1} / {total} · {Math.round(module.seconds / 60)} Minuten
        </div>
        <h1 className="text-4xl font-black tracking-tight text-slate-900">{module.label}</h1>
      </div>
    </header>
  );
}

type PerspectiveLabels = {
  portfolio: { label: string; hint: string };
  deals: { label: string; hint: string };
  slots: { label: string; hint: string };
  frei: { label: string; hint: string };
};

const LAB_LABELS: PerspectiveLabels = {
  portfolio: {
    label: 'BU-Portfolio intern',
    hint: 'Welche E.ON BUs sind aktive Kunden, welche reden nur, welche schlafen? Namen nennen.',
  },
  deals: {
    label: 'Letzte 3 Deals (intern & extern)',
    hint: 'Was hat gezogen, was nicht? Woran hing die Entscheidung?',
  },
  slots: {
    label: 'Slot-Auslastung Q2/Q3',
    hint: 'Wie viele Slots, wie viele verkauft, wo sind die Löcher im Kalender?',
  },
  frei: {
    label: 'Momentum-Gefühl',
    hint: 'Freitext. Was treibt Timo gerade um, worüber redet er in der Session ungefragt?',
  },
};

const KONZERN_LABELS: PerspectiveLabels = {
  portfolio: {
    label: 'Budget-Landschaft 2026',
    hint: 'Wo liegt 2026 das Budget in den BUs? Wer wächst, wer friert ein?',
  },
  deals: {
    label: 'Reale Entscheider',
    hint: 'Wer entscheidet in den relevanten BUs tatsächlich — nicht laut Orgchart, sondern faktisch?',
  },
  slots: {
    label: 'Holding-Trends',
    hint: 'Welche Themen bewegt die Holding gerade, die das Lab noch nicht auf dem Radar hat?',
  },
  frei: {
    label: 'Blinde Flecken des Labs',
    hint: 'Was sieht das Lab aus seiner Position heraus nicht, was vom Konzern aus offensichtlich ist?',
  },
};

function PerspectiveModule({
  accent,
  title,
  subtitle,
  fields,
  onChange,
  labels,
}: {
  accent: 'red' | 'blue';
  title: string;
  subtitle: string;
  fields: PerspectiveFields;
  onChange: (field: keyof PerspectiveFields, value: string) => void;
  labels: PerspectiveLabels;
}) {
  const accentBar = accent === 'red' ? 'bg-red-600' : 'bg-blue-600';
  const accentText = accent === 'red' ? 'text-red-700' : 'text-blue-700';
  return (
    <div className="space-y-6">
      <div className={`border-l-4 ${accentBar} pl-5 py-2`}>
        <div className={`text-xs uppercase tracking-widest font-bold ${accentText} mb-1`}>{title}</div>
        <p className="text-slate-600 text-sm leading-relaxed max-w-2xl">{subtitle}</p>
      </div>

      {(Object.keys(labels) as (keyof PerspectiveFields)[]).map((key) => (
        <Field
          key={key}
          label={labels[key].label}
          hint={labels[key].hint}
          value={fields[key]}
          onChange={(v) => onChange(key, v)}
          rows={key === 'frei' ? 4 : 3}
        />
      ))}
    </div>
  );
}

function OpeningModule({ ziel, onZiel }: { ziel: string; onZiel: (v: string) => void }) {
  return (
    <div className="space-y-8">
      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Setup in 5 Minuten</h2>
        <ul className="space-y-3 text-slate-700 text-sm leading-relaxed">
          <li className="flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <span><strong>Zwei Sichten auf dieselbe Lage.</strong> Erst Lab, dann Konzern. Keine Unterbrechungen, keine Verteidigung.</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <span><strong>Heute wird nichts entschieden.</strong> Ziel ist eine Landkarte plus eine Liste von Fragen, die wir bis Teil 2 beantworten.</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <span><strong>Thesen sind zum Reagieren.</strong> Es gibt vier Thesen. Ihr sagt: klingt richtig, klingt falsch, oder muss ich erst prüfen.</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <span><strong>Timer läuft mit.</strong> Wenn ein Modul überzieht, ist das eine Information, kein Fehler.</span>
          </li>
        </ul>
      </div>

      <Field
        label="Was müssen wir am Ende dieser Session wissen?"
        hint="Eine oder zwei konkrete Erkenntnisse, an denen wir messen, ob die 90 Minuten sich gelohnt haben."
        value={ziel}
        onChange={onZiel}
        rows={3}
      />
    </div>
  );
}

function DeltasModule({
  deltas,
  onChange,
}: {
  deltas: Delta[];
  onChange: (id: string, field: keyof Omit<Delta, 'id'>, value: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <p className="text-slate-600 leading-relaxed">
          Wo weichen Lab- und Konzernsicht voneinander ab? Maximal drei Deltas — das sind die Punkte, an denen sich die Vertriebsstrategie wahrscheinlich bewegen muss.
        </p>
      </div>

      {deltas.map((d, i) => (
        <div key={d.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-4">
            Delta {i + 1}
          </div>
          <div className="grid md:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-xs font-bold text-red-700 uppercase tracking-wider mb-2">Lab sagt</label>
              <textarea
                value={d.lab}
                onChange={(e) => onChange(d.id, 'lab', e.target.value)}
                rows={3}
                className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-blue-700 uppercase tracking-wider mb-2">Konzern sagt</label>
              <textarea
                value={d.konzern}
                onChange={(e) => onChange(d.id, 'konzern', e.target.value)}
                rows={3}
                className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Vertriebliche Implikation</label>
            <textarea
              value={d.implikation}
              onChange={(e) => onChange(d.id, 'implikation', e.target.value)}
              rows={2}
              placeholder="Wenn dieses Delta echt ist — was bedeutet das für den Vertrieb?"
              className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-100"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function PauseModule() {
  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-3xl p-16 text-center">
      <Coffee className="w-16 h-16 text-amber-600 mx-auto mb-6" />
      <h2 className="text-3xl font-black text-slate-900 mb-3">Pause · 5 Minuten</h2>
      <p className="text-slate-600 max-w-md mx-auto leading-relaxed">
        Kurz durchatmen. Timer läuft weiter. Wer will, schreibt sich zwei Sätze auf, was bisher überrascht hat.
      </p>
    </div>
  );
}

function ThesenModule({
  thesen,
  onChange,
}: {
  thesen: Thesis[];
  onChange: (id: string, patch: Partial<Thesis>) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <p className="text-slate-600 leading-relaxed">
          Vier Thesen aus unserer Sicht. Pro These eine Reaktion: <strong>klingt richtig</strong>,{' '}
          <strong>klingt falsch</strong> oder <strong>muss ich erst prüfen</strong>. Keine Entscheidung —
          nur ein ehrliches Gefühl plus Notiz, warum.
        </p>
      </div>

      {thesen.map((t, i) => (
        <div
          key={t.id}
          className={`bg-white border rounded-2xl p-6 shadow-sm transition-colors ${
            t.status === 'confirmed'
              ? 'border-emerald-300 bg-emerald-50/40'
              : t.status === 'rejected'
              ? 'border-red-300 bg-red-50/40'
              : t.status === 'unclear'
              ? 'border-amber-300 bg-amber-50/40'
              : 'border-slate-200'
          }`}
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black shrink-0">
              {i + 1}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-900 mb-2">{t.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{t.body}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            <ThesisButton
              icon={ThumbsUp}
              label="Klingt richtig"
              active={t.status === 'confirmed'}
              activeColor="bg-emerald-600 text-white border-emerald-600"
              onClick={() => onChange(t.id, { status: t.status === 'confirmed' ? null : 'confirmed' })}
            />
            <ThesisButton
              icon={ThumbsDown}
              label="Klingt falsch"
              active={t.status === 'rejected'}
              activeColor="bg-red-600 text-white border-red-600"
              onClick={() => onChange(t.id, { status: t.status === 'rejected' ? null : 'rejected' })}
            />
            <ThesisButton
              icon={HelpCircle}
              label="Muss ich prüfen"
              active={t.status === 'unclear'}
              activeColor="bg-amber-500 text-white border-amber-500"
              onClick={() => onChange(t.id, { status: t.status === 'unclear' ? null : 'unclear' })}
            />
          </div>

          <textarea
            value={t.note}
            onChange={(e) => onChange(t.id, { note: e.target.value })}
            rows={2}
            placeholder="Warum? Was triggert die Reaktion?"
            className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-100 bg-white"
          />
        </div>
      ))}
    </div>
  );
}

function ThesisButton({
  icon: Icon,
  label,
  active,
  activeColor,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active: boolean;
  activeColor: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 text-sm font-bold transition-all ${
        active ? activeColor : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );
}

function OpsModule({
  ops,
  onAdd,
  onRemove,
  onChange,
}: {
  ops: OpsTask[];
  onAdd: () => void;
  onRemove: (id: string) => void;
  onChange: (id: string, field: keyof Omit<OpsTask, 'id'>, value: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <p className="text-slate-600 leading-relaxed">
          Welche Aufgaben hat der frühere externe Berater übernommen, die seit seinem Weggang auf dem Boden
          liegen? Timo redet, wir listen. Pro Zeile: Aufgabe, wie oft sie anfällt, wie kritisch sie ist,
          wer sie realistisch übernehmen könnte.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="grid grid-cols-12 gap-3 px-5 py-3 bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider font-bold text-slate-500">
          <div className="col-span-4">Aufgabe</div>
          <div className="col-span-2">Frequenz</div>
          <div className="col-span-2">Kritikalität</div>
          <div className="col-span-3">Übernahme-Kandidat</div>
          <div className="col-span-1"></div>
        </div>
        {ops.map((t) => (
          <div key={t.id} className="grid grid-cols-12 gap-3 px-5 py-3 border-b border-slate-100 last:border-b-0 items-start">
            <input
              value={t.aufgabe}
              onChange={(e) => onChange(t.id, 'aufgabe', e.target.value)}
              placeholder="z.B. Proposal-Erstellung"
              className="col-span-4 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-slate-900"
            />
            <input
              value={t.frequenz}
              onChange={(e) => onChange(t.id, 'frequenz', e.target.value)}
              placeholder="wöchentlich"
              className="col-span-2 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-slate-900"
            />
            <input
              value={t.kritikalitaet}
              onChange={(e) => onChange(t.id, 'kritikalitaet', e.target.value)}
              placeholder="hoch / mittel"
              className="col-span-2 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-slate-900"
            />
            <input
              value={t.uebernahme}
              onChange={(e) => onChange(t.id, 'uebernahme', e.target.value)}
              placeholder="electrified / Timo / ?"
              className="col-span-3 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-slate-900"
            />
            <button
              onClick={() => onRemove(t.id)}
              className="col-span-1 text-slate-400 hover:text-red-600 flex justify-center py-2"
              title="Zeile entfernen"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
        <div className="px-5 py-3 bg-slate-50">
          <button
            onClick={onAdd}
            className="flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-red-600 transition-colors"
          >
            <Plus className="w-4 h-4" /> Zeile hinzufügen
          </button>
        </div>
      </div>
    </div>
  );
}

function CloseModule({
  richtung,
  onRichtung,
  fragen,
  onAddQuestion,
  onRemoveQuestion,
  onChangeQuestion,
}: {
  richtung: string;
  onRichtung: (v: string) => void;
  fragen: OpenQuestion[];
  onAddQuestion: () => void;
  onRemoveQuestion: (id: string) => void;
  onChangeQuestion: (id: string, field: keyof Omit<OpenQuestion, 'id'>, value: string) => void;
}) {
  return (
    <div className="space-y-8">
      <div className="max-w-2xl">
        <p className="text-slate-600 leading-relaxed">
          Zwei Outputs aus dieser Session. Beide landen im Protokoll.
        </p>
      </div>

      <Field
        label="Richtung"
        hint="Ein bis drei Sätze: Wohin sollte sich die Vertriebsstrategie bewegen, basierend auf dem, was wir heute gelernt haben?"
        value={richtung}
        onChange={onRichtung}
        rows={5}
      />

      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Offene Fragen für Teil 2
        </label>
        <p className="text-xs text-slate-500 mb-4 max-w-xl">
          Nur Fragen, die jemand bis zur nächsten Session konkret beantworten kann. Kein Grübeln.
        </p>
        <div className="space-y-2">
          {fragen.map((q) => (
            <div key={q.id} className="flex gap-2 items-start">
              <input
                value={q.frage}
                onChange={(e) => onChangeQuestion(q.id, 'frage', e.target.value)}
                placeholder="Frage"
                className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-slate-900"
              />
              <input
                value={q.owner}
                onChange={(e) => onChangeQuestion(q.id, 'owner', e.target.value)}
                placeholder="Owner"
                className="w-40 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-slate-900"
              />
              <button
                onClick={() => onRemoveQuestion(q.id)}
                className="text-slate-400 hover:text-red-600 px-2 py-2"
                title="entfernen"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={onAddQuestion}
          className="mt-3 flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-red-600 transition-colors"
        >
          <Plus className="w-4 h-4" /> Frage hinzufügen
        </button>
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-sm font-bold text-slate-900 mb-1">{label}</label>
      {hint && <p className="text-xs text-slate-500 mb-2">{hint}</p>}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="w-full border border-slate-200 rounded-xl p-4 text-sm leading-relaxed focus:outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-100 bg-white transition-colors"
      />
    </div>
  );
}

// ============================================================================
// HELPERS
// ============================================================================

function fmt(seconds: number): string {
  const abs = Math.abs(seconds);
  const m = Math.floor(abs / 60);
  const s = abs % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function buildMarkdown(s: LagebildState): string {
  const date = new Date().toLocaleDateString('de-DE');
  const lines: string[] = [];
  lines.push(`# TestingLab · Teil 1 · Lagebild`);
  lines.push(`_${date}_`);
  lines.push('');
  if (s.opening.ziel) {
    lines.push(`## Ziel der Session`);
    lines.push(s.opening.ziel);
    lines.push('');
  }

  lines.push(`## 1 · Perspektive Lab`);
  lines.push(`**BU-Portfolio intern:** ${s.lab.portfolio || '—'}`);
  lines.push('');
  lines.push(`**Letzte 3 Deals:** ${s.lab.deals || '—'}`);
  lines.push('');
  lines.push(`**Slot-Auslastung Q2/Q3:** ${s.lab.slots || '—'}`);
  lines.push('');
  lines.push(`**Momentum-Gefühl:** ${s.lab.frei || '—'}`);
  lines.push('');

  lines.push(`## 2 · Perspektive Konzern`);
  lines.push(`**Budget-Landschaft 2026:** ${s.konzern.portfolio || '—'}`);
  lines.push('');
  lines.push(`**Reale Entscheider:** ${s.konzern.deals || '—'}`);
  lines.push('');
  lines.push(`**Holding-Trends:** ${s.konzern.slots || '—'}`);
  lines.push('');
  lines.push(`**Blinde Flecken des Labs:** ${s.konzern.frei || '—'}`);
  lines.push('');

  lines.push(`## 3 · Deltas`);
  s.deltas.forEach((d, i) => {
    if (!d.lab && !d.konzern && !d.implikation) return;
    lines.push(`### Delta ${i + 1}`);
    lines.push(`- **Lab sagt:** ${d.lab || '—'}`);
    lines.push(`- **Konzern sagt:** ${d.konzern || '—'}`);
    lines.push(`- **Vertriebliche Implikation:** ${d.implikation || '—'}`);
    lines.push('');
  });

  lines.push(`## 4 · Thesen`);
  s.thesen.forEach((t, i) => {
    const statusLabel =
      t.status === 'confirmed' ? 'KLINGT RICHTIG' :
      t.status === 'rejected'  ? 'KLINGT FALSCH' :
      t.status === 'unclear'   ? 'MUSS PRÜFEN' :
      'keine Reaktion';
    lines.push(`### These ${i + 1} · ${t.title}`);
    lines.push(`_${t.body}_`);
    lines.push('');
    lines.push(`**Reaktion:** ${statusLabel}`);
    if (t.note) {
      lines.push(`**Notiz:** ${t.note}`);
    }
    lines.push('');
  });

  lines.push(`## 5 · Operative Übernahme`);
  const opsFilled = s.ops.filter((t) => t.aufgabe || t.frequenz || t.kritikalitaet || t.uebernahme);
  if (opsFilled.length === 0) {
    lines.push('_keine Einträge_');
  } else {
    lines.push('| Aufgabe | Frequenz | Kritikalität | Übernahme |');
    lines.push('|---|---|---|---|');
    opsFilled.forEach((t) => {
      lines.push(`| ${t.aufgabe || '—'} | ${t.frequenz || '—'} | ${t.kritikalitaet || '—'} | ${t.uebernahme || '—'} |`);
    });
  }
  lines.push('');

  lines.push(`## 6 · Richtung & offene Fragen`);
  lines.push(`### Richtung`);
  lines.push(s.close.richtung || '—');
  lines.push('');
  lines.push(`### Offene Fragen für Teil 2`);
  const fragenFilled = s.close.fragen.filter((q) => q.frage || q.owner);
  if (fragenFilled.length === 0) {
    lines.push('_keine Einträge_');
  } else {
    fragenFilled.forEach((q) => {
      lines.push(`- ${q.frage || '—'} _(Owner: ${q.owner || '—'})_`);
    });
  }
  lines.push('');

  return lines.join('\n');
}
