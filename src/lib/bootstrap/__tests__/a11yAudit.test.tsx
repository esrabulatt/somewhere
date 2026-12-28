import { screen, waitFor } from '@testing-library/react-native';

import { i18next } from '@/lib';
import { useFavoritesStore, useJourneyStore, useSelectionStore, useSettingsStore } from '@/store';
import { renderApp } from '@/test';

import type { RenderAppOptions } from '@/test';
import type { ReactTestRendererJSON } from 'react-test-renderer';

type Variant = { language: 'tr' | 'en'; theme: NonNullable<RenderAppOptions['theme']> };

const VARIANTS: Variant[] = [
  { language: 'tr', theme: 'light' },
  { language: 'en', theme: 'dark' },
];

const SCREENS = [
  '/onboarding',
  '/',
  '/preferences',
  '/explore',
  '/saved',
  '/journey',
  '/profile',
  '/sign-up',
  '/sign-in',
  '/forgot-password',
  '/city/kas',
  '/route/kas-slow-coast',
  '/experience/kas-kekova-kayak',
];

const INTERACTIVE_ROLES = ['button', 'tab', 'link', 'checkbox', 'switch'] as const;
/** A rendered string that looks like `section.key`: a translation that was not found. */
const RAW_KEY = /^[a-z][a-zA-Z]*(\.[a-zA-Z0-9-]+)+$/;

function collectText(
  node: ReactTestRendererJSON | ReactTestRendererJSON[] | string | null,
): string[] {
  if (node === null) {
    return [];
  }
  if (typeof node === 'string') {
    return [node];
  }
  if (Array.isArray(node)) {
    return node.flatMap(collectText);
  }
  return (node.children ?? []).flatMap(collectText);
}

function seedStores(url: string) {
  useSettingsStore.setState({ hasSeenOnboarding: url !== '/onboarding' });
  useSelectionStore.setState({ selectedVibes: ['sea', 'food'], preferences: {} });
  useJourneyStore.setState({ activeCityId: 'kas', drafts: {} });
  const { clearFavorites, toggleFavorite } = useFavoritesStore.getState();
  clearFavorites();
  toggleFavorite('city', 'kas');
  toggleFavorite('route', 'kas-slow-coast');
  toggleFavorite('experience', 'kas-kekova-kayak');
}

async function renderLoaded(url: string, theme: Variant['theme']) {
  await renderApp(url === '/onboarding' ? '/' : url, { theme });
  const loading = i18next.t('common.states.loading');
  await waitFor(() => expect(screen.queryAllByLabelText(loading)).toHaveLength(0));
}

afterEach(async () => {
  await i18next.changeLanguage('tr');
});

describe.each(VARIANTS)('accessibility audit ($language, $theme)', ({ language, theme }) => {
  beforeEach(async () => {
    await i18next.changeLanguage(language);
  });

  it.each(SCREENS)('%s names every control and shows no raw keys', async (url) => {
    seedStores(url);
    await renderLoaded(url, theme);

    const controls = INTERACTIVE_ROLES.flatMap((role) => screen.queryAllByRole(role));
    expect(controls.length).toBeGreaterThan(0);
    for (const control of controls) {
      expect(control).toHaveAccessibleName();
    }

    const texts = collectText(screen.toJSON());
    expect(texts.length).toBeGreaterThan(0);
    expect(texts.filter((text) => RAW_KEY.test(text.trim()))).toEqual([]);
  });
});
