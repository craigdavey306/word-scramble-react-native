import {
  BorderConstants,
  SpacingConstants,
  TypographyConstants,
} from './tokens';
import { darkPalette, lightPalette, type Palette } from './palette';

const base = {
  border: BorderConstants,
  spacing: SpacingConstants,
  typography: TypographyConstants,
};

export type Theme = typeof base & { colors: Palette };

export const lightTheme: Theme = { ...base, colors: lightPalette };
export const darkTheme: Theme = { ...base, colors: darkPalette };
