import React from 'react';

export type CharacterType = 'alice' | 'oscar' | 'neutro' | 'personalizado';

export interface GameCharacter {
  type: CharacterType;
  name: string;
  age: number;
  condition: string; // Type/location of pain
  story: string;
  initialPain: number;
  avatar: string;
}

export type DomainId = 
  | 'aceitacao' 
  | 'ansiedade' 
  | 'atitudes' 
  | 'catastrofismo' 
  | 'cinesiofobia' 
  | 'conhecimento';

export interface Domain {
  id: DomainId;
  name: string;
  description: string;
  color: string;
  icon?: React.ReactNode;
  count?: number;
}

export interface BoardCard {
  id: string;
  dominio: DomainId;
  afirmativa: string;
  gabarito: 'Verdadeiro' | 'Falso';
  valor: number;
  explicacaoEducativa: string;
  referenciaOpcional?: string;
  ativa: boolean;
  ordemOpcional?: number;
  category?: string;
}

export type Question = BoardCard;
export type Character = GameCharacter;

export type Carta = {
  id: string;
  dominio: "Aceitação";
  afirmativa: string;
  gabarito: "Verdadeiro" | "Falso";
  valor: 1 | 2;
};

export type CartaAnsiedade = {
  id: string;
  dominio: "Ansiedade";
  afirmativa: string;
  gabarito: "Verdadeiro" | "Falso";
  valor: 1 | 2;
};

export type CartaAtitudes = {
  id: string;
  dominio: "Atitudes";
  afirmativa: string;
  gabarito: "Verdadeiro" | "Falso";
  valor: 1 | 2 | 3;
};

export type CartaCatastrofismo = {
  id: string;
  dominio: "Catastrofismo";
  afirmativa: string;
  gabarito: "Verdadeiro" | "Falso";
  valor: 1 | 2;
};

export type CartaNeurofisiologia = {
  id: string;
  dominio: "Neurofisiologia da dor";
  afirmativa: string;
  gabarito: "Verdadeiro" | "Falso";
  valor: 1 | 2 | 3;
};

export type GameMode = 'individual' | 'multiplayer-individual' | 'multiplayer-collaborative';

export interface PlayerHistoryEntry {
  questionId: string;
  category: string;
  cardText: string;
  answerChosen: boolean;
  isCorrect: boolean;
  explanation: string;
  oldPain: number;
  newPain: number;
}

export interface Player {
  id: string;
  name: string;
  avatar: string; // URL or emoji/icon
  color: string; // Tailwind class
  painLevel: number; // 0 to 10
  correctCount: number;
  incorrectCount: number;
  history: PlayerHistoryEntry[];
}

export type ViewState = 
  | 'home' 
  | 'setup' 
  | 'intro-story'
  | 'game' 
  | 'results'
  | 'how-to-play'
  | 'manage-cards';

export interface GameSettings {
  mode: GameMode;
  character: GameCharacter;
  selectedDomains: DomainId[];
  shuffleCards: boolean;
  textToSpeech: boolean;
  soundEnabled: boolean;
  animationsEnabled: boolean;
  startingPain: number;
}

export interface GameHistoryLog {
  playerId: string;
  playerName: string;
  cardText: string;
  category: string;
  isCorrect: boolean;
  change: number; // negative if reduced pain, positive if increased
  oldPain: number;
  newPain: number;
}

export interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  currentCard: BoardCard | null;
  answered: boolean;
  selectedAnswer: boolean | null;
  isCorrect: boolean | null;
  usedCardIds: string[];
  deck: BoardCard[];
  winner: Player | null; // In collaborative, it might represent the group
  history: GameHistoryLog[];
  isEditingExplanation: boolean;
  editedExplanation: string;
  collaborativePainLevel: number; // Single score used in collaborative mode
}
