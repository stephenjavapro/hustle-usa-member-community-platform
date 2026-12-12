'use client';

import { Logo } from '../../components/logo/Logo';
import { ColorModeSelector } from '../color-mode-selector/ColorModeSelector';
import { useScrolled } from '../../hooks/useScrolled';
import { useColorMode } from '../../hooks/useColorMode';

import styles from './PublichHeader.module.scss';

export const PublicHeader = () => {
  const { resolvedTheme } = useColorMode();
  const isScrolled = useScrolled(8);
  const logoVariant =
    resolvedTheme === 'dark' ? 'white-lettering' : 'black-lettering';

  return (
    <header className={`${styles.header} ${isScrolled && styles.scrolled}`}>
      <Logo variant={logoVariant} className={styles.logo} />
      <span className={styles.appName}>
        Hustle USA Member Community Platform
      </span>
      <ColorModeSelector />
    </header>
  );
};
