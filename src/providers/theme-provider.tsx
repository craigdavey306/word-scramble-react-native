import React from 'react';
import { useColorScheme } from 'react-native';
import { ThemeContext } from '../contexts';
import { darkTheme, lightTheme } from '../theme';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useColorScheme() === 'dark' ? darkTheme : lightTheme;
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}
