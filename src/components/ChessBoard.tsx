import type { BoardState, Position } from '../types/chess';
import { ChessPiece } from './ChessPiece';

interface ChessBoardProps {
  board: BoardState;
  selectedSquare: Position | null;
  validMoves: Position[];
  lastMove: { from: Position; to: Position } | null;
  onSquareClick: (pos: Position) => void;
  flipBoard?: boolean;
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

export function ChessBoard({
  board,
  selectedSquare,
  validMoves,
  lastMove,
  onSquareClick,
  flipBoard = false,
}: ChessBoardProps) {
  const isLightSquare = (row: number, col: number) => (row + col) % 2 === 0;

  const isSelected = (row: number, col: number) =>
    selectedSquare?.row === row && selectedSquare?.col === col;

  const isValidMove = (row: number, col: number) =>
    validMoves.some(m => m.row === row && m.col === col);

  const isLastMove = (row: number, col: number) =>
    (lastMove?.from.row === row && lastMove?.from.col === col) ||
    (lastMove?.to.row === row && lastMove?.to.col === col);

  const rows = flipBoard ? [...Array(8).keys()] : [...Array(8).keys()].reverse();
  const cols = [...Array(8).keys()];

  return (
    <div className="relative inline-block">
      <div className="flex items-stretch">
        <div className="flex flex-col justify-around pr-2 text-xs text-gray-400">
          {rows.map((_, i) => (
            <span key={i}>{flipBoard ? i + 1 : 8 - i}</span>
          ))}
        </div>
        <div className="flex flex-col rounded-md overflow-hidden border-2 border-gray-600">
          {rows.map(displayRow => {
            const row = flipBoard ? displayRow : 7 - displayRow;
            return (
              <div key={row} className="flex">
                {cols.map(displayCol => {
                  const col = flipBoard ? 7 - displayCol : displayCol;
                  const piece = board[row][col];
                  const light = isLightSquare(row, col);
                  const selected = isSelected(row, col);
                  const valid = isValidMove(row, col);
                  const last = isLastMove(row, col);

                  return (
                    <div
                      key={`${row}-${col}`}
                      className={`w-14 h-14 flex items-center justify-center cursor-pointer relative transition-colors duration-150 ${
                        light ? 'bg-[#eeeed2]' : 'bg-[#769656]'
                      } ${
                        selected ? '!bg-[#7fc97f] shadow-[inset_0_0_0_2px_#5a8a5a]' : ''
                      } ${
                        valid ? 'hover:!bg-[rgba(127,201,127,0.6)]' : ''
                      } ${
                        last ? '!bg-[#cdd26a]' : ''
                      } hover:brightness-105`}
                      onClick={() => onSquareClick({ row, col })}
                    >
                      {valid && !piece && <div className="w-3.5 h-3.5 rounded-full bg-black/25" />}
                      {valid && piece && <div className="absolute inset-1 border-[3px] border-black/25 rounded-full" />}
                      {piece && (
                        <div className="flex items-center justify-center select-none pointer-events-none">
                          <ChessPiece piece={piece} size={42} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex justify-around pt-2 pl-6 text-xs text-gray-400 w-[448px]">
        {(flipBoard ? [...FILES].reverse() : FILES).map(f => (
          <span key={f}>{f}</span>
        ))}
      </div>
    </div>
  );
}
