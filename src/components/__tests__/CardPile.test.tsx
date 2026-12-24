import React from 'react';
import { act, render, screen } from '@testing-library/react';
import CardPile from '../CardPile';

describe('CardPile', () => {
  const original = global.ResizeObserver;
  let notify: () => void;
  const observe = jest.fn();
  const disconnect = jest.fn();

  beforeEach(() => {
    observe.mockClear();
    disconnect.mockClear();
    global.ResizeObserver = class {
      constructor(callback: () => void) {
        notify = callback;
      }
      observe = observe;
      unobserve = jest.fn();
      disconnect = disconnect;
    } as unknown as typeof ResizeObserver;
  });

  afterEach(() => {
    global.ResizeObserver = original;
  });

  const setHeight = (testId: string, height: number) =>
    Object.defineProperty(screen.getByTestId(testId), 'offsetHeight', { configurable: true, value: height });

  it('shares the height of the tallest card and follows it when it changes', () => {
    const { unmount } = render(
      <CardPile count={2}>
        <li><div data-testid="short">Short</div></li>
        <li><div data-testid="tall">Tall</div></li>
      </CardPile>
    );
    const list = screen.getByRole('list');
    expect(list.style.getPropertyValue('--n')).toBe('2');
    // Until the cards are measured the CSS keeps them as a plain list
    expect(list.style.getPropertyValue('--card-h')).toBe('');
    expect(observe).toHaveBeenCalledTimes(2);

    setHeight('short', 400);
    setHeight('tall', 520);
    act(() => notify());
    expect(list.style.getPropertyValue('--card-h')).toBe('520px');

    setHeight('tall', 380);
    act(() => notify());
    expect(list.style.getPropertyValue('--card-h')).toBe('400px');

    unmount();
    expect(disconnect).toHaveBeenCalledTimes(1);
  });
});
