import type { FishType } from "../type/Fish";

interface FishProps {
    id: number;
    top: number;
    left: number;
    width: number;
    height: number;
    image: string;
    fishType: FishType;
    onClick: (id: number, fishType: FishType) => void;
}

const Fish: React.FC<FishProps> = ({
    id,
    top,
    left,
    width,
    height,
    image,
    fishType,
    onClick
}) => {
    const handleClick = () => {
        onClick(id, fishType);
    };

    // Add visual effects based on rarity
    const getRarityStyle = () => {
        switch (fishType.rarity) {
            case 'common':
                return {};
            case 'uncommon':
                return {
                    filter: 'drop-shadow(0 0 5px #00ff00)',
                };
            case 'rare':
                return {
                    filter: 'drop-shadow(0 0 8px #0066ff)',
                    animation: 'pulse 2s infinite'
                };
            case 'legendary':
                return {
                    filter: 'drop-shadow(0 0 12px #ffd700)',
                    animation: 'glow 1.5s infinite alternate'
                };
            default:
                return {};
        }
    };

    return (
        <>
            <style>
                {`
                @keyframes pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                    100% { transform: scale(1); }
                }
                
                @keyframes glow {
                    0% { filter: drop-shadow(0 0 12px #ffd700); }
                    100% { filter: drop-shadow(0 0 20px #ffd700) drop-shadow(0 0 30px #ffd700); }
                }
                
                .fish-hover:hover {
                    transform: scale(1.1);
                    transition: transform 0.2s ease;
                }
                `}
            </style>
            <img
                src={image}
                alt={fishType.name}
                className="fish-hover"
                onClick={handleClick}
                style={{
                    position: 'absolute',
                    left: `${left}px`,
                    top: `${top}px`,
                    width: `${width}px`,
                    height: `${height}px`,
                    pointerEvents: 'auto',
                    cursor: 'pointer',
                    userSelect: 'none',
                    ...getRarityStyle()
                }}
                title={`${fishType.name} - ${fishType.score} points`}
            />
        </>
    );
};

export default Fish;