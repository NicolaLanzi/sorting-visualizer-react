import { useState } from 'react';
import { Copy, Check, Clock, HardDrive, ShieldCheck, ThumbsUp, ThumbsDown } from 'lucide-react';

const LANG_LABELS = {
  python: 'Python',
  javascript: 'JavaScript',
  java: 'Java',
  cpp: 'C++',
  pseudocode: 'Pseudocodice',
};

export default function AlgoDetails({ algorithm }) {
  const [activeLang, setActiveLang] = useState('javascript');
  const [copied, setCopied] = useState(false);

  if (!algorithm) return null;

  const code = algorithm.code?.[activeLang] || '';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <section className="mt-6 grid gap-6 lg:grid-cols-2">
      {/* Left: description + complexity */}
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Cos'è</p>
          <h3 className="mt-2 text-2xl font-bold text-white">{algorithm.name}</h3>
          <p className="mt-3 leading-relaxed text-slate-300">{algorithm.description}</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <Clock size={18} className="text-cyan-400" />
            <h4 className="text-lg font-semibold text-white">Complessità</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-sm">
              <thead>
                <tr className="border-b border-slate-700 text-left text-slate-400">
                  <th className="py-2 pr-3 font-medium">Caso migliore</th>
                  <th className="py-2 pr-3 font-medium">Caso medio</th>
                  <th className="py-2 pr-3 font-medium">Caso peggiore</th>
                  <th className="py-2 pr-3 font-medium">Spazio</th>
                  <th className="py-2 font-medium">Stabile</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-slate-100">
                  <td className="py-3 pr-3"><Badge tone="good">{algorithm.complexity.best}</Badge></td>
                  <td className="py-3 pr-3"><Badge tone="mid">{algorithm.complexity.average}</Badge></td>
                  <td className="py-3 pr-3"><Badge tone="warn">{algorithm.complexity.worst}</Badge></td>
                  <td className="py-3 pr-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-violet-300">
                      <HardDrive size={14} /> {algorithm.complexity.space}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className="inline-flex items-center gap-1.5 text-slate-200">
                      <ShieldCheck size={14} className={algorithm.complexity.stable === 'Sì' ? 'text-emerald-400' : 'text-slate-500'} />
                      {algorithm.complexity.stable}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            <span className="font-mono">n</span> = numero di elementi, <span className="font-mono">k</span> = numero di cifre/range (per Radix).
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
          <h4 className="mb-4 text-lg font-semibold text-white">Quando usarlo</h4>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-400">
                <ThumbsUp size={16} /> Consigliato
              </p>
              <ul className="space-y-2 text-sm text-slate-300">
                {algorithm.whenToUse.map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-rose-400">
                <ThumbsDown size={16} /> Evita quando
              </p>
              <ul className="space-y-2 text-sm text-slate-300">
                {algorithm.whenToAvoid.map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-rose-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Right: code */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Codice sorgente</p>
            <h4 className="mt-1 text-lg font-semibold text-white">Implementazione</h4>
          </div>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-200 transition hover:bg-slate-700"
          >
            {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
            {copied ? 'Copiato!' : 'Copia codice'}
          </button>
        </div>

        <div className="mb-3 flex flex-wrap gap-2">
          {Object.keys(LANG_LABELS).map((lang) => {
            const active = activeLang === lang;
            return (
              <button
                key={lang}
                onClick={() => setActiveLang(lang)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  active
                    ? 'bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-500/40'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {LANG_LABELS[lang]}
              </button>
            );
          })}
        </div>

        <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/80 px-4 py-2">
            <span className="text-xs font-medium text-slate-400">{LANG_LABELS[activeLang]}</span>
            <span className="text-xs text-slate-500">{algorithm.name}</span>
          </div>
          <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed text-slate-200">
            <code>{code}</code>
          </pre>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Nota: le implementazioni sono versioni didattiche leggibili; in produzione si usano spesso varianti ottimizzate.
        </p>
      </div>
    </section>
  );
}

function Badge({ children, tone }) {
  const tones = {
    good: 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/30',
    mid: 'bg-amber-500/10 text-amber-300 ring-amber-500/30',
    warn: 'bg-rose-500/10 text-rose-300 ring-rose-500/30',
  };
  return (
    <span className={`inline-block rounded-md px-2 py-1 font-mono text-xs ring-1 ${tones[tone] || tones.mid}`}>
      {children}
    </span>
  );
}
