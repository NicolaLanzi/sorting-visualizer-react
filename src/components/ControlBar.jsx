import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Shuffle,
  Volume2,
  VolumeX,
  Gauge,
} from 'lucide-react';

const DISTRIBUTIONS = [
  { value: 'random', label: 'Casuale' },
  { value: 'nearly-sorted', label: 'Quasi ordinato' },
  { value: 'reversed', label: 'Ordine inverso' },
  { value: 'few-unique', label: 'Pochi valori unici' },
];

export default function ControlBar({
  isPlaying,
  onPlayPause,
  onStepBack,
  onStepForward,
  onReset,
  onShuffle,
  size,
  onSizeChange,
  speed,
  onSpeedChange,
  distribution,
  onDistributionChange,
  soundEnabled,
  onToggleSound,
  comparisons,
  swaps,
  currentStep,
  totalSteps,
  canStepBack,
  canStepForward,
}) {
  const progress = totalSteps > 0 ? ((currentStep + 1) / totalSteps) * 100 : 0;

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-xl shadow-black/20 sm:p-5">
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onPlayPause}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 active:scale-[0.98]"
            aria-label={isPlaying ? 'Pausa' : 'Avvia'}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            {isPlaying ? 'Pausa' : 'Play'}
          </button>

          <div className="flex items-center rounded-xl border border-slate-700 bg-slate-800/80 p-1">
            <IconButton onClick={onStepBack} disabled={!canStepBack} label="Passo indietro">
              <SkipBack size={18} />
            </IconButton>
            <IconButton onClick={onStepForward} disabled={!canStepForward} label="Passo avanti">
              <SkipForward size={18} />
            </IconButton>
          </div>

          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
          >
            <RotateCcw size={16} />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            onClick={onShuffle}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
          >
            <Shuffle size={16} />
            <span className="hidden sm:inline">Nuovo array</span>
          </button>

          <button
            onClick={onToggleSound}
            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
              soundEnabled
                ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20'
                : 'border-slate-700 bg-slate-800/80 text-slate-400 hover:bg-slate-700'
            }`}
            aria-pressed={soundEnabled}
            title="Attiva o disattiva l'audio"
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span className="hidden sm:inline">{soundEnabled ? 'Audio ON' : 'Audio OFF'}</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center sm:gap-3">
          <Stat label="Confronti" value={comparisons} accent="text-amber-300" />
          <Stat label="Scambi / Scritture" value={swaps} accent="text-rose-300" />
          <Stat label="Step" value={`${Math.min(currentStep + 1, totalSteps)} / ${totalSteps}`} accent="text-cyan-300" />
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <label className="block">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-300">Dimensione array</span>
            <span className="rounded bg-slate-800 px-2 py-0.5 text-xs text-cyan-300">{size}</span>
          </div>
          <input
            type="range"
            min={8}
            max={60}
            value={size}
            onChange={(e) => onSizeChange(Number(e.target.value))}
            className="w-full accent-cyan-500"
          />
          <div className="mt-1 flex justify-between text-[11px] text-slate-500">
            <span>8</span><span>60</span>
          </div>
        </label>

        <label className="block">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-300 flex items-center gap-1.5"><Gauge size={14} /> Velocità</span>
            <span className="rounded bg-slate-800 px-2 py-0.5 text-xs text-cyan-300">{speed.toFixed(1)}x</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={10}
            step={0.5}
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="w-full accent-cyan-500"
          />
          <div className="mt-1 flex justify-between text-[11px] text-slate-500">
            <span>0.5x</span><span>10x</span>
          </div>
        </label>

        <label className="block">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-300">Distribuzione iniziale</span>
          </div>
          <select
            value={distribution}
            onChange={(e) => onDistributionChange(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2.5 text-sm text-slate-200 outline-none ring-cyan-500/40 transition focus:border-cyan-500 focus:ring-2"
          >
            {DISTRIBUTIONS.map((d) => (
              <option key={d.value} value={d.value}>{d.label}</option>
            ))}
          </select>
          <p className="mt-1 text-[11px] text-slate-500">Cambia e premi "Nuovo array" per applicare.</p>
        </label>
      </div>
    </section>
  );
}

function IconButton({ onClick, disabled, label, children }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="rounded-lg p-2 text-slate-200 transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function Stat({ label, value, accent }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-2">
      <p className="text-[11px] uppercase tracking-wider text-slate-500">{label}</p>
      <p className={`mt-0.5 text-lg font-semibold tabular-nums ${accent}`}>{value}</p>
    </div>
  );
}
