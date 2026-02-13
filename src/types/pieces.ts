export type SpecialPieceType = 'estelhonatario' | 'tank' | 'king' | 'queen' | 'rook' | 'bishop' | 'knight' | 'pawn';

export interface SpecialPiece {
  id: string;
  name: string;
  type: SpecialPieceType;
  description: string;
  cost: number;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  ability?: string;
}

export interface PlayerDeck {
  pieces: SpecialPiece[];
  maxSize: number;
}

export interface PlayerData {
  points: number;
  ownedPieces: SpecialPiece[];
  currentDeck: PlayerDeck;
}

export const SPECIAL_PIECES: SpecialPiece[] = [
  {
    id: 'estelhonatario',
    name: 'Estelhonatário',
    type: 'estelhonatario',
    description: 'Rouba o direito de qualquer peça do adversário de realizar uma jogada com a peça que está 2 casas de distância deles',
    cost: 500,
    icon: '⭐',
    rarity: 'legendary',
    ability: 'Bloqueia movimentos de peças inimigas a 2 casas de distância'
  },
  {
    id: 'tank',
    name: 'Tank',
    type: 'tank',
    description: 'Não come ninguém, mas impede que passem pelo local. Nenhuma peça pode comê-la. Pode ser posicionada em qualquer local',
    cost: 300,
    icon: '🛡️',
    rarity: 'epic',
    ability: 'Bloqueia passagem e é imune a capturas'
  },
  {
    id: 'king',
    name: 'Rei',
    type: 'king',
    description: 'Peça principal do xadrez tradicional',
    cost: 0,
    icon: '♔',
    rarity: 'common',
  },
  {
    id: 'queen',
    name: 'Rainha',
    type: 'queen',
    description: 'Peça mais poderosa do xadrez tradicional',
    cost: 50,
    icon: '♕',
    rarity: 'common',
  },
  {
    id: 'rook',
    name: 'Torre',
    type: 'rook',
    description: 'Move em linhas retas',
    cost: 30,
    icon: '♖',
    rarity: 'common',
  },
  {
    id: 'bishop',
    name: 'Bispo',
    type: 'bishop',
    description: 'Move em diagonais',
    cost: 30,
    icon: '♗',
    rarity: 'common',
  },
  {
    id: 'knight',
    name: 'Cavalo',
    type: 'knight',
    description: 'Move em L',
    cost: 30,
    icon: '♘',
    rarity: 'common',
  },
  {
    id: 'pawn',
    name: 'Peão',
    type: 'pawn',
    description: 'Peça básica do xadrez',
    cost: 10,
    icon: '♙',
    rarity: 'common',
  },
];
