const BAR_COLORS = {
  default: 'bg-gradient-to-t from-cyan-500 to-sky-400',
  comparing: 'bg-gradient-to-t from-amber-400 to-yellow-300',
  swapping: 'bg-gradient-to-t from-rose-500 to-red-400',
  pivot: 'bg-gradient-to-t from-violet-500 to-fuchsia-400',
  sorted: 'bg-gradient-to-t from-emerald-500 to-green-400',
};

function getBarColor(index, step) {
  if (!step) return BAR_COLORS.default;
  const inSwap = step.swapping?.includes(index);
  const inCompare = step.comparing?.includes(index);
  const isPivot = step.pivot === index;
  const isSorted = step.sorted?.includes(index);

  // Priority: swapping > pivot > comparing > sorted > default
  if (inSwap) return BAR_COLORS.swapping;
  if (isPivot) return BAR_COLORS.pivot;
  if (inCompare) return BAR_COLORS.comparing;
  if (isSorted) return BAR_COLORS.sorted;
  return BAR_COLORS.default;
}

function getBarGlow(index, step) {
  if (!step) return '';
  if (step.swapping?.includes(index)) return 'shadow-[0_0_18px_rgba(251,113,133,0.55)]';
  if (step.pivot === index) return 'shadow-[0_0_18px_rgba(167,139,250,0.55)]';
  if (step.comparing?.includes(index)) return 'shadow-[0_0_14px_rgba(251,191,36,0.45)]';
  if (step.sorted?.includes(index)) return 'shadow-[0_0_10px_rgba(52,211,153,0.25)]';
  return '';
}

export default function VisualizerCanvas({ step, maxValue, algorithmName }) {
  const array = step?.array || [];
  const n = array.length;
  const showValues = n <= 30;
  const max = Math.max(1, maxValue || Math.max(...array, 1));

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-xl shadow-black/20 sm:p-6">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Visualizzazione</p>
          <h2 className="mt-1 text-2xl font-bold text-white">{algorithmName}</h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <Legend color="bg-amber-400" label="Confronto" />
          <Legend color="bg-rose-500" label="Scambio / Scrittura" />
          <Legend color="bg-violet-500" label="Pivot / Chiave" />
          <Legend color="bg-emerald-500" label="Ordinato" />
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div
          className="relative flex h-[320px] items-end gap-[2px] px-3 pb-3 pt-8 sm:h-[380px] sm:gap-1 sm:px-5"
          aria-label="Barre dell'array"
        >
          {array.map((value, index) => {
            const heightPct = Math.max(4, (value / max) * 100);
            const color = getBarColor(index, step);
            const glow = getBarGlow(index, step);
            return (
              <div key={index} className="group relative flex h-full flex-1 items-end justify-center">
                <div
                  className={`bar relative flex w-full min-w-[2px] max-w-[48px] items-start justify-center rounded-t-md ${color} ${glow}`}
                  style={{ height: `${heightPct}%` }}
                  title={`Indice ${index} — Valore ${value}`}
                >
                  {showValues && (
                    <span className="mt-1 select-none text-[10px] font-semibold text-slate-950/80">
                      {value}
                    </span>
                  )}
                </div>
                {n <= 20 && (
                  <span className="absolute -bottom-0.5 text-[9px] text-slate-500">{index}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-cyan-500/20 bg-cyan-950/20 px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">Cosa sta succedendo</p>
        <p className="mt-1 min-h-[2.5rem] text-sm leading-relaxed text-slate-200 sm:text-base">
          {step?.description || 'Premi Play per avviare la visualizzazione.'}
        </p>
      </div>
    </section>
  );
}

function Legend({ color, label }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-800/80 px-2.5 py-1 text-slate-300">
      <span className={`inline-block h-2.5 w-2.5 rounded-full ${color}`} />
      {label}
    </span>
  );
}
