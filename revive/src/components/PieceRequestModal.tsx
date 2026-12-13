import React, { useEffect, useState } from 'react';
import { X, Send, Sparkles, CheckCircle2, Box, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PieceRequestModalProps {
  onClose: () => void;
  initialGameName?: string;
}

export const PieceRequestModal: React.FC<PieceRequestModalProps> = ({
  onClose,
  initialGameName = '',
}) => {
  const [gameName, setGameName] = useState(initialGameName);
  const [pieceName, setPieceName] = useState('');
  const [pieceType, setPieceType] = useState<'3d' | 'pdf'>('3d');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gameName.trim() || !pieceName.trim()) return;

    setIsSubmitted(true);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
      });
    }

    setTimeout(() => {
      onClose();
    }, 2500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050811]/85 backdrop-blur-md animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-[#111827] border border-white/[0.12] rounded-2xl shadow-2xl overflow-hidden p-6 animate-modal-in"
      >
        {/* HEADER */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <span
              className="flex items-center justify-center w-9 h-9 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/25 shrink-0"
              aria-hidden="true"
            >
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h3 id="request-modal-title" className="font-display text-base font-bold text-white">
                Demander une pièce manquante
              </h3>
              <p className="text-xs text-slate-400">
                La communauté 3D &amp; archivistes GameRevive s&apos;en charge
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
            aria-label="Fermer le formulaire de demande"
            title="Fermer (Échap)"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* FORM OR SUCCESS */}
        {isSubmitted ? (
          <div className="py-10 text-center space-y-3" role="status" aria-live="polite">
            <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" aria-hidden="true" />
            <h4 className="font-display text-lg font-bold text-white">Demande enregistrée !</h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xs mx-auto leading-relaxed">
              Notre équipe va modéliser ou numériser cette pièce sous 48h. Vous recevrez une
              notification par e-mail.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="req-game-name" className="block text-xs font-semibold text-slate-200 mb-1.5">
                Nom du jeu <span className="text-amber-400">*</span>
              </label>
              <input
                id="req-game-name"
                type="text"
                required
                value={gameName}
                onChange={(e) => setGameName(e.target.value)}
                placeholder="Ex: Les Loups-Garous, 7 Wonders, HeroQuest..."
                className="w-full px-3.5 py-2.5 bg-[#0b1120] border border-white/[0.12] rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-200 mb-1.5">
                Type d&apos;élément manquant
              </span>
              <div className="grid grid-cols-2 gap-3" role="group" aria-label="Type de pièce demandée">
                <button
                  type="button"
                  onClick={() => setPieceType('3d')}
                  aria-pressed={pieceType === '3d'}
                  className={`flex items-center justify-center gap-2 min-h-[42px] p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                    pieceType === '3d'
                      ? 'bg-amber-500/15 border-amber-400 text-amber-200'
                      : 'bg-[#0b1120] border-white/[0.1] text-slate-300 hover:text-white'
                  }`}
                >
                  <Box className="w-4 h-4" aria-hidden="true" />
                  <span>Pièce 3D (STL)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPieceType('pdf')}
                  aria-pressed={pieceType === 'pdf'}
                  className={`flex items-center justify-center gap-2 min-h-[42px] p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                    pieceType === 'pdf'
                      ? 'bg-rose-500/15 border-rose-400 text-rose-200'
                      : 'bg-[#0b1120] border-white/[0.1] text-slate-300 hover:text-white'
                  }`}
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Document PDF</span>
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="req-piece-name" className="block text-xs font-semibold text-slate-200 mb-1.5">
                Description de la pièce <span className="text-amber-400">*</span>
              </label>
              <input
                id="req-piece-name"
                type="text"
                required
                value={pieceName}
                onChange={(e) => setPieceName(e.target.value)}
                placeholder="Ex: Pion sablier, dé 8 faces, carte personnage rouge..."
                className="w-full px-3.5 py-2.5 bg-[#0b1120] border border-white/[0.12] rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              />
            </div>

            <div>
              <label htmlFor="req-details" className="block text-xs font-semibold text-slate-200 mb-1.5">
                Détails supplémentaires ou dimensions (optionnel)
              </label>
              <textarea
                id="req-details"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Dimensions approximatives, couleur d'origine, forme..."
                className="w-full px-3.5 py-2.5 bg-[#0b1120] border border-white/[0.12] rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              />
            </div>

            <div>
              <label htmlFor="req-email" className="block text-xs font-semibold text-slate-200 mb-1.5">
                Votre e-mail (pour être prévenu dès disponibilité)
              </label>
              <input
                id="req-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre.email@exemple.fr"
                className="w-full px-3.5 py-2.5 bg-[#0b1120] border border-white/[0.12] rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 flex items-center justify-center gap-2 min-h-[46px] py-3 px-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-amber-500/20 transition-all active:scale-[0.98]"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Envoyer la demande</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
