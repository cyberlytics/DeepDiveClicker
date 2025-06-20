import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Fish from '../Fish';
import type { FishType } from '../../type/Fish';

// Simple mock fish type
const mockFishType: FishType = {
  id: 'test-fish',
  name: 'Test Fish',
  image: '/test-fish.png',
  score: 10,
  rarity: 'common',
  size: { width: 30, height: 20 },
  spawnRate: 5,
  spawnType: 'global',
  fastDisappear: false
};

describe('Fish Component - Simple Tests', () => {
  const defaultProps = {
    id: 1,
    top: 100,
    left: 200,
    width: 50,
    height: 40,
    image: '/test-fish.png',
    fishType: mockFishType,
    onClick: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders without crashing', () => {
    render(<Fish {...defaultProps} />);
    expect(screen.getByAltText('Test Fish')).toBeInTheDocument();
  });

  it('displays fish image', () => {
    render(<Fish {...defaultProps} />);
    
    const fishImage = screen.getByAltText('Test Fish');
    expect(fishImage).toHaveAttribute('src', '/test-fish.png');
  });

  it('handles click events', () => {
    const mockOnClick = jest.fn();
    render(<Fish {...defaultProps} onClick={mockOnClick} />);
    
    const fishImage = screen.getByAltText('Test Fish');
    fireEvent.click(fishImage);
    
    expect(mockOnClick).toHaveBeenCalledWith(1, mockFishType);
  });

  it('applies correct positioning', () => {
    render(<Fish {...defaultProps} />);
    
    const fishImage = screen.getByAltText('Test Fish');
    expect(fishImage).toHaveStyle({
      position: 'absolute',
      left: '200px',
      top: '100px'
    });
  });

  it('shows tooltip with fish info', () => {
    render(<Fish {...defaultProps} />);
    
    const fishImage = screen.getByAltText('Test Fish');
    expect(fishImage).toHaveAttribute('title', 'Test Fish - 10 points');
  });
});