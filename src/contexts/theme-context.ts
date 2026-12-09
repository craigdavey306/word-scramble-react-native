import { createContext } from 'react';
import { lightTheme, type Theme } from '../theme';

export const ThemeContext = createContext<Theme>(lightTheme);
