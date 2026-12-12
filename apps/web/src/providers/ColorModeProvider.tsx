'use client';

import {
  createContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { isTheme, type ResolvedTheme, type Theme } from '../types/theme';

export interface ColorModeContextValue {
  currentTheme: Theme;
  resolvedTheme: ResolvedTheme;
  isInitialized: boolean;
  setTheme: (theme: Theme) => void;
}

export const ColorModeContext = createContext<ColorModeContextValue | null>(
  null,
);

interface ColorModeProviderProps {
  children: ReactNode;
  defaultTheme?: Theme;
}

export function ColorModeProvider({
  children,
  defaultTheme = 'system',
}: ColorModeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<Theme>(defaultTheme);
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>('light');
  const [isInitialized, setIsInitialized] = useState(false);
  const isMounted = useRef(false);

  useEffect(() => {
    const storedColorMode = localStorage.getItem('colorMode');
    if (isTheme(storedColorMode)) {
      setCurrentTheme(storedColorMode);
    }

    const dataTheme = document.documentElement.getAttribute(
      'data-theme',
    ) as ResolvedTheme | null;
    if (dataTheme) setResolvedTheme(dataTheme);
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }

    const resolved: ResolvedTheme =
      currentTheme === 'system'
        ? window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        : currentTheme;
    setResolvedTheme(resolved);
    document.documentElement.setAttribute('data-theme', resolved);
  }, [currentTheme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (event: MediaQueryListEvent) => {
      const storedColorMode = localStorage.getItem('colorMode');
      if (!storedColorMode || storedColorMode === 'system') {
        const resolved: ResolvedTheme = event.matches ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', resolved);
        setResolvedTheme(resolved);
        setCurrentTheme('system');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  function setTheme(theme: Theme) {
    if (theme === 'system') {
      localStorage.removeItem('colorMode');
      setCurrentTheme('system');
    } else {
      localStorage.setItem('colorMode', theme);
      setCurrentTheme(theme);
    }
  }

  return (
    <ColorModeContext.Provider
      value={{ currentTheme, resolvedTheme, isInitialized, setTheme }}
    >
      {children}
    </ColorModeContext.Provider>
  );
}
