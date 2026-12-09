import { ColorConstants, black, transparent, white } from './tokens';

const { Gray, Red } = ColorConstants;

export interface Palette {
  background: string;
  border: string;
  error: string;
  label: string;
  text: string;
  transparent: string;
  card: {
    background: string;
  };
}

export const lightPalette: Palette = {
  background: Gray.grade5,
  border: Gray.grade80,
  error: Red.grade70,
  label: Gray.grade80,
  text: black,
  transparent,
  card: {
    background: white,
  },
};

export const darkPalette: Palette = {
  background: Gray.grade90,
  border: Gray.grade5,
  error: Red.grade10,
  label: Gray.grade10,
  text: white,
  transparent,
  card: {
    background: Gray.grade70,
  },
};
