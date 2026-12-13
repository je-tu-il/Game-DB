import React, { useState } from 'react';
import {
  Box,
  FileText,
  Download,
  Eye,
  Clock,
  CheckCircle2,
  Layers,
  Star,
  Printer,
} from 'lucide-react';
import type { Game, MissingPiece } from '../types/game';
import { createPieceMesh } from '../utils/threeGeometryGenerators';
import { downloadStl } from '../utils/stlDownloader';
import { generateGamePdf } from '../utils/pdfGenerators';

interface PieceCardProps {
  game: Game;
  piece: MissingPiece;
  onOpenViewer: (piece: MissingPiece) => void;
}

export const PieceCard: React.FC<PieceCardProps> = ({
  game,
  piece,
  onOpenViewer,
}) => {
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const is3D = piece.type === '3d';
  const meta3d = piece.metadata3d;
  const metaPdf = piece.metadataPdf;

  const handleDirectDownload = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (is3D && meta3d) {
      const mesh = createPieceMesh(meta3d.modelId, meta3d.defaultColor);
      downloadStl(mesh, `${game.name}_${piece.name}`, () => {
        setDownloadSuccess(true);
        setTimeout(() => setDownloadSuccess(false), 3000);
      });
    } else {
      generateGamePdf(game, piece, () => {
        setDownloadSuccess(true);
        setTimeout(() => setDownloadSuccess(false), 3000);
      });
    }
  };

  return (
    <article className="group relative flex flex-col justify-between bg-[#111827] border border-white/[0.08] rounded-2xl p-5 hover:border-white/[0.18] transition-all duration-200 hover:shadow-xl hover:shadow-black/35">
      {/* TOP HEADER */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <span
              className={`flex items-center justify-center w-11 h-11 rounded-xl border shrink-0 ${
                is3D
                  ? 'bg-amber-500/12 text-amber-400 border-amber-500/25'
                  : 'bg-rose-500/12 text-rose-400 border-rose-500/25'
              }`}
              aria-hidden="true"
            >
              {is3D ? <Box className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
            </span>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                    is3D
                      ? 'bg-amber-500/12 text-amber-300 border-amber-500/25'
                      : 'bg-rose-500/12 text-rose-300 border-rose-500/25'
                  }`}
                >
                  {is3D ? 'Modèle 3D STL' : 'Document PDF'}
                </span>
                <span
                  className="flex items-center gap-1 text-xs text-amber-400 font-semibold"
                  aria-label={`Note ${piece.rating} sur 5`}
                >
                  <Star className="w-3.5 h-3.5 fill-amber-400" aria-hidden="true" />
                  <span>{piece.rating}</span>
                </span>
              </div>

              <h3 className="font-display text-base font-bold text-slate-100 group-hover:text-amber-300 transition-colors mt-1">
                {piece.name}
              </h3>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 mb-3.5 line-clamp-2 leading-relaxed">
          {piece.description}
        </p>

        {/* METADATA CHIPS */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {is3D && meta3d && (
            <>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0b1120] border border-white/[0.08] text-xs text-slate-300">
                <Clock className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>{meta3d.estimatedPrintTime}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0b1120] border border-white/[0.08] text-xs text-slate-300">
                <Layers className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                <span>{meta3d.dimensions}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0b1120] border border-white/[0.08] text-xs text-slate-300">
                <span>Poids : {meta3d.filamentWeight}</span>
              </span>
            </>
          )}

          {!is3D && metaPdf && (
            <>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0b1120] border border-white/[0.08] text-xs text-slate-300">
                <Printer className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
                <span>{metaPdf.format}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0b1120] border border-white/[0.08] text-xs text-slate-300">
                <span>{metaPdf.pageCount} page{metaPdf.pageCount > 1 ? 's' : ''}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0b1120] border border-white/[0.08] text-xs text-slate-300">
                <span>{metaPdf.printSide}</span>
              </span>
            </>
          )}
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="pt-3.5 border-t border-white/[0.08] flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onOpenViewer(piece)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 border border-white/[0.1] transition-colors"
        >
          <Eye className="w-4 h-4 text-amber-400" aria-hidden="true" />
          <span>{is3D ? 'Aperçu 3D' : 'Aperçu'}</span>
        </button>

        <button
          type="button"
          onClick={handleDirectDownload}
          aria-live="polite"
          className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 text-xs font-bold rounded-xl transition-all shadow-md active:scale-[0.98] ${
            downloadSuccess
              ? 'bg-emerald-500 text-slate-950 font-extrabold'
              : is3D
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-amber-500/20'
              : 'bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-400 hover:to-pink-400 text-white shadow-rose-500/20'
          }`}
        >
          {downloadSuccess ? (
            <>
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Téléchargé !</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{is3D ? 'STL (3D)' : 'PDF'}</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};
