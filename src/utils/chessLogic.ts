import type { BoardState, Piece, PieceColor, PieceType, Position } from '../types/chess';

const ROWS = 8;
const COLS = 8;

export function createInitialBoard(): BoardState {
  const board: BoardState = Array(8).fill(null).map(() => Array(8).fill(null));

  const setupRow = (row: number, color: PieceColor) => {
    const pieceOrder: PieceType[] = ['tank', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'tank'];
    for (let col = 0; col < 8; col++) {
      board[row][col] = { type: pieceOrder[col], color, hasMoved: false };
    }
  };

  const setupPawns = (row: number, color: PieceColor) => {
    for (let col = 0; col < 8; col++) {
      board[row][col] = { type: 'pawn', color, hasMoved: false };
    }
  };

  setupRow(0, 'black');
  setupPawns(1, 'black');
  setupRow(7, 'white');
  setupPawns(6, 'white');

  return board;
}

function isInBounds(pos: Position): boolean {
  return pos.row >= 0 && pos.row < ROWS && pos.col >= 0 && pos.col < COLS;
}

function getPiece(board: BoardState, pos: Position): Piece | null {
  if (!isInBounds(pos)) return null;
  return board[pos.row][pos.col];
}

function isEmpty(board: BoardState, pos: Position): boolean {
  return getPiece(board, pos) === null;
}

function isEnemy(board: BoardState, pos: Position, color: PieceColor): boolean {
  const piece = getPiece(board, pos);
  if (piece?.type === 'tank') return false;
  return piece !== null && piece.color !== color;
}

function getPawnMoves(board: BoardState, pos: Position, color: PieceColor): Position[] {
  const moves: Position[] = [];
  const direction = color === 'white' ? -1 : 1;
  const startRow = color === 'white' ? 6 : 1;

  // Forward 1
  const oneForward = { row: pos.row + direction, col: pos.col };
  if (isInBounds(oneForward) && isEmpty(board, oneForward)) {
    moves.push(oneForward);
    // Forward 2 (first move only)
    const twoForward = { row: pos.row + 2 * direction, col: pos.col };
    if (pos.row === startRow && isEmpty(board, twoForward)) {
      moves.push(twoForward);
    }
  }

  // Diagonal captures
  const captureDirs = [{ row: direction, col: -1 }, { row: direction, col: 1 }];
  for (const d of captureDirs) {
    const target = { row: pos.row + d.row, col: pos.col + d.col };
    if (isInBounds(target) && isEnemy(board, target, color)) {
      moves.push(target);
    }
  }

  return moves;
}

function getEstelhonatarioMoves (board: BoardState, pos: Position, color: PieceColor): Position[] {
 const moves: Position[] = []
 const directions = [
  { row: -1, col: 0 }, { row: 1, col: 0 }, { row: 0, col: -1 }, { row: 0, col: 1 },
  { row: -1, col: -1 }, { row: -1, col: 1 }, { row: 1, col: -1 }, { row: 1, col: 1 }
];

for(const d of directions){
  const target = {row: pos.row + d.row, col: pos.col + d.col };

  if (isInBounds(target)){
    if (isEmpty(board,target) || isEnemy(board,target,color)){
      moves.push
    }
  }
}
  return moves
}

function aplicarGolpeEstelionatario(board: BoardState, pos: Position, color: PieceColor) {
  const inimigosNoAlcance: Position[] = [];

  // Varre um quadrado de 7x7 em volta da peça (raio de 3)
  for (let r = -3; r <= 3; r++) {
    for (let c = -3; c <= 3; c++) {
      const target = { row: pos.row + r, col: pos.col + c };

      if (isInBounds(target) && isEnemy(board, target, color)) {
        inimigosNoAlcance.push(target);
      }
    }
  }

  // Sorteia até 2 inimigos para desabilitar
  const alvosParaDesabilitar = inimigosNoAlcance
    .sort(() => Math.random() - 0.5) // Embaralha a lista (aleatório)
    .slice(0, 2); // Pega os 2 primeiros

  alvosParaDesabilitar.forEach(alvo => {
    const peca = board[alvo.row][alvo.col];
    if (peca) {
      peca.isDisabled = true; // Você deve tratar isso na lógica de turno
      console.log(`Pça em ${alvo.row},${alvo.col} caiu no golpe!`);
    }
  });
};

function getRookMoves(board: BoardState, pos: Position, color: PieceColor): Position[] {
  const moves: Position[] = [];
  const directions = [{ row: -1, col: 0 }, { row: 1, col: 0 }, { row: 0, col: -1 }, { row: 0, col: 1 }];

  for (const d of directions) {
    for (let i = 1; i < 8; i++) {
      const target = { row: pos.row + d.row * i, col: pos.col + d.col * i };
      if (!isInBounds(target)) break;
      if (isEmpty(board, target)) moves.push(target);
      else {
        if (isEnemy(board, target, color)) moves.push(target);
        break;
      }
    }
  }
  return moves;
}

function getBishopMoves(board: BoardState, pos: Position, color: PieceColor): Position[] {
  const moves: Position[] = [];
  const directions = [{ row: -1, col: -1 }, { row: -1, col: 1 }, { row: 1, col: -1 }, { row: 1, col: 1 }];

  for (const d of directions) {
    for (let i = 1; i < 8; i++) {
      const target = { row: pos.row + d.row * i, col: pos.col + d.col * i };
      if (!isInBounds(target)) break;
      if (isEmpty(board, target)) moves.push(target);
      else {
        if (isEnemy(board, target, color)) moves.push(target);
        break;
      }
    }
  }
  return moves;
}

function getTankMoves(board: BoardState, pos: Position, color: PieceColor): Position[] {
  const moves: Position[] = [];
  for(let row = 0; row < 8; row++){
    for (let col = 0; col < 8; col++) {
      const target = {row, col};

      if (isEmpty(board, target)){
        moves.push(target);
      }
    }
  }
  return moves
}

function getQueenMoves(board: BoardState, pos: Position, color: PieceColor): Position[] {
  return [...getRookMoves(board, pos, color), ...getBishopMoves(board, pos, color)];
}

function getKnightMoves(board: BoardState, pos: Position, color: PieceColor): Position[] {
  const moves: Position[] = [];
  const offsets = [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1]
  ];

  for (const [dr, dc] of offsets) {
    const target = { row: pos.row + dr, col: pos.col + dc };
    if (isInBounds(target) && (isEmpty(board, target) || isEnemy(board, target, color))) {
      moves.push(target);
    }
  }
  return moves;
}

function getKingMoves(board: BoardState, pos: Position, color: PieceColor): Position[] {
  const moves: Position[] = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const target = { row: pos.row + dr, col: pos.col + dc };
      if (isInBounds(target) && (isEmpty(board, target) || isEnemy(board, target, color))) {
        moves.push(target);
      }
    }
  }
  return moves;
}

function getRawMoves(board: BoardState, pos: Position): Position[] {
  const piece = getPiece(board, pos);
  if (!piece) return [];

  switch (piece.type) {
    case 'pawn': return getPawnMoves(board, pos, piece.color);
    case 'rook': return getRookMoves(board, pos, piece.color);
    case 'knight': return getKnightMoves(board, pos, piece.color);
    case 'bishop': return getBishopMoves(board, pos, piece.color);
    case 'queen': return getQueenMoves(board, pos, piece.color);
    case 'king': return getKingMoves(board, pos, piece.color);
    case 'tank': return getTankMoves(board,pos, piece.color)
    default: return [];
  }
}

function findKing(board: BoardState, color: PieceColor): Position | null {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (piece?.type === 'king' && piece.color === color) {
        return { row: r, col: c };
      }
    }
  }
  return null;
}

function isSquareAttacked(board: BoardState, pos: Position, byColor: PieceColor): boolean {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (piece && piece.color === byColor) {
        const moves = getRawMoves(board, { row: r, col: c });
        if (piece.type === 'pawn') {
          const dir = byColor === 'white' ? -1 : 1;
          const pawnAttacks = [
            { row: r + dir, col: c - 1 },
            { row: r + dir, col: c + 1 }
          ];
          if (pawnAttacks.some(p => p.row === pos.row && p.col === pos.col)) return true;
        } else if (moves.some(m => m.row === pos.row && m.col === pos.col)) {
          return true;
        }
      }
    }
  }
  return false;
}

function refreshPieces(board: BoardState, currentPlayerColor: PieceColor) {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      
      // Se a peça for do jogador atual e estiver desabilitada, nós a liberamos
      if (piece && piece.color === currentPlayerColor && piece.isDisabled) {
        piece.isDisabled = false;
        console.log(`A peça ${piece.type} na posição [${row},${col}] foi liberada!`);
      }
    }
  }
}

function wouldBeInCheck(board: BoardState, from: Position, to: Position, color: PieceColor): boolean {
  const newBoard = board.map(row => [...row.map(p => p ? { ...p } : null)]);
  const piece = newBoard[from.row][from.col];
  newBoard[from.row][from.col] = null;
  newBoard[to.row][to.col] = piece;

  const kingPos = findKing(newBoard, color);
  if (!kingPos) return false;
  return isSquareAttacked(newBoard, kingPos, color === 'white' ? 'black' : 'white');
}

export function getValidMoves(board: BoardState, pos: Position): Position[] {
  const piece = getPiece(board, pos);
  if (!piece) return [];

  let moves = getRawMoves(board, pos);

  // Filter moves that would put own king in check
  moves = moves.filter(to => !wouldBeInCheck(board, pos, to, piece.color));

  return moves;
}

function addCastlingMoves(board: BoardState, pos: Position, validMoves: Position[]): void {
  const piece = getPiece(board, pos);
  if (!piece || piece.type !== 'king' || piece.hasMoved) return;

  const row = piece.color === 'white' ? 7 : 0;

  // Kingside castling
  const kingsideRook = getPiece(board, { row, col: 7 });
  if (kingsideRook?.type === 'rook' && !kingsideRook.hasMoved &&
      isEmpty(board, { row, col: 5 }) && isEmpty(board, { row, col: 6 }) &&
      !isSquareAttacked(board, { row, col: 4 }, piece.color === 'white' ? 'black' : 'white') &&
      !isSquareAttacked(board, { row, col: 5 }, piece.color === 'white' ? 'black' : 'white') &&
      !isSquareAttacked(board, { row, col: 6 }, piece.color === 'white' ? 'black' : 'white')) {
    validMoves.push({ row, col: 6 });
  }

  // Queenside castling
  const queensideRook = getPiece(board, { row, col: 0 });
  if (queensideRook?.type === 'rook' && !queensideRook.hasMoved &&
      isEmpty(board, { row, col: 1 }) && isEmpty(board, { row, col: 2 }) && isEmpty(board, { row, col: 3 }) &&
      !isSquareAttacked(board, { row, col: 4 }, piece.color === 'white' ? 'black' : 'white') &&
      !isSquareAttacked(board, { row, col: 3 }, piece.color === 'white' ? 'black' : 'white') &&
      !isSquareAttacked(board, { row, col: 2 }, piece.color === 'white' ? 'black' : 'white')) {
    validMoves.push({ row, col: 2 });
  }
}

export function getLegalMoves(board: BoardState, pos: Position): Position[] {
  let moves = getValidMoves(board, pos);
  const piece = getPiece(board, pos);
  if (piece?.type === 'king') {
    addCastlingMoves(board, pos, moves);
  }
  return moves;
}

export function isInCheck(board: BoardState, color: PieceColor): boolean {
  const kingPos = findKing(board, color);
  if (!kingPos) return false;
  return isSquareAttacked(board, kingPos, color === 'white' ? 'black' : 'white');
}

export function isCheckmate(board: BoardState, color: PieceColor): boolean {
  if (!isInCheck(board, color)) return false;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (piece && piece.color === color) {
        const moves = getLegalMoves(board, { row: r, col: c });
        if (moves.length > 0) return false;
      }
    }
  }
  return true;
}

export function isStalemate(board: BoardState, color: PieceColor): boolean {
  if (isInCheck(board, color)) return false;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (piece && piece.color === color) {
        const moves = getLegalMoves(board, { row: r, col: c });
        if (moves.length > 0) return false;
      }
    }
  }
  return true;
}

export function makeMove(
  board: BoardState,
  from: Position,
  to: Position
): { newBoard: BoardState; captured: Piece | null; promotionNeeded: boolean } {
  const newBoard = board.map(row => row.map(p => p ? { ...p } : null));
  const piece = newBoard[from.row][from.col];
  if (!piece) return { newBoard, captured: null, promotionNeeded: false };

  const captured = newBoard[to.row][to.col];
  newBoard[from.row][from.col] = null;
  newBoard[to.row][to.col] = piece;
  piece.hasMoved = true;

  // Castling: move rook
  if (piece.type === 'king' && Math.abs(to.col - from.col) === 2) {
    const rookCol = to.col === 6 ? 7 : 0;
    const newRookCol = to.col === 6 ? 5 : 3;
    const rook = newBoard[to.row][rookCol];
    if (rook) {
      newBoard[to.row][rookCol] = null;
      newBoard[to.row][newRookCol] = { ...rook, hasMoved: true };
    }
  }

  // Pawn promotion check
  const promotionNeeded = piece.type === 'pawn' &&
    ((piece.color === 'white' && to.row === 0) || (piece.color === 'black' && to.row === 7));

  return { newBoard, captured, promotionNeeded };
}

export function promotePawn(board: BoardState, pos: Position, newType: PieceType): BoardState {
  const newBoard = board.map(row => row.map(p => p ? { ...p } : null));
  const piece = newBoard[pos.row][pos.col];
  if (piece?.type === 'pawn') {
    newBoard[pos.row][pos.col] = { type: newType, color: piece.color };
  }
  return newBoard;
}
