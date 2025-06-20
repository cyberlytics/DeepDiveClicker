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

    it.each([
        [1, '2000px'],
        [2, '4000px'],
        [3, '6000px'],
        [4, '8000px'],
        [5, '10000px'],
    ])('applies correct height when depth is set to %i', (depth, expectedHeight) => {
        render(<Ocean />);
        act(() => {
            window.setOceanDepth(depth);
        });
        const oceanDiv = document.querySelector('.ocean') as HTMLElement;
        expect(oceanDiv).toHaveStyle({ height: expectedHeight });
    });


    it('clamps depth above 5 to 5', () => {
        render(<Ocean />);
        act(() => {
            window.setOceanDepth(10);
        });
        const oceanDiv = document.querySelector('.ocean') as HTMLElement;
        expect(oceanDiv).toHaveStyle({ height: '10000px' });
    });

    it.each([1, 2, 3, 4, 5])('getOceanDepth returns %i after setOceanDepth(%i)', (depth) => {
        render(<Ocean />);
        act(() => {
            window.setOceanDepth(depth);
        });
        expect(window.getOceanDepth()).toBe(depth);
    });


    it('starts interval to generate bubbles and clears it on unmount', () => {
        (global.setInterval as jest.Mock).mockReturnValue(123);

        const { unmount } = render(<Ocean />);

        expect(setInterval).toHaveBeenCalledWith(expect.any(Function), 800);

        const intervalCallback = (setInterval as jest.Mock).mock.calls[0][0] as () => void;
        act(() => {
            intervalCallback();
        });

        expect(document.querySelectorAll('.bubble').length).toBe(1);

        unmount();

        expect(clearInterval).toHaveBeenCalledWith(123);
    });
});
