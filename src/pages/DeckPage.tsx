import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { PlayerData, SpecialPiece } from '../types/pieces';
import { SPECIAL_PIECES } from '../types/pieces';

export function DeckPage() {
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

  const addToDeck = (piece: SpecialPiece) => {
    if (playerData.currentDeck.pieces.length >= playerData.currentDeck.maxSize) {
      alert('Deck cheio! Remova uma peça primeiro.');
      return;
    }
    
    const ownedCount = playerData.ownedPieces.filter(p => p.id === piece.id).length;
    const deckCount = playerData.currentDeck.pieces.filter(p => p.id === piece.id).length;
    
    if (deckCount >= ownedCount) {
      alert('Você não possui mais esta peça!');
      return;
    }

    setPlayerData(prev => ({
      ...prev,
      currentDeck: {
        ...prev.currentDeck,
        pieces: [...prev.currentDeck.pieces, piece]
      }
    }));
  };

  const removeFromDeck = (index: number) => {
    setPlayerData(prev => ({
      ...prev,
      currentDeck: {
        ...prev.currentDeck,
        pieces: prev.currentDeck.pieces.filter((_, i) => i !== index)
      }
    }));
  };

  const getOwnedPieces = () => {
    const ownedMap = new Map<string, number>();
    playerData.ownedPieces.forEach(piece => {
      ownedMap.set(piece.id, (ownedMap.get(piece.id) || 0) + 1);
    });
    return ownedMap;
  };

  const getDeckCount = (pieceId: string) => {
    return playerData.currentDeck.pieces.filter(p => p.id === pieceId).length;
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-400';
      case 'rare': return 'border-blue-500';
      case 'epic': return 'border-purple-600';
      case 'legendary': return 'border-yellow-500';
      default: return 'border-gray-400';
    }
  };

  const ownedMap = getOwnedPieces();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 p-8">
      <div className="max-w-7xl mx-auto mb-8 flex items-center justify-between gap-4 flex-wrap">
        <button 
          className="bg-white/95 border-none rounded-xl py-3 px-6 text-base font-semibold cursor-pointer transition-all shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:-translate-x-1 hover:shadow-[0_6px_20px_rgba(0,0,0,0.3)]"
          onClick={() => navigate('/')}
        >
          ← Voltar
        </button>
        <h1 className="text-4xl text-white font-bold drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)] m-0">Meu Deck</h1>
        <div className="bg-white/95 py-3 px-6 rounded-xl font-bold text-lg shadow-[0_4px_16px_rgba(0,0,0,0.2)]">
          {playerData.currentDeck.pieces.length}/{playerData.currentDeck.maxSize} peças
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="bg-white/95 rounded-3xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
          <h2 className="text-3xl m-0 mb-6 text-gray-800">Deck Atual</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4 min-h-[200px] p-4 bg-indigo-50 rounded-xl">
            {playerData.currentDeck.pieces.length === 0 ? (
              <div className="col-span-full text-center py-12 text-gray-600">
                <div className="text-6xl mb-4">🎴</div>
                <p className="m-2 text-lg">Seu deck está vazio</p>
                <p className="m-2 text-sm opacity-70">Adicione peças da sua coleção abaixo</p>
              </div>
            ) : (
              playerData.currentDeck.pieces.map((piece, index) => (
                <div 
                  key={`${piece.id}-${index}`} 
                  className={`bg-white rounded-xl p-4 text-center relative shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-transform hover:-translate-y-1 border-2 ${getRarityBorder(piece.rarity)} ${piece.rarity === 'legendary' ? 'bg-gradient-to-br from-yellow-50 to-white' : ''}`}
                >
                  <div className="text-4xl mb-2">{piece.icon}</div>
                  <div className="text-sm font-semibold text-gray-800">{piece.name}</div>
                  <button 
                    className="absolute top-1 right-1 bg-red-500 text-white border-none rounded-full w-6 h-6 cursor-pointer text-sm flex items-center justify-center transition-all hover:bg-red-600 hover:scale-110"
                    onClick={() => removeFromDeck(index)}
                  >
                    ✕
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white/95 rounded-3xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
          <h2 className="text-3xl m-0 mb-6 text-gray-800">Sua Coleção</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
            {SPECIAL_PIECES.map(piece => {
              const owned = ownedMap.get(piece.id) || 0;
              const inDeck = getDeckCount(piece.id);
              const available = owned - inDeck;
              
              return (
                <div 
                  key={piece.id} 
                  className={`bg-white rounded-2xl p-6 shadow-[0_4px_16px_rgba(0,0,0,0.1)] transition-all hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)] border-2 flex flex-col gap-3 ${getRarityBorder(piece.rarity)} ${piece.rarity === 'epic' ? 'bg-gradient-to-br from-purple-50 to-white' : ''} ${piece.rarity === 'legendary' ? 'bg-gradient-to-br from-yellow-50 to-white' : ''}`}
                >
                  <div className="text-5xl text-center">{piece.icon}</div>
                  <div className="text-xl font-bold text-gray-800 text-center">{piece.name}</div>
                  <div className="text-sm text-gray-600 leading-relaxed text-center">{piece.description}</div>
                  {piece.ability && (
                    <div className="bg-indigo-50 p-2 rounded-lg text-sm text-indigo-600 font-semibold text-center">
                      💫 {piece.ability}
                    </div>
                  )}
                  <div className="flex justify-around py-3 bg-black/5 rounded-lg gap-2">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-xs text-gray-600 uppercase font-semibold">Possuídas:</span>
                      <span className="text-xl font-bold text-gray-800">{owned}</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-xs text-gray-600 uppercase font-semibold">No deck:</span>
                      <span className="text-xl font-bold text-gray-800">{inDeck}</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-xs text-gray-600 uppercase font-semibold">Disponíveis:</span>
                      <span className={`text-xl font-bold ${available === 0 ? 'text-red-500' : 'text-gray-800'}`}>
                        {available}
                      </span>
                    </div>
                  </div>
                  <button
                    className={`w-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-none rounded-lg py-3 px-4 text-base font-semibold cursor-pointer transition-all mt-auto hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(102,126,234,0.4)] ${available === 0 ? 'bg-gray-400 cursor-not-allowed opacity-60' : ''}`}
                    onClick={() => addToDeck(piece)}
                    disabled={available === 0}
                  >
                    {available === 0 ? 'Sem estoque' : '+ Adicionar ao Deck'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
