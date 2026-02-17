export type PieceType = 'king' | 'queen' | 'rook' | 'bishop' | 'knight' | 'pawn' | 'tank' | 'Suport' | 'estelhonato' | 'indigena' | 'macaco'|'samurai' ;
export type PieceColor = 'white' | 'black';

export interface Piece {
  type: PieceType;
  color: PieceColor;
  hasMoved?: boolean;
  isDisabled?: boolean;
  disabledUntilTurn?: number;
}

export type Position = { row: number; col: number };

export type BoardState = (Piece | null)[][];

export interface GameState {
  board: BoardState;
  turn: PieceColor;
  selectedSquare: Position | null;
  validMoves: Position[];
  lastMove: { from: Position; to: Position } | null;
  capturedPieces: { white: Piece[]; black: Piece[] };
  isCheck: boolean;
  isCheckmate: boolean;
  promotionPending: Position | null;
}
