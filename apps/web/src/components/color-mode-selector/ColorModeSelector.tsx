import { useId } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

import { useColorMode } from '../../hooks/useColorMode';
import type { Theme } from '../../types/theme';

import styles from './ColorModeSelector.module.scss';

const options: { value: Theme; icon: typeof Sun; label: string }[] = [
  { value: 'light', icon: Sun, label: 'Light' },
  { value: 'system', icon: Monitor, label: 'System' },
  { value: 'dark', icon: Moon, label: 'Dark' },
];

export const ColorModeSelector = () => {
  const { currentTheme, setTheme, isInitialized } = useColorMode();
  const radioGroupName = useId();

  const activeIndex = isInitialized
    ? options.findIndex((option) => option.value === currentTheme)
    : -1;

  return (
    <fieldset
      className={styles.colorModeSelector}
      data-ready={isInitialized}
      aria-hidden={!isInitialized}
      disabled={!isInitialized}
    >
      <legend className={styles.visuallyHidden}>Color mode</legend>
      <div
        className={styles.slidingPill}
        aria-hidden="true"
        style={{ '--active-index': activeIndex } as React.CSSProperties}
      />
      {options.map(({ value, icon: Icon, label }) => (
        <label
          key={value}
          className={styles.colorModeButton}
          data-active={isInitialized && currentTheme === value}
        >
          <input
            className={styles.visuallyHidden}
            type="radio"
            name={radioGroupName}
            value={value}
            checked={isInitialized && currentTheme === value}
            onChange={() => setTheme(value)}
          />
          <Icon
            aria-hidden="true"
            focusable="false"
            strokeWidth={1.75}
            className={styles.colorModeIcon}
          />
          <span className={styles.visuallyHidden}>{label}</span>
        </label>
      ))}
    </fieldset>
  );
};