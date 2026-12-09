import { useContext } from 'react';
import {
  WordScrambleContext,
  type WordScrambleContextValue,
} from '../contexts';

export function useWordScramble(): WordScrambleContextValue {
  const context = useContext(WordScrambleContext);
  if (!context) {
    throw new Error(
      'useWordScramble must be used within a WordScrambleProvider',
    );
  }

  return context;
}
