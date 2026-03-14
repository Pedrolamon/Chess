import type { Piece } from '../types/chess';

const PIECE_SYMBOLS: Record<string, Record<string, string>> = {
  white: {
    king: '♔',
    queen: '♕',
    rook: '♖',
    bishop: '♗',
    knight: '♘',
    pawn: '♙',
    tank: '⛨',
  },
  black: {
    king: '♚',
    queen: '♛',
    rook: '♜',
    bishop: '♝',
    knight: '♞',
    pawn: '♟',
    tank: '⛨',
  },
};

interface ChessPieceProps {
  piece: Piece;
  size?: number;
}

export function ChessPiece({ piece, size = 48 }: ChessPieceProps) {
  const symbol = PIECE_SYMBOLS[piece.color][piece.type];

  return (
    <span
      className="leading-none font-['Segoe_UI','Noto_Sans',system-ui,sans-serif]"
      style={{
        fontSize: size,
        color: piece.color === 'white' ? '#fff' : '#1a1a1a',
        textShadow: piece.color === 'white'
          ? '0 1px 2px rgba(0,0,0,0.5)'
          : '0 1px 2px rgba(255,255,255,0.3)',
      }}
    >
      {symbol}
    </span>
  );
}
