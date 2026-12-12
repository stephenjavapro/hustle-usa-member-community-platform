import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  ColorModeContext,
  ColorModeProvider,
} from '../../providers/ColorModeProvider';
import type { Theme } from '../../types/theme';

import { ColorModeSelector } from './ColorModeSelector';

const options: { label: string; value: Theme }[] = [
  { label: 'Light', value: 'light' },
  { label: 'System', value: 'system' },
  { label: 'Dark', value: 'dark' },
];

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

function renderSelector(currentTheme: Theme, isInitialized = true) {
  const setTheme = vi.fn<(theme: Theme) => void>();

  const view = render(
    <ColorModeContext.Provider
      value={{ currentTheme, resolvedTheme: 'light', isInitialized, setTheme }}
    >
      <ColorModeSelector />
    </ColorModeContext.Provider>,
  );

  return { setTheme, ...view };
}

describe('ColorModeSelector', () => {
  it('does not expose a selected option before the preference is initialized', () => {
    const { container } = renderSelector('system', false);

    const fieldset = container.querySelector('fieldset');
    const radios = container.querySelectorAll<HTMLInputElement>(
      'input[type="radio"]',
    );

    expect(fieldset).toHaveProperty('disabled', true);
    expect(fieldset?.getAttribute('aria-hidden')).toBe('true');
    expect([...radios].some((radio) => radio.checked)).toBe(false);
    expect(
      screen.queryByRole('group', { name: 'Color mode' }),
    ).toBeNull();
  });

  it('renders an accessible radio group with the current mode selected', () => {
    renderSelector('system');

    const group = screen.getByRole('group', { name: 'Color mode' });
    const radios = within(group).getAllByRole('radio');

    expect(radios).toHaveLength(3);
    for (const { label, value } of options) {
      expect(
        within(group).getByRole('radio', { name: label }),
      ).toHaveProperty('value', value);
    }
    expect(
      within(group).getByRole('radio', { name: 'System' }),
    ).toHaveProperty('checked', true);
  });

  it('restores the saved mode before revealing the selector', async () => {
    localStorage.setItem('colorMode', 'dark');
    vi.stubGlobal(
      'matchMedia',
      vi.fn((media: string) => ({
        matches: false,
        media,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );

    render(
      <ColorModeProvider>
        <ColorModeSelector />
      </ColorModeProvider>,
    );

    const group = await screen.findByRole('group', { name: 'Color mode' });
    expect(
      within(group).getByRole('radio', { name: 'Dark' }),
    ).toHaveProperty('checked', true);
  });

  it.each(options)('selecting $label requests the $value mode', ({
    label,
    value,
  }) => {
    const initialTheme = value === 'light' ? 'dark' : 'light';
    const { setTheme } = renderSelector(initialTheme);

    fireEvent.click(screen.getByRole('radio', { name: label }));

    expect(setTheme).toHaveBeenCalledTimes(1);
    expect(setTheme).toHaveBeenCalledWith(value);
  });
});
