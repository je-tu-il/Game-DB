import React from 'react';
import { Search, X, Sparkles, Flame } from 'lucide-react';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
  onSelectGameName: (name: string) => void;
}

const QUICK_GAMES = [
  { label: 'Catan', query: 'Catan' },
  { label: 'Monopoly', query: 'Monopoly' },
  { label: 'Carcassonne', query: 'Carcassonne' },
  { label: 'Puissance 4', query: 'Puissance 4' },
  { label: 'Aventuriers du Rail', query: 'Aventuriers' },
  { label: 'Cluedo', query: 'Cluedo' },
  { label: 'Scrabble', query: 'Scrabble' },
  { label: 'Échecs', query: 'Échecs' },
];

export const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
  onSelectGameName,
}) => {
  return (
    <section aria-label="Recherche et filtres du catalogue" className="w-full max-w-4xl mx-auto space-y-4">
      {/* SEARCH INPUT BAR */}
      <div className="relative group">
        <div
          className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 via-amber-500/20 to-emerald-500/20 rounded-2xl blur-lg opacity-50 group-hover:opacity-80 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative flex items-center bg-[#111827]/95 border border-white/[0.12] rounded-2xl shadow-xl overflow-hidden focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-400/25 transition-all">
          <div className="pl-4 sm:pl-5 text-amber-400 shrink-0" aria-hidden="true">
            <Search className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>

          <label htmlFor="game-search-input" className="sr-only">
            Rechercher un jeu de société ou une pièce manquante
          </label>
          <input
            id="game-search-input"
            type="search"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tapez le nom d'un jeu (ex: Catan, Monopoly, Carcassonne, Puissance 4...)"
            className="w-full py-4 px-3.5 sm:px-4 bg-transparent text-slate-100 placeholder-slate-400 text-sm sm:text-base focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="mr-2 sm:mr-3 p-2 min-w-[38px] min-h-[38px] flex items-center justify-center text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
              aria-label="Effacer la recherche"
              title="Effacer la recherche"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            </button>
          )}

          <div className="hidden sm:flex items-center gap-1.5 mr-3.5 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-white/[0.08] text-xs text-slate-300 shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
            <span>Instantané</span>
          </div>
        </div>
      </div>

      {/* QUICK SUGGESTION PILLS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs text-slate-400 no-scrollbar">
        <div className="flex items-center gap-1.5 text-amber-400 font-semibold shrink-0">
          <Flame className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Populaires :</span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {QUICK_GAMES.map((item) => {
            const isActive = searchTerm.toLowerCase() === item.query.toLowerCase();
            return (
              <button
                key={item.query}
                type="button"
                onClick={() => onSelectGameName(item.query)}
                aria-pressed={isActive}
                className={`px-3 py-1.5 min-h-[32px] rounded-full border text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-amber-500/20 text-amber-200 border-amber-400/60'
                    : 'bg-slate-900/80 hover:bg-amber-500/15 text-slate-300 hover:text-amber-200 border-white/[0.08] hover:border-amber-500/40'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* CATEGORY FILTER CHIPS */}
      <div
        role="group"
        aria-label="Filtrer par catégorie de jeu"
        className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5 no-scrollbar"
      >
        <button
          type="button"
          onClick={() => onCategoryChange('Tous')}
          aria-pressed={selectedCategory === 'Tous'}
          className={`px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
            selectedCategory === 'Tous'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40 ring-1 ring-emerald-400/40'
              : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-white/[0.08]'
          }`}
        >
          Tous les genres
        </button>

        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              aria-pressed={isSelected}
              className={`px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                isSelected
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40 ring-1 ring-emerald-400/40'
                  : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-white/[0.08]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </section>
  );
};
