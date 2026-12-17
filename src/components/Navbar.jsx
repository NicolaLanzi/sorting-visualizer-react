import { BarChart3, Github } from 'lucide-react';

export default function Navbar({ algorithms, selectedId, onSelect }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400 ring-1 ring-cyan-500/30">
              <BarChart3 size={22} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Impara giocando</p>
              <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Sorting Visualizer
              </h1>
            </div>
          </div>
          <a
            href="https://it.wikipedia.org/wiki/Algoritmo_di_ordinamento"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-300 transition hover:border-slate-500 hover:text-white sm:inline-flex"
          >
            <Github size={16} />
            <span>Guida teoria</span>
          </a>
        </div>

        <nav className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
          {algorithms.map((algo) => {
            const active = algo.id === selectedId;
            return (
              <button
                key={algo.id}
                onClick={() => onSelect(algo.id)}
                className={[
                  'whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200',
                  active
                    ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white',
                ].join(' ')}
                aria-pressed={active}
              >
                {algo.name}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
