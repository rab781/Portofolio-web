import React from 'react';
import { render, screen, within } from '@testing-library/react';
import Experience from '../Experience';

describe('Experience', () => {
  const originalMatchMedia = window.matchMedia;

  beforeEach(() => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: false }) as unknown as typeof window.matchMedia;
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  it('tells the roles in order, from the oldest to the current ones', () => {
    render(<Experience />);

    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items.map((item) => within(item).getByText(/ - (Dec 2024|Present)$/).textContent)).toEqual([
      'Jan 2024 - Dec 2024',
      'Jan 2024 - Dec 2024',
      'Jan 2025 - Present',
      'Dec 2025 - Present',
    ]);
  });

  it('keeps the drawings out of the accessibility tree and gives the path one stop per role', () => {
    const { container } = render(<Experience />);

    expect(container.querySelectorAll('[data-stop]')).toHaveLength(4);
    container.querySelectorAll('svg').forEach((svg) => expect(svg).toHaveAttribute('aria-hidden', 'true'));
  });
});
