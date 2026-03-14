import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  createInitialBoard,
  getLegalMoves,
  makeMove,
  promotePawn,
  isInCheck,
  isCheckmate,
  isStalemate,
} from '../utils/chessLogic';
import type { BoardState, Piece, PieceColor, PieceType, Position } from '../types/chess';
import { ChessBoard } from '../components/ChessBoard';
import { PromotionModal } from '../components/PromotionModal';

export function NewGamePage() {
  const navigate = useNavigate();
  const [board, setBoard] = useState<BoardState>(createInitialBoard);
  const [turn, setTurn] = useState<PieceColor>('white');
  const [selectedSquare, setSelectedSquare] = useState<Position | null>(null);
  const [validMoves, setValidMoves] = useState<Position[]>([]);
  const [lastMove, setLastMove] = useState<{ from: Position; to: Position } | null>(null);
  const [capturedPieces, setCapturedPieces] = useState<{ white: Piece[]; black: Piece[] }>({
    white: [],
    black: [],
  });
  const [promotionPending, setPromotionPending] = useState<Position | null>(null);
  const [flipBoard, setFlipBoard] = useState(false);

  const isCheck = isInCheck(board, turn);
  const isCheckmateState = isCheckmate(board, turn);
  const isStalemateState = isStalemate(board, turn);
  const gameOver = isCheckmateState || isStalemateState;

  const handleSquareClick = useCallback(
    (pos: Position) => {
      if (gameOver || promotionPending) return;

      const piece = board[pos.row][pos.col];

      if (selectedSquare) {
        const isValid = validMoves.some(m => m.row === pos.row && m.col === pos.col);
        if (isValid) {
          const { newBoard, captured, promotionNeeded } = makeMove(board, selectedSquare, pos);

          if (captured) {
            setCapturedPieces(prev => ({
              ...prev,
              [captured.color]: [...prev[captured.color], captured],
            }));
          }

          setBoard(newBoard);
          setLastMove({ from: selectedSquare, to: pos });
          setTurn(t => (t === 'white' ? 'black' : 'white'));
          setSelectedSquare(null);
          setValidMoves([]);

          if (promotionNeeded) {
            setPromotionPending(pos);
          }
        } else if (piece && piece.color === turn) {
          setSelectedSquare(pos);
          setValidMoves(getLegalMoves(board, pos));
        } else {
          setSelectedSquare(null);
          setValidMoves([]);
        }
      } else if (piece && piece.color === turn) {
        setSelectedSquare(pos);
        setValidMoves(getLegalMoves(board, pos));
      }
    },
    [board, selectedSquare, validMoves, turn, gameOver, promotionPending]
  );

  const handlePromotion = useCallback(
    (pieceType: PieceType) => {
      if (!promotionPending) return;
      setBoard(prev => promotePawn(prev, promotionPending, pieceType));
      setPromotionPending(null);
    },
    [promotionPending]
  );

  const resetGame = useCallback(() => {
    setBoard(createInitialBoard());
    setTurn('white');
    setSelectedSquare(null);
    setValidMoves([]);
    setLastMove(null);
    setCapturedPieces({ white: [], black: [] });
    setPromotionPending(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center p-4 bg-gradient-to-br from-gray-800 to-gray-900">
      <header className="flex flex-col items-center gap-3 mb-6 flex-wrap">
        <button 
          className="bg-white/10 border border-white/20 text-white rounded-lg py-2 px-4 text-sm font-semibold cursor-pointer transition-all hover:bg-white/20"
          onClick={() => navigate('/')}
        >
          ← Voltar
        </button>
        <h1 className="m-0 text-3xl font-bold text-gray-100 tracking-tight">♔ Chess</h1>
        <div className="flex items-center gap-2 min-h-6">
          <span className={`font-semibold text-base ${turn === 'white' ? 'text-gray-100' : 'text-gray-800 drop-shadow-[0_0_1px_#fff]'}`}>
            {turn === 'white' ? 'Brancas' : 'Pretas'}
            {!gameOver && (turn === 'white' ? ' jogam' : ' jogam')}
          </span>
          {isCheck && !isCheckmateState && (
            <span className="text-red-500 font-bold animate-pulse">Xeque!</span>
          )}
          {isCheckmateState && (
            <span className="text-yellow-500 font-bold">
              Xeque-mate! {turn === 'white' ? 'Pretas' : 'Brancas'} venceram!
            </span>
          )}
          {isStalemateState && (
            <span className="text-yellow-500 font-bold">Empate por afogamento!</span>
          )}
        </div>
        <div className="flex gap-2">
          <button 
            className="py-2 px-4 text-sm rounded-lg border border-gray-600 bg-gray-700 text-gray-100 cursor-pointer transition-all hover:bg-gray-600 hover:border-gray-500"
            onClick={resetGame}
          >
            Nova partida
          </button>
          <button
            className="py-2 px-4 text-sm rounded-lg border border-gray-600 bg-gray-700 text-gray-100 cursor-pointer transition-all hover:bg-gray-600 hover:border-gray-500"
            onClick={() => setFlipBoard(f => !f)}
            title="Inverter tabuleiro"
          >
            ↩ Inverter
          </button>
        </div>
      </header>

      <div className="flex flex-col items-center gap-2">
        <div className="flex flex-wrap gap-0.5 min-h-6 py-1 px-2 max-w-[480px]">
          {capturedPieces.black.map((p, i) => (
            <span key={i} className="text-xl opacity-85 text-gray-900">
              {p.type === 'pawn' ? '♟' : p.type === 'rook' ? '♜' : p.type === 'knight' ? '♞' : p.type === 'bishop' ? '♝' : p.type === 'queen' ? '♛' : p.type === 'tank' ? '🛡️' : '♚'}
            </span>
          ))}
        </div>

        <div className="p-3 bg-gray-700 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          <ChessBoard
            board={board}
            selectedSquare={selectedSquare}
            validMoves={validMoves}
            lastMove={lastMove}
            onSquareClick={handleSquareClick}
            flipBoard={flipBoard}
          />
        </div>

        <div className="flex flex-wrap gap-0.5 min-h-6 py-1 px-2 max-w-[480px]">
          {capturedPieces.white.map((p, i) => (
            <span key={i} className="text-xl opacity-85 text-gray-100">
              {p.type === 'pawn' ? '♙' : p.type === 'rook' ? '♖' : p.type === 'knight' ? '♘' : p.type === 'bishop' ? '♗' : p.type === 'queen' ? '♕': p.type === 'tank' ? '🛡️' : '♔'}
            </span>
          ))}
        </div>
      </div>

      {promotionPending && (
        <PromotionModal
          color={board[promotionPending.row][promotionPending.col]?.color ?? 'white'}
          onSelect={handlePromotion}
        />
      )}
    </div>
  );
}
