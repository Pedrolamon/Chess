import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import type { PlayerData } from '../types/pieces'
import { SPECIAL_PIECES } from '../types/pieces'

import chessBattle from "../assets/chess-battle.png"


export function HomePage() {
  const navigate = useNavigate()

  const [playerData] = useState<PlayerData>(() => {
    const saved = localStorage.getItem('playerData')
    if (saved) return JSON.parse(saved)

    return {
      points: 1000,
      ownedPieces: SPECIAL_PIECES.slice(0, 6),
      currentDeck: {
        pieces: [],
        maxSize: 16
      }
    }
  })

  useEffect(() => {
    localStorage.setItem('playerData', JSON.stringify(playerData))
  }, [playerData])

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-slate-800 to-slate-900 text-white flex justify-center">
<div className='max-w-[480px] bg-slate-800 rounded-2xl'>
      {/* ===== HEADER / LOGO ===== */}
      <header className="pt-10 text-center">
        <h1 className="text-6xl font-black flex justify-center items-center gap-2">
          <span>♔</span>
          <span>Chess</span>
          <span className="text-yellow-400">Custom</span>
        </h1>
        <p className="text-lg text-white/80 mt-2">
          Monte seu deck e domine o tabuleiro
        </p>
      </header>

      {/* ===== HERO ART ===== */}
      <section className="mt-10 flex justify-center">
        <div className="w-[90%] max-w-4xl rounded-3xl overflow-hidden shadow-2xl bg-linear-to-br from-slate-700 to-slate-900">
          <img
            src={chessBattle}
            alt="Chess Battle"
            className="w-full h-[260px] object-cover opacity-90"
          />
        </div>
      </section>

      {/* ===== HUD ===== */}
      <section className="mt-6 flex justify-center gap-4">
        <div className="bg-slate-800 px-6 py-4 rounded-2xl flex items-center gap-3 shadow-lg">
          <span className="text-3xl">💰</span>
          <div>
            <p className="text-xs uppercase opacity-70">Pontos</p>
            <p className="text-2xl font-bold">{playerData.points}</p>
          </div>
        </div>

        <div className="bg-slate-800 px-6 py-4 rounded-2xl flex items-center gap-3 shadow-lg">
          <span className="text-3xl">🎴</span>
          <div>
            <p className="text-xs uppercase opacity-70">Deck</p>
            <p className="text-2xl font-bold">
              {playerData.currentDeck.pieces.length}/{playerData.currentDeck.maxSize}
            </p>
          </div>
        </div>
      </section>

      {/* ===== MAIN ACTIONS ===== */}
      <nav className="mt-10 flex flex-col items-center gap-4">
        <button
          onClick={() => navigate('/game')}
          className="w-[90%] max-w-md bg-blue-600 hover:bg-blue-500 text-white text-xl font-bold py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition"
        >
          ▶️ Jogo Clássico
        </button>

        <button
          onClick={() => navigate('/newgame')}
          className="w-[90%] max-w-md bg-blue-600 hover:bg-blue-500 text-white text-xl font-bold py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition"
        >
          ▶️ New game
        </button>

        <button
          onClick={() => navigate('/deck')}
          className="w-[90%] max-w-md bg-green-600 hover:bg-green-500 text-white text-xl font-bold py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition"
        >
          🎴 Meu Deck
        </button>

        <button
          onClick={() => navigate('/shop')}
          className="w-[90%] max-w-md bg-purple-600 hover:bg-purple-500 text-white text-xl font-bold py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition"
        >
          🛒 Loja
        </button>
      </nav>

      {/* ===== SPECIAL PIECES ===== */}
      <section className="mt-14 px-6 pb-16">
        <h2 className="text-center text-3xl font-bold mb-8">
          Peças Especiais
        </h2>

        <div className="flex justify-center gap-6 flex-wrap">
          {SPECIAL_PIECES.slice(0, 4).map(piece => (
            <div
              key={piece.id}
              className="w-40 bg-slate-800 rounded-2xl p-4 text-center shadow-lg hover:scale-105 transition"
            >
              <div className="text-5xl mb-3">♟️</div>
              <p className="font-bold">{piece.name}</p>
              <p className="text-xs opacity-60 uppercase mt-1">
                {piece.rarity}
              </p>
            </div>
          ))}
        </div>
      </section>
      </div>
    </div>
  )
}
