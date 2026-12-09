import React, { useCallback, useMemo, useState } from 'react';
import {
  WordScrambleContext,
  type WordScrambleContextValue,
} from '../contexts';
import customWords from '../../assets/words.json';

function getRandomWord(): string {
  return customWords[Math.floor(Math.random() * customWords.length)];
}

export const WordScrambleProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [wordList, setWordList] = useState<string[]>([]);
  const [uniqueWords, setUniqueWords] = useState<Set<string>>(new Set());

  const isDuplicateWord = useCallback(
    (word: string): boolean => {
      return uniqueWords.has(word);
    },
    [uniqueWords],
  );

  const isValidWord = useCallback(
    (word: string): boolean => {
      return !isDuplicateWord(word);
    },
    [isDuplicateWord],
  );

  const updateWordList = useCallback(
    (word: string): void => {
      if (!isValidWord(word)) return;
      setWordList((prev) => [word, ...prev]);
      setUniqueWords((prev) => prev.add(word));
    },
    [isValidWord],
  );

  const randomWord = useMemo<string>(() => {
    let word = getRandomWord();

    while (uniqueWords.has(word)) {
      word = getRandomWord();
    }

    return word;
  }, [uniqueWords]);

  const value = useMemo<WordScrambleContextValue>(() => {
    return {
      randomWord,
      wordList,
      isDuplicateWord,
      isValidWord,
      updateWordList,
    };
  }, [randomWord, wordList, isValidWord, updateWordList, isDuplicateWord]);

  return <WordScrambleContext value={value}>{children}</WordScrambleContext>;
};
