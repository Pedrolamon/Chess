import type { PieceColor, PieceType } from '../types/chess';
import { ChessPiece } from './ChessPiece';

const PROMOTION_PIECES: PieceType[] = ['queen', 'rook', 'bishop', 'knight'];

interface PromotionModalProps {
  color: PieceColor;
  onSelect: (pieceType: PieceType) => void;
}

export function PromotionModal({ color, onSelect }: PromotionModalProps) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100]">
      <div className="bg-gray-700 p-8 rounded-xl border border-gray-600 shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
        <p className="m-0 mb-4 text-gray-100 text-base">Escolha a peça para promover o peão:</p>
        <div className="flex gap-2">
          {PROMOTION_PIECES.map(type => (
            <button
              key={type}
              className="w-16 h-16 flex items-center justify-center bg-gray-600 border-2 border-gray-500 rounded-lg cursor-pointer transition-all hover:bg-gray-500 hover:border-gray-400 hover:scale-105"
              onClick={() => onSelect(type)}
            >
              <ChessPiece piece={{ type, color }} size={56} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
