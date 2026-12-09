import { createContext } from 'react';

export interface WordScrambleContextValue {
  randomWord: string;
  wordList: readonly string[];
  isDuplicateWord: (word: string) => boolean;
  isValidWord: (word: string) => boolean;
  updateWordList: (word: string) => void;
}

export const WordScrambleContext =
  createContext<WordScrambleContextValue | null>(null);
