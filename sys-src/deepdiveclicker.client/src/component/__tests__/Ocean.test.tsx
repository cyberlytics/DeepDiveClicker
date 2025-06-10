import { render, screen } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import '@testing-library/jest-dom';
import Ocean from '../Ocean';

// Ensure Math.random etc. use the mocks you defined in setup

describe('Ocean component', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders children without crashing', () => {
        render(
            <Ocean>
                <div data-testid="child">hello</div>
            </Ocean>
        );
        expect(screen.getByTestId('child')).toBeInTheDocument();
    });

    it('applies correct height when depth is set to 5', () => {
        render(<Ocean />);
        act(() => {
            window.setOceanDepth(5);
        });
        const oceanDiv = document.querySelector('.ocean') as HTMLElement;
        expect(oceanDiv).toHaveStyle({ height: '10000px' });
    });

    it('clamps depth above 5 to 5', () => {
        render(<Ocean />);
        act(() => {
            window.setOceanDepth(10);
        });
        const oceanDiv = document.querySelector('.ocean') as HTMLElement;
        expect(oceanDiv).toHaveStyle({ height: '10000px' });
    });

    it('exposes getOceanDepth returning current depth', () => {
        render(<Ocean />);
        act(() => {
            window.setOceanDepth(3);
        });
        expect(window.getOceanDepth()).toBe(3);
    });

    it('starts interval to generate bubbles and clears it on unmount', () => {
        // Provide a deterministic interval id so we can assert clearInterval
        (global.setInterval as jest.Mock).mockReturnValue(123);

        const { unmount } = render(<Ocean />);

        // The component should set up an interval every 800 ms
        expect(setInterval).toHaveBeenCalledWith(expect.any(Function), 800);

        // Run the stored callback once to simulate 1 tick
        const intervalCallback = (setInterval as jest.Mock).mock.calls[0][0] as () => void;
        act(() => {
            intervalCallback();
        });

        // After one tick, one bubble should be in the DOM
        expect(document.querySelectorAll('.bubble').length).toBe(1);

        unmount();

        // Make sure the cleanup was done
        expect(clearInterval).toHaveBeenCalledWith(123);
    });
});
