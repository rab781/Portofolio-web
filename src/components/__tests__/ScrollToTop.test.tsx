import { render, screen, fireEvent } from '@testing-library/react';
import ScrollToTop from '../ScrollToTop';

function scrollTo(value: number) {
  Object.defineProperty(window, 'scrollY', { value, configurable: true, writable: true });
  fireEvent.scroll(window);
}

describe('ScrollToTop', () => {
  const originalScrollTo = window.scrollTo;

  beforeAll(() => {
    Object.defineProperty(window, 'scrollTo', {
      value: jest.fn(),
      writable: true,
    });
  });

  beforeEach(() => {
    (window.scrollTo as jest.Mock).mockClear();
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true });
  });

  afterAll(() => {
    window.scrollTo = originalScrollTo;
  });

  it('is initially hidden from people and assistive technology', () => {
    render(<ScrollToTop />);

    // aria-hidden removes it from role queries, so it is found through its label instead
    expect(screen.queryByRole('button', { name: /scroll to top/i })).not.toBeInTheDocument();
    const button = screen.getByLabelText(/scroll to top/i);
    expect(button).toHaveAttribute('aria-hidden', 'true');
    expect(button).toHaveAttribute('tabindex', '-1');
  });

  it('becomes available after scrolling down', () => {
    render(<ScrollToTop />);

    scrollTo(600);

    const button = screen.getByRole('button', { name: /scroll to top/i });
    expect(button).toHaveAttribute('aria-hidden', 'false');
    expect(button).toHaveAttribute('tabindex', '0');
  });

  it('scrolls to top when clicked', () => {
    render(<ScrollToTop />);
    scrollTo(600);

    fireEvent.click(screen.getByRole('button', { name: /scroll to top/i }));

    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: 'smooth',
    });
  });

  it('is hidden again after scrolling back up', () => {
    render(<ScrollToTop />);
    scrollTo(600);
    expect(screen.getByRole('button', { name: /scroll to top/i })).toBeInTheDocument();

    scrollTo(0);

    expect(screen.queryByRole('button', { name: /scroll to top/i })).not.toBeInTheDocument();
  });
});
