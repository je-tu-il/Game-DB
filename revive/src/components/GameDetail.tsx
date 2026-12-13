import React, { useState } from 'react';
import {
  ArrowLeft,
  Box,
  FileText,
  Users,
  Clock,
  Calendar,
  Sparkles,
  ShieldCheck,
  PlusCircle,
  HelpCircle,
} from 'lucide-react';
import type { Game, MissingPiece } from '../types/game';
import { PieceCard } from './PieceCard';

interface GameDetailProps {
  game: Game;
  onBack: () => void;
  onOpenViewer: (piece: MissingPiece) => void;
  onRequestPiece: () => void;
}

export const GameDetail: React.FC<GameDetailProps> = ({
  game,
  onBack,
  onOpenViewer,
  onRequestPiece,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | '3d' | 'pdf'>('all');

  const count3d = game.pieces.filter((p) => p.type === '3d').length;
  const countPdf = game.pieces.filter((p) => p.type === 'pdf').length;

  const filteredPieces = game.pieces.filter((piece) => {
    if (activeTab === '3d') return piece.type === '3d';
    if (activeTab === 'pdf') return piece.type === 'pdf';
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* BACK NAVIGATION */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-[#111827] border border-white/[0.1] hover:border-amber-500/40 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-all group"
      >
        <ArrowLeft className="w-4 h-4 text-amber-400 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
        <span>Retourner à la recherche des jeux</span>
      </button>

      {/* GAME HERO BANNER */}
      <section
        aria-label={`Détails de ${game.name}`}
        className="relative rounded-3xl overflow-hidden bg-[#111827] border border-white/[0.09] shadow-2xl"
      >
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src={game.coverImage}
            alt={game.name}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-[#090e1a]/75 to-black/25" />

          {/* BADGES & STATS ON BANNER */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap gap-2">
            <span className="px-3 py-1 text-xs font-bold rounded-xl bg-[#090e1a]/85 backdrop-blur-md text-amber-300 border border-amber-500/35">
              {game.category}
            </span>
            <span className="px-3 py-1 text-xs font-semibold rounded-xl bg-[#090e1a]/85 backdrop-blur-md text-slate-200 border border-white/[0.12] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span>{game.year}</span>
            </span>
            <span className="px-3 py-1 text-xs font-semibold rounded-xl bg-emerald-950/85 backdrop-blur-md text-emerald-300 border border-emerald-500/35 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{game.totalSavedGames.toLocaleString('fr-FR')} boîtes sauvées</span>
            </span>
          </div>

          {/* TITLE & META IN BANNER */}
          <div className="absolute bottom-5 left-4 right-4 sm:bottom-7 sm:left-6 sm:right-6">
            <h1 className="font-display text-2xl sm:text-4xl font-black text-white tracking-tight">
              {game.name}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 mt-1 max-w-3xl">
              {game.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>{game.players}</span>
              </div>
              <span className="text-slate-600" aria-hidden="true">•</span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <span>{game.playtime}</span>
              </div>
              <span className="text-slate-600" aria-hidden="true">•</span>
              <div className="text-slate-300">
                Âge conseillé : <strong className="text-white">{game.minAge}</strong>
              </div>
              <span className="text-slate-600" aria-hidden="true">•</span>
              <div className="text-slate-300">
                Éditeur : <strong className="text-white">{game.publisher}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* DESCRIPTION BAR */}
        <div className="p-5 sm:p-6 bg-[#111827] border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-4xl">
            {game.description}
          </p>

          <button
            type="button"
            onClick={onRequestPiece}
            className="shrink-0 inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold border border-white/[0.12] transition-all"
          >
            <PlusCircle className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <span>Pièce introuvable ?</span>
          </button>
        </div>
      </section>

      {/* FILTER TABS */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5 pt-2">
        <div role="tablist" aria-label="Filtrer les pièces par format" className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'all'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/50 ring-1 ring-emerald-400/40'
                : 'bg-[#111827] text-slate-300 hover:text-white hover:bg-slate-800 border border-white/[0.08]'
            }`}
          >
            <span>Toutes les pièces</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs ${
                activeTab === 'all' ? 'bg-black/25 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              {game.pieces.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === '3d'}
            onClick={() => setActiveTab('3d')}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === '3d'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-[#111827] text-slate-300 hover:text-white hover:bg-slate-800 border border-white/[0.08]'
            }`}
          >
            <Box className="w-4 h-4" aria-hidden="true" />
            <span>Modèles 3D (STL)</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs ${
                activeTab === '3d' ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-300'
              }`}
            >
              {count3d}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'pdf'}
            onClick={() => setActiveTab('pdf')}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'pdf'
                ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                : 'bg-[#111827] text-slate-300 hover:text-white hover:bg-slate-800 border border-white/[0.08]'
            }`}
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Documents PDF</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs ${
                activeTab === 'pdf' ? 'bg-black/25 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              {countPdf}
            </span>
          </button>
        </div>

        <div className="hidden md:flex items-center gap-2 text-xs text-slate-400">
          <Sparkles className="w-4 h-4 text-amber-400" aria-hidden="true" />
          <span>Fichiers vérifiés par la communauté</span>
        </div>
      </div>

      {/* PIECES GRID */}
      {filteredPieces.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-[#111827]/80 border border-white/[0.08]">
          <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" aria-hidden="true" />
          <h3 className="font-display text-base font-bold text-slate-100">
            Aucune pièce trouvée dans cette catégorie
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-sm mx-auto">
            Consultez toutes les pièces ou proposez un nouveau modèle à la communauté.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPieces.map((piece) => (
            <PieceCard
              key={piece.id}
              game={game}
              piece={piece}
              onOpenViewer={onOpenViewer}
            />
          ))}
        </div>
      )}
    </div>
  );
};
