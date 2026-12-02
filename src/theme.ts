import { createTheme } from '@mui/material/styles';

export const themes = {
  dark: createTheme({ palette: { mode: 'dark' } }),
  light: createTheme({ palette: { mode: 'light' } }),
};

export type ThemeMode = keyof typeof themes;
