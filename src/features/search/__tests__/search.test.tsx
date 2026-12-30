import { fireEvent, screen } from '@testing-library/react-native';

import { cities } from '@/data/mock/cities';
import { useSettingsStore } from '@/store';
import { renderApp } from '@/test';

import { foldText, searchItems } from '../engine';

const ITEMS = [
  { names: ['Yeni Roma', 'new-rome'], places: ['Lazio'] },
  { names: ['Roma', 'rome'], places: ['Lazio', 'İtalya', 'Italy'] },
  { names: ['Iğdır'], places: ['Türkiye', 'Turkey'] },
];
const find = (text: string) =>
  searchItems(ITEMS, text, (item) => item).map(({ names }) => names[0]);

describe('searchItems', () => {
  it('ignores case, accents and Turkish letters', () => {
    expect(foldText('  İSTANBUL ')).toBe('istanbul');
    expect(find('IGDIR')).toEqual(['Iğdır']);
    expect(find('ığdır')).toEqual(['Iğdır']);
  });

  it('puts names that begin so first, and also searches places', () => {
    expect(find('rom')).toEqual(['Roma', 'Yeni Roma']);
    expect(find('oma')).toEqual(['Yeni Roma', 'Roma']);
    expect(find('italy')).toEqual(['Roma']);
    expect(find('roma italya')).toEqual(['Roma']);
    expect(find('oslo')).toEqual([]);
    expect(find(' ')).toHaveLength(ITEMS.length);
  });
});

describe('search screen', () => {
  beforeEach(() => useSettingsStore.setState({ hasSeenOnboarding: true }));

  it('opens from the home screen and finds a city by its name in either language', async () => {
    await renderApp('/');
    await fireEvent.press(screen.getByTestId('home-search'));
    expect(screen).toHavePathname('/search');
    expect(await screen.findByText(`${cities.length} şehir`)).toBeOnTheScreen();

    await fireEvent.changeText(screen.getByTestId('search-input'), 'florence');
    expect(screen.getAllByTestId(/^search-city-/)).toHaveLength(1);
    await fireEvent.press(screen.getByTestId('search-city-florence'));
    expect(screen).toHavePathname('/city/florence');
  });

  it('finds the cities of a country, says when there is none and can be cleared', async () => {
    await renderApp('/search');
    await screen.findByTestId('search-results');
    await fireEvent.changeText(screen.getByTestId('search-input'), 'japonya');
    expect(screen.getByTestId('search-city-osaka')).toBeOnTheScreen();
    expect(screen.queryByTestId('search-city-rome')).toBeNull();

    await fireEvent.changeText(screen.getByTestId('search-input'), 'zzz');
    expect(screen.getByText('Böyle bir şehir bulamadık')).toBeOnTheScreen();
    await fireEvent.press(screen.getByTestId('search-clear'));
    expect(screen.getByText(`${cities.length} şehir`)).toBeOnTheScreen();
  });
});
