import { createContext, useContext } from 'react';

export type SurfaceTheme = 'dark' | 'sky';

export const SurfaceThemeContext = createContext<SurfaceTheme>('dark');

export function useSurfaceTheme(): SurfaceTheme {
  return useContext(SurfaceThemeContext);
}
