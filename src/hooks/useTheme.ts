import { useContext } from 'react';
import { ThemeContext } from '../contexts';
import { type Theme } from '../theme';

export function useTheme(): Theme {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
}
