import React from 'react';
import { Box, FileText, Users, Clock, ArrowRight } from 'lucide-react';
import type { Game } from '../types/game';

interface GameCardProps {
  game: Game;
  isSelected: boolean;
  onSelect: (game: Game) => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, isSelected, onSelect }) => {
  const count3d = game.pieces.filter((p) => p.type === '3d').length;
  const countPdf = game.pieces.filter((p) => p.type === 'pdf').length;

  return (
    <button
      type="button"
      onClick={() => onSelect(game)}
      aria-label={`Ouvrir ${game.name} (${count3d} modèles 3D, ${countPdf} documents PDF)`}
      className={`group relative w-full text-left flex flex-col justify-between bg-[#111827] border rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-xl hover:shadow-black/40 hover:-translate-y-1 ${
        isSelected
          ? 'border-amber-400 ring-2 ring-amber-400/30 bg-[#172033]'
          : 'border-white/[0.08] hover:border-amber-500/40'
      }`}
    >
      {/* TOP IMAGE BANNER */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-900">
        <img
          src={game.coverImage}
          alt={game.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/45 to-black/20" />

        {/* CATEGORY BADGE */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-[#090e1a]/85 backdrop-blur-md text-amber-300 border border-amber-500/30">
            {game.category}
          </span>
        </div>

        {/* YEAR BADGE */}
        <div className="absolute top-3 right-3">
          <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-[#090e1a]/80 backdrop-blur-md text-slate-200 border border-white/[0.08]">
            {game.year}
          </span>
        </div>

        {/* TITLE OVERLAY */}
        <div className="absolute bottom-3 left-3.5 right-3.5">
          <h3 className="font-display text-lg font-extrabold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
            {game.name}
          </h3>
          <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">{game.publisher}</p>
        </div>
      </div>

      {/* CARD BODY */}
      <div className="p-4 flex-1 w-full flex flex-col justify-between space-y-3.5">
        {/* GAME METAS */}
        <div className="flex items-center gap-2.5 text-xs text-slate-300">
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
            <span>{game.players}</span>
          </div>
          <span className="text-slate-600" aria-hidden="true">•</span>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
            <span>{game.playtime}</span>
          </div>
        </div>

        {/* PIECES AVAILABILITY BADGES */}
        <div className="flex flex-wrap items-center gap-2 pt-2.5 border-t border-white/[0.07]">
          {count3d > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/12 text-amber-300 text-xs font-semibold border border-amber-500/25">
              <Box className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{count3d} 3D (STL)</span>
            </span>
          )}

          {countPdf > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-500/12 text-rose-300 text-xs font-semibold border border-rose-500/25">
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{countPdf} PDF</span>
            </span>
          )}
        </div>

        {/* ACTION LINK */}
        <div className="pt-0.5 flex items-center justify-between text-xs font-bold text-amber-400 group-hover:text-amber-300">
          <span>Voir les pièces manquantes</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </div>
      </div>
    </button>
  );
};
