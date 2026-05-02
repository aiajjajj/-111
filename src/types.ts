export type Section = 'dashboard' | 'characters' | 'vocabulary' | 'journey' | 'quiz' | 'shop';

export interface Character {
  name: string;
  description: string;
  icon: string;
  color: string;
  funFact: string;
}

export interface VocabularyItem {
  word: string;
  meaning: string;
}

export interface QuizQuestion {
  id: number;
  subject: string;
  question: string;
  options: string[];
  answer: number | number[];
  isMultiple?: boolean;
  explanation: string;
}

export interface Reward {
  id: string;
  name: string;
  cost: number;
  icon: string;
  description: string;
}

export interface ChapterNote {
  title: string;
  content: string;
  lesson: string;
}
