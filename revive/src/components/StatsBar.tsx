import React from 'react';
import { Leaf, Box, Printer, Search } from 'lucide-react';

export const StatsBar: React.FC = () => {
  return (
    <section
      aria-label="Impact écologique et fonctionnement en 3 étapes"
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950/50 via-[#111827] to-amber-950/30 border border-white/[0.08] p-6 sm:p-8 shadow-xl"
    >
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
        <div className="space-y-2.5 text-center lg:text-left max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
            <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mouvement Éco-Responsable &amp; Zéro Déchet</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            72% des jeux abandonnés le sont pour une seule pièce perdue.
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Grâce à l&apos;impression 3D et aux archives vectorielles, redonnez vie à vos classiques.
            Fini les boîtes qui dorment au grenier ou finissent en déchetterie.
          </p>
        </div>

        {/* 3 STEP FLOW */}
        <ol className="grid grid-cols-3 gap-2.5 sm:gap-4 w-full lg:w-auto shrink-0 text-center">
          <li className="p-3.5 sm:p-4 bg-[#0b1120]/85 rounded-2xl border border-white/[0.08] flex flex-col items-center">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/25 flex items-center justify-center mb-2">
              <Search className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="text-xs font-bold text-white">1. Recherchez</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Votre jeu</div>
          </li>

          <li className="p-3.5 sm:p-4 bg-[#0b1120]/85 rounded-2xl border border-white/[0.08] flex flex-col items-center">
            <div className="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/25 flex items-center justify-center mb-2">
              <Box className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="text-xs font-bold text-white">2. Inspectez</div>
            <div className="text-[11px] text-slate-400 mt-0.5">En 3D ou PDF</div>
          </li>

          <li className="p-3.5 sm:p-4 bg-[#0b1120]/85 rounded-2xl border border-white/[0.08] flex flex-col items-center">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 flex items-center justify-center mb-2">
              <Printer className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="text-xs font-bold text-white">3. Imprimez</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Et rejouez !</div>
          </li>
        </ol>
      </div>
    </section>
  );
};
