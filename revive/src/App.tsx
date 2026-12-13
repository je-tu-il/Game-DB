import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { GameCard } from './components/GameCard';
import { GameDetail } from './components/GameDetail';
import { ThreeViewerModal } from './components/ThreeViewerModal';
import { PdfPreviewModal } from './components/PdfPreviewModal';
import { PieceRequestModal } from './components/PieceRequestModal';
import { StatsBar } from './components/StatsBar';
import { GAMES_DATABASE } from './data/gamesData';
import type { Game, MissingPiece } from './types/game';
import { Dices, AlertCircle, Box, FileText, ShieldCheck, RotateCcw } from 'lucide-react';

export function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [active3dPiece, setActive3dPiece] = useState<MissingPiece | null>(null);
  const [activePdfPiece, setActivePdfPiece] = useState<MissingPiece | null>(null);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    GAMES_DATABASE.forEach((g) => set.add(g.category));
    return Array.from(set);
  }, []);

  // Total pieces summary for Hero metadata
  const catalogTotals = useMemo(() => {
    let models3d = 0;
    let docsPdf = 0;
    GAMES_DATABASE.forEach((g) => {
      g.pieces.forEach((p) => {
        if (p.type === '3d') models3d += 1;
        else docsPdf += 1;
      });
    });
    return { games: GAMES_DATABASE.length, models3d, docsPdf };
  }, []);

  // Filtered games based on search and category
  const filteredGames = useMemo(() => {
    return GAMES_DATABASE.filter((game) => {
      if (selectedCategory !== 'Tous' && game.category !== selectedCategory) {
        return false;
      }

      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase().trim();
        const matchesGame =
          game.name.toLowerCase().includes(query) ||
          game.subtitle.toLowerCase().includes(query) ||
          game.publisher.toLowerCase().includes(query) ||
          game.category.toLowerCase().includes(query);

        const matchesPiece = game.pieces.some(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            p.subtitle.toLowerCase().includes(query) ||
            p.tags.some((t) => t.toLowerCase().includes(query))
        );

        return matchesGame || matchesPiece;
      }

      return true;
    });
  }, [searchTerm, selectedCategory]);

  const handleSelectGame = (game: Game) => {
    setSelectedGame(game);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleOpenViewer = (piece: MissingPiece) => {
    if (piece.type === '3d') {
      setActive3dPiece(piece);
    } else {
      setActivePdfPiece(piece);
    }
  };

  const handleSelectQuickName = (name: string) => {
    setSearchTerm(name);
    setSelectedGame(null);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('Tous');
  };

  const hasActiveFilters = Boolean(searchTerm.trim()) || selectedCategory !== 'Tous';

  return (
    <div className="revive-app gr-workshop-bg min-h-screen text-slate-100 flex flex-col font-sans">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-amber-500 focus:text-slate-950 focus:font-bold focus:text-sm"
      >
        Aller au contenu principal
      </a>

      {/* HEADER */}
      <Header
        onRequestClick={() => setIsRequestModalOpen(true)}
        onLogoClick={() => {
          setSelectedGame(null);
          handleResetFilters();
        }}
      />

      {/* MAIN CONTAINER */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {selectedGame ? (
          /* GAME DETAIL VIEW */
          <GameDetail
            game={selectedGame}
            onBack={() => setSelectedGame(null)}
            onOpenViewer={handleOpenViewer}
            onRequestPiece={() => setIsRequestModalOpen(true)}
          />
        ) : (
          /* SEARCH & CATALOG VIEW */
          <div className="space-y-9 sm:space-y-11">
            {/* HERO SECTION */}
            <section
              aria-label="Présentation de GameRevive"
              className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#111827]/90 shadow-2xl"
            >
              <div className="gr-grid-pattern absolute inset-0 opacity-60 pointer-events-none" aria-hidden="true" />
              <div
                className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="space-y-4 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                    <Dices className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Atelier de restauration • STL 3D &amp; PDF 1:1</span>
                  </div>

                  <h1 className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.08]">
                    Une pièce perdue ?{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-400">
                      Téléchargez-la en 3D ou en PDF.
                    </span>
                  </h1>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Recherchez votre jeu préféré, inspectez les pions 3D (.STL) sur le plateau virtuel
                    ou générez les règles et feuilles de score (.PDF) prêtes à imprimer à l&apos;échelle 100%.
                  </p>
                </div>

                {/* QUICK CATALOG KPI PILLS */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0">
                  <div className="px-3.5 py-3 rounded-2xl bg-[#090e1a]/80 border border-white/[0.08]">
                    <div className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold">
                      <Box className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Modèles 3D</span>
                    </div>
                    <div className="font-display text-xl sm:text-2xl font-extrabold text-white mt-1">
                      {catalogTotals.models3d}
                    </div>
                    <div className="text-[11px] text-slate-400">Fichiers STL</div>
                  </div>

                  <div className="px-3.5 py-3 rounded-2xl bg-[#090e1a]/80 border border-white/[0.08]">
                    <div className="flex items-center gap-1.5 text-rose-400 text-xs font-semibold">
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Archives</span>
                    </div>
                    <div className="font-display text-xl sm:text-2xl font-extrabold text-white mt-1">
                      {catalogTotals.docsPdf}
                    </div>
                    <div className="text-[11px] text-slate-400">Livrets PDF</div>
                  </div>

                  <div className="px-3.5 py-3 rounded-2xl bg-[#090e1a]/80 border border-white/[0.08]">
                    <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Vérifiés</span>
                    </div>
                    <div className="font-display text-xl sm:text-2xl font-extrabold text-white mt-1">
                      {catalogTotals.games}
                    </div>
                    <div className="text-[11px] text-slate-400">Jeux complets</div>
                  </div>
                </div>
              </div>
            </section>

            {/* SEARCH COMPONENT */}
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={(val) => setSearchTerm(val)}
              selectedCategory={selectedCategory}
              onCategoryChange={(cat) => setSelectedCategory(cat)}
              categories={categories}
              onSelectGameName={handleSelectQuickName}
            />

            {/* STATS & IMPACT BAR */}
            <StatsBar />

            {/* GAMES RESULTS LIST */}
            <section aria-label="Catalogue des jeux" className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                    <Dices className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
                    <span>
                      {searchTerm
                        ? `Résultats pour « ${searchTerm} »`
                        : selectedCategory !== 'Tous'
                        ? `Jeux de la catégorie « ${selectedCategory} »`
                        : 'Catalogue des jeux supportés'}
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    {filteredGames.length} jeu{filteredGames.length > 1 ? 'x' : ''} disponible
                    {filteredGames.length > 1 ? 's' : ''} avec pièces 3D et PDF vérifiés
                  </p>
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/[0.1] text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                    <span>Réinitialiser les filtres</span>
                  </button>
                )}
              </div>

              {filteredGames.length === 0 ? (
                <div className="p-10 sm:p-14 text-center rounded-3xl bg-[#111827]/85 border border-white/[0.08] space-y-4">
                  <AlertCircle className="w-12 h-12 text-amber-400 mx-auto" aria-hidden="true" />
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    Aucun jeu ne correspond à votre recherche
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Nous enrichissons le catalogue chaque semaine. Vous pouvez nous soumettre
                    ce jeu pour que notre équipe le modélise gratuitement.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-white/[0.1] transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Voir tout le catalogue</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setIsRequestModalOpen(true)}
                      className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all"
                    >
                      <span>Demander l&apos;ajout de ce jeu</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                  {filteredGames.map((game) => (
                    <GameCard
                      key={game.id}
                      game={game}
                      isSelected={false}
                      onSelect={handleSelectGame}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="mt-16 border-t border-white/[0.08] bg-[#070b14] py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="font-display font-bold text-white text-sm">GameRevive</span>
            <span aria-hidden="true">—</span>
            <span>Initiative libre &amp; solidaire pour le réemploi des jeux de société.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-slate-400">
            <span>STL universel 3D</span>
            <span aria-hidden="true">•</span>
            <span>PDF 100% Vectoriel</span>
            <span aria-hidden="true">•</span>
            <span>Modèles vérifiés</span>
          </div>
        </div>
      </footer>

      {/* 3D VIEWER MODAL */}
      {active3dPiece && selectedGame && (
        <ThreeViewerModal
          game={selectedGame}
          piece={active3dPiece}
          onClose={() => setActive3dPiece(null)}
        />
      )}

      {/* PDF PREVIEW MODAL */}
      {activePdfPiece && selectedGame && (
        <PdfPreviewModal
          game={selectedGame}
          piece={activePdfPiece}
          onClose={() => setActivePdfPiece(null)}
        />
      )}

      {/* REQUEST PIECE MODAL */}
      {isRequestModalOpen && (
        <PieceRequestModal
          initialGameName={selectedGame?.name || searchTerm}
          onClose={() => setIsRequestModalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
