import { render, fireEvent, createEvent, screen, act } from '@testing-library/react';
import MagneticPortrait from '../MagneticPortrait';

const mockRect = {
    width: 400,
    height: 500,
    top: 100,
    left: 100,
    bottom: 600,
    right: 500,
    x: 100,
    y: 100,
    toJSON: () => {}
};

describe('MagneticPortrait', () => {
    it('renders without crashing', () => {
        render(<MagneticPortrait />);
        const img = screen.getByRole('img', { name: /Raihan Rabbani/i });
        expect(img).toBeInTheDocument();
    });

    it('optimizes getBoundingClientRect calls', () => {
        render(<MagneticPortrait />);
        const wrapper = screen.getByTestId('portrait-stage');

        const spy = jest.spyOn(wrapper, 'getBoundingClientRect').mockReturnValue(mockRect);

        // 1. Mouse Enter - should trigger calculation
        fireEvent.mouseEnter(wrapper);
        expect(spy).toHaveBeenCalledTimes(1);

        // 2. Mouse Move - should NOT trigger calculation again (uses cached rect)
        fireEvent.mouseMove(wrapper, { clientX: 150, clientY: 150, pageX: 150, pageY: 150 });
        expect(spy).toHaveBeenCalledTimes(1); // Still 1

        // 3. Another Move
        fireEvent.mouseMove(wrapper, { clientX: 160, clientY: 160, pageX: 160, pageY: 160 });
        expect(spy).toHaveBeenCalledTimes(1); // Still 1

        // 4. Resize - should invalidate cache
        fireEvent(window, new Event('resize'));

        // 5. Mouse Move after resize - should trigger calculation again
        fireEvent.mouseMove(wrapper, { clientX: 170, clientY: 170, pageX: 170, pageY: 170 });
        expect(spy).toHaveBeenCalledTimes(2); // Increased to 2

        spy.mockRestore();
    });

    it('hands the pointer position to the tilt as CSS variables and resets them on leave', () => {
        render(<MagneticPortrait />);
        const wrapper = screen.getByTestId('portrait-stage');
        const tilt = wrapper.firstChild as HTMLElement;

        jest.spyOn(wrapper, 'getBoundingClientRect').mockReturnValue(mockRect);
        const frameSpy = jest.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
            callback(0);
            return 1;
        });

        fireEvent.mouseEnter(wrapper);
        // Right edge, vertical middle: x is +0.5 and y is 0
        fireEvent.mouseMove(wrapper, { clientX: 500, clientY: 350, pageX: 500, pageY: 350 });
        expect(tilt.style.getPropertyValue('--tilt-x')).toBe('0.500');
        expect(tilt.style.getPropertyValue('--tilt-y')).toBe('0.000');

        fireEvent.mouseLeave(wrapper);
        expect(tilt.style.getPropertyValue('--tilt-x')).toBe('0.000');
        expect(tilt.style.getPropertyValue('--tilt-y')).toBe('0.000');

        frameSpy.mockRestore();
    });
});

describe('MagneticPortrait photo rotation', () => {
    let setInView: (visible: boolean) => void;

    const shownPhoto = () => screen.getByRole('img', { name: 'Raihan Rabbani' }).getAttribute('src');
    const wait = (ms: number) => act(() => { jest.advanceTimersByTime(ms); });
    const preferReducedMotion = (matches: boolean) => {
        window.matchMedia = jest.fn().mockReturnValue({
            matches,
            addEventListener: jest.fn(),
            removeEventListener: jest.fn(),
        });
    };

    beforeEach(() => {
        jest.useFakeTimers();
        preferReducedMotion(false);
        window.IntersectionObserver = jest.fn((callback) => {
            setInView = (isIntersecting) =>
                act(() => callback([{ isIntersecting }], {}));
            return { observe: jest.fn(), disconnect: jest.fn() };
        }) as unknown as typeof IntersectionObserver;
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('takes turns every four seconds, only while on screen', () => {
        render(<MagneticPortrait />);
        wait(10000);
        expect(shownPhoto()).toContain('laugh');

        setInView(true);
        wait(3999);
        expect(shownPhoto()).toContain('laugh');
        wait(1);
        expect(shownPhoto()).toContain('relaxed');
        wait(4000);
        expect(shownPhoto()).toContain('arms-crossed');
        wait(4000);
        expect(shownPhoto()).toContain('laugh');

        setInView(false);
        wait(10000);
        expect(shownPhoto()).toContain('laugh');
    });

    it('changes on a click of the portrait or a dot, and gives the new photo its full time', () => {
        render(<MagneticPortrait />);
        setInView(true);
        wait(3000);

        fireEvent.click(screen.getByRole('button', { name: 'Show another photo' }));
        expect(shownPhoto()).toContain('relaxed');
        wait(3999);
        expect(shownPhoto()).toContain('relaxed');

        const third = screen.getByRole('button', { name: /Show photo 3 of 3/ });
        fireEvent.click(third);
        expect(shownPhoto()).toContain('arms-crossed');
        expect(third).toHaveAttribute('aria-current', 'true');
    });

    it('does not let a click or tap keep focus, so it cannot stay paused', () => {
        render(<MagneticPortrait />);
        for (const button of screen.getAllByRole('button')) {
            // false means the default action, taking focus, was cancelled
            expect(fireEvent.mouseDown(button)).toBe(false);
        }
    });

    it('waits while a mouse is over it, but not after a tap', () => {
        render(<MagneticPortrait />);
        const stage = screen.getByTestId('portrait-stage');
        setInView(true);

        fireEvent.pointerEnter(stage);
        wait(10000);
        expect(shownPhoto()).toContain('laugh');
        fireEvent.pointerLeave(stage);
        wait(4000);
        expect(shownPhoto()).toContain('relaxed');

        const tap = createEvent.pointerOver(stage);
        Object.defineProperty(tap, 'pointerType', { value: 'touch' });
        fireEvent(stage, tap);
        wait(4000);
        expect(shownPhoto()).toContain('arms-crossed');
    });

    it('waits while keyboard focus is inside it', () => {
        render(<MagneticPortrait />);
        setInView(true);
        const portrait = screen.getByRole('button', { name: 'Show another photo' });

        act(() => portrait.focus());
        wait(10000);
        expect(shownPhoto()).toContain('laugh');

        // Moving on to another control of the portrait is still inside it
        act(() => screen.getByRole('button', { name: /Show photo 1 of 3/ }).focus());
        wait(10000);
        expect(shownPhoto()).toContain('laugh');

        act(() => (document.activeElement as HTMLElement).blur());
        wait(4000);
        expect(shownPhoto()).toContain('relaxed');
    });

    it('can be paused and started again', () => {
        render(<MagneticPortrait />);
        setInView(true);

        fireEvent.click(screen.getByRole('button', { name: 'Pause photo rotation' }));
        wait(10000);
        expect(shownPhoto()).toContain('laugh');

        fireEvent.click(screen.getByRole('button', { name: 'Play photo rotation' }));
        wait(4000);
        expect(shownPhoto()).toContain('relaxed');
    });

    it('stays still for visitors who prefer reduced motion, and offers no pause button', () => {
        preferReducedMotion(true);
        render(<MagneticPortrait />);
        setInView(true);
        wait(10000);

        expect(shownPhoto()).toContain('laugh');
        expect(screen.queryByRole('button', { name: /photo rotation/ })).not.toBeInTheDocument();
    });
});
