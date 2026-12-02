import { render, act, screen, fireEvent } from '@testing-library/react';
import Navigation from '../Navigation';

// Mock IntersectionObserver
let observerCallback: (entries: Partial<IntersectionObserverEntry>[]) => void;
const mockObserve = jest.fn();
const mockDisconnect = jest.fn();

const mockIntersectionObserver = jest.fn((cb) => {
  observerCallback = cb;
  return {
    observe: mockObserve,
    unobserve: jest.fn(),
    disconnect: mockDisconnect,
  };
});
// eslint-disable-next-line @typescript-eslint/no-explicit-any
window.IntersectionObserver = mockIntersectionObserver as any;

function setScrollY(value: number) {
  Object.defineProperty(window, 'scrollY', { value, configurable: true, writable: true });
  window.dispatchEvent(new Event('scroll'));
}

describe('Navigation', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true });

    // Mock requestAnimationFrame to run immediately
    jest.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      cb(0);
      return 0;
    });

    // Mock getElementById to return dummy elements
    jest.spyOn(document, 'getElementById').mockImplementation((id) => {
      const el = document.createElement('div');
      el.id = id;
      return el;
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('updates active section via IntersectionObserver', () => {
    render(<Navigation />);

    // Check that we are observing sections
    expect(mockObserve).toHaveBeenCalled();

    // Simulate 'about' section intersection
    act(() => {
      if (observerCallback) {
        observerCallback([
          { target: { id: 'about' } as Element, isIntersecting: true },
          { target: { id: 'home' } as Element, isIntersecting: false }
        ]);
      }
    });

    // Check if 'about' link is active
    const aboutLink = screen.getByRole('link', { name: /About/i });
    expect(aboutLink).toHaveAttribute('aria-current', 'true');

    // Check if 'home' link is inactive
    // Use getByText to specifically target the text link "Home" and not the logo link, whose name is "RAB. Home"
    const homeLink = screen.getByText('Home');
    expect(homeLink).not.toHaveAttribute('aria-current');
  });

  it('shrinks the bar once the page is scrolled past 20px', () => {
    render(<Navigation />);

    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass('py-4');

    act(() => {
      setScrollY(50);
    });
    expect(nav).toHaveClass('py-3');

    act(() => {
      setScrollY(0);
    });
    expect(nav).toHaveClass('py-4');
  });

  it('names the logo link with its visible text', () => {
    render(<Navigation />);

    // Speech-input users say what they see, so the name must contain "RAB."
    expect(screen.getByRole('link', { name: /RAB\./ })).toHaveAttribute('href', '#home');
  });

  it('hands focus back to the menu button when Escape closes the menu', () => {
    render(<Navigation />);

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    const aboutLinks = screen.getAllByRole('link', { name: 'About' });
    const menuLink = aboutLinks[aboutLinks.length - 1];
    menuLink.focus();
    expect(menuLink).toHaveFocus();

    fireEvent.keyDown(window, { key: 'Escape' });

    expect(screen.getByRole('button', { name: /open menu/i })).toHaveFocus();
  });
});
