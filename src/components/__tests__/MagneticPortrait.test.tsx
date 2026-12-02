import { render, fireEvent, screen } from '@testing-library/react';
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
        const { container } = render(<MagneticPortrait />);
        const wrapper = container.firstChild as HTMLElement;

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
        const { container } = render(<MagneticPortrait />);
        const wrapper = container.firstChild as HTMLElement;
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
