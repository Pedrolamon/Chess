import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { PlayerData, SpecialPiece } from '../types/pieces';
import { SPECIAL_PIECES } from '../types/pieces';

export function ShopPage() {
  const navigate = useNavigate();
  const [playerData, setPlayerData] = useState<PlayerData>(() => {
    const saved = localStorage.getItem('playerData');
    if (saved) {
      return JSON.parse(saved);
    }
    // Dados iniciais com algumas peças básicas para teste
    return {
      points: 1000,
      ownedPieces: [
        SPECIAL_PIECES.find((p: any) => p.id === 'king'),
        SPECIAL_PIECES.find((p: any) => p.id === 'queen'),
        SPECIAL_PIECES.find((p: any) => p.id === 'rook'),
        SPECIAL_PIECES.find((p: any) => p.id === 'rook'),
        SPECIAL_PIECES.find((p: any) => p.id === 'bishop'),
        SPECIAL_PIECES.find((p: any) => p.id === 'bishop'),
        SPECIAL_PIECES.find((p: any) => p.id === 'knight'),
        SPECIAL_PIECES.find((p: any) => p.id === 'knight'),
        SPECIAL_PIECES.find((p: any) => p.id === 'pawn'),
        SPECIAL_PIECES.find((p: any) => p.id === 'pawn'),
        SPECIAL_PIECES.find((p: any) => p.id === 'pawn'),
        SPECIAL_PIECES.find((p: any) => p.id === 'pawn'),
      ].filter(Boolean),
      currentDeck: {
        pieces: [],
        maxSize: 16
      }
    };
  });

  useEffect(() => {
    localStorage.setItem('playerData', JSON.stringify(playerData));
  }, [playerData]);

  const buyPiece = (piece: SpecialPiece) => {
    if (playerData.points < piece.cost) {
      alert('Pontos insuficientes!');
      return;
    }

    if (confirm(`Comprar ${piece.name} por ${piece.cost} pontos?`)) {
      setPlayerData(prev => ({
        ...prev,
        points: prev.points - piece.cost,
        ownedPieces: [...prev.ownedPieces, piece]
      }));
      alert(`${piece.name} comprado com sucesso!`);
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return '#95a5a6';
      case 'rare':
        return '#3498db';
      case 'epic':
        return '#9b59b6';
      case 'legendary':
        return '#f39c12';
      default:
        return '#95a5a6';
    }
  };

  const getRarityName = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return 'Comum';
      case 'rare':
        return 'Rara';
      case 'epic':
        return 'Épica';
      case 'legendary':
        return 'Lendária';
      default:
        return 'Comum';
    }
  };

  const ownedCounts = new Map<string, number>();
  playerData.ownedPieces.forEach(piece => {
    ownedCounts.set(piece.id, (ownedCounts.get(piece.id) || 0) + 1);
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-cyan-400 p-8">
      <div className="max-w-7xl mx-auto mb-8 flex items-center justify-between gap-4 flex-wrap">
        <button 
          className="bg-white/95 border-none rounded-xl py-3 px-6 text-base font-semibold cursor-pointer transition-all shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:-translate-x-1 hover:shadow-[0_6px_20px_rgba(0,0,0,0.3)]"
          onClick={() => navigate('/')}
        >
          ← Voltar
        </button>
        <h1 className="text-4xl text-white font-bold drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)] m-0">Loja de Peças</h1>
        <div className="bg-white/95 py-3 px-6 rounded-xl flex items-center gap-2 font-bold text-xl shadow-[0_4px_16px_rgba(0,0,0,0.2)]">
          <span className="text-2xl">💰</span>
          <span className="text-yellow-500">{playerData.points}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="bg-white/95 rounded-2xl p-6 mb-8 text-center shadow-[0_4px_16px_rgba(0,0,0,0.2)]">
          <p className="m-0 text-xl text-gray-800 font-semibold">Compre peças especiais para fortalecer seu deck!</p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-8">
          {SPECIAL_PIECES.filter(piece => piece.cost > 0).map(piece => {
            const owned = ownedCounts.get(piece.id) || 0;
            const canAfford = playerData.points >= piece.cost;
            
            return (
              <div 
                key={piece.id} 
                className={`bg-white rounded-3xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)] relative border-4 flex flex-col gap-4 ${!canAfford ? 'opacity-70' : ''}`}
                style={{ borderColor: getRarityColor(piece.rarity) }}
              >
                <div 
                  className="absolute -top-3 right-5 py-2 px-4 rounded-full text-white font-bold text-sm uppercase tracking-wider shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
                  style={{ backgroundColor: getRarityColor(piece.rarity) }}
                >
                  {getRarityName(piece.rarity)}
                </div>
                
                <div className="text-7xl text-center my-4">{piece.icon}</div>
                
                <div className="text-3xl font-black text-center text-gray-800 mb-2">{piece.name}</div>
                
                <div className="text-base text-gray-600 leading-relaxed text-center min-h-[60px]">{piece.description}</div>
                
                {piece.ability && (
                  <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-xl text-sm text-indigo-600 font-semibold text-center flex items-center justify-center gap-2">
                    <span className="text-lg">💫</span>
                    {piece.ability}
                  </div>
                )}
                
                <div className="flex justify-between items-center p-4 bg-black/5 rounded-xl mt-auto">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-gray-600 uppercase font-semibold">Preço:</span>
                    <span className="text-2xl font-black text-yellow-500">{piece.cost} pontos</span>
                  </div>
                  
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-gray-600 uppercase font-semibold">Possuídas:</span>
                    <span className="text-xl font-bold text-gray-800">{owned}</span>
                  </div>
                </div>
                
                <button
                  className={`w-full py-4 border-none rounded-xl text-white text-lg font-bold cursor-pointer transition-all uppercase tracking-wider mt-2 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.3)] ${!canAfford ? 'bg-gray-400 cursor-not-allowed opacity-60' : ''}`}
                  onClick={() => buyPiece(piece)}
                  disabled={!canAfford}
                  style={{ 
                    backgroundColor: canAfford ? getRarityColor(piece.rarity) : '#bdc3c7'
                  }}
                >
                  {!canAfford ? 'Pontos Insuficientes' : 'Comprar'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
