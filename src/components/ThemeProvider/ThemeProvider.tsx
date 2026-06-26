'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { hexToRgba, hexToRgbChannels, lighten, darken, getContrastYIQ } from '@/components/SafeDashboard/theme';

type Theme = 'dark' | 'light';
type BgStyle = 'plasma' | 'solid' | 'mesh' | 'dots' | 'grid' | 'aurora';

const DEFAULT_PRIMARY = '#6366f1';
const HEX_RE = /^#[0-9a-fA-F]{6}$/;

interface ThemeContextValue {
  theme: Theme;
  toggle: () => void;
  setTheme: (theme: Theme) => void;
  /** Live accent colour (hex). Drives the --primary CSS variables and any
   *  canvas/chart that can't read a CSS variable directly. */
  primaryColor: string;
  setPrimaryColor: (color: string) => void;
  bgStyle: BgStyle;
  setBgStyle: (style: BgStyle) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  toggle: () => {},
  setTheme: () => {},
  primaryColor: DEFAULT_PRIMARY,
  setPrimaryColor: () => {},
  bgStyle: 'plasma',
  setBgStyle: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [primaryColor, setPrimaryColor] = useState<string>(DEFAULT_PRIMARY);
  const [bgStyle, setBgStyle] = useState<BgStyle>('plasma');

  // Hydrate persisted prefs on the client only (avoids SSR hydration mismatch).
  useEffect(() => {
    const stored = localStorage.getItem('theme') as Theme | null;
    if (stored === 'light' || stored === 'dark') {
      setTheme(stored);
    }
    const c = localStorage.getItem('safe-primary-color');
    if (c && HEX_RE.test(c)) setPrimaryColor(c);

    const bg = localStorage.getItem('safe-bg-style') as BgStyle | null;
    if (bg && ['plasma', 'solid', 'mesh', 'dots', 'grid', 'aurora'].includes(bg)) {
      setBgStyle(bg);
    }
  }, []);

  // Theme class drives every var(--*) token (see globals.css).
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Push the accent onto the document as CSS variables so every var(--primary) /
  // rgba(var(--primary-rgb), a) / var(--ring) consumer across the app recolours.
  // Hover shade is mode-aware: lighter on dark, darker on light.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary', primaryColor);
    root.style.setProperty('--primary-rgb', hexToRgbChannels(primaryColor));
    root.style.setProperty('--primary-fg', getContrastYIQ(primaryColor));
    root.style.setProperty('--primary-hover', theme === 'dark' ? lighten(primaryColor, 0.2) : darken(primaryColor, 0.15));
    root.style.setProperty('--primary-transparent', hexToRgba(primaryColor, 0.15));
    root.style.setProperty('--ring', primaryColor);
  }, [primaryColor, theme]);

  useEffect(() => {
    try { localStorage.setItem('safe-primary-color', primaryColor); } catch { /* ignore */ }
  }, [primaryColor]);

  const toggle = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    localStorage.setItem('safe-bg-style', bgStyle);
    document.documentElement.setAttribute('data-bg-style', bgStyle);
  }, [bgStyle]);

  return (
    <ThemeContext.Provider value={{ theme, toggle, setTheme, primaryColor, setPrimaryColor, bgStyle, setBgStyle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
