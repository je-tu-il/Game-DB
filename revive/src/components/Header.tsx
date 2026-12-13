import React from 'react';
import { Dices, PlusCircle, Leaf, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onRequestClick: () => void;
  onLogoClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onRequestClick, onLogoClick }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#090e1a]/85 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* LOGO BUTTON */}
        <button
          type="button"
          onClick={onLogoClick}
          aria-label="GameRevive — Retourner à l'accueil du catalogue"
          className="flex items-center gap-3 text-left group select-none rounded-xl py-1 pr-2 transition-opacity hover:opacity-95"
        >
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 text-white shadow-lg shadow-emerald-950/60 ring-1 ring-white/15 group-hover:scale-105 transition-transform duration-200">
            <Dices className="w-6 h-6 stroke-[2.1]" aria-hidden="true" />
            <span className="absolute -bottom-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-amber-500 text-slate-950 ring-2 ring-[#090e1a]">
              <Leaf className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-extrabold tracking-tight text-white group-hover:text-amber-300 transition-colors">
                Game<span className="text-amber-400">Revive</span>
              </span>
              <span className="text-[11px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 hidden sm:inline-flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                Anti-Gaspillage
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Pièces 3D manquantes &amp; règles PDF pour jeux de société
            </p>
          </div>
        </button>

        {/* STATS & COMMUNITY REQUEST */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:flex items-center gap-3.5 px-4 py-2 rounded-full bg-slate-900/80 border border-white/[0.08] text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              <span>
                <strong className="text-white font-semibold">68 400+</strong> boîtes sauvées
              </span>
            </div>
            <span className="text-slate-700" aria-hidden="true">|</span>
            <div className="text-slate-300">
              <strong className="text-amber-400 font-semibold">100%</strong> gratuit &amp; libre
            </div>
          </div>

          <button
            type="button"
            onClick={onRequestClick}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/15 transition-all duration-200 active:scale-[0.98]"
          >
            <PlusCircle className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
            <span className="hidden sm:inline">Demander une pièce</span>
            <span className="sm:hidden">Demander</span>
          </button>
        </div>
      </div>
    </header>
  );
};
