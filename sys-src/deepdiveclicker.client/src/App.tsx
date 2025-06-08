import { useEffect, useState, useCallback } from 'react';
import './App.css';
import Ocean from './component/Ocean';
import Fish from './component/Fish';
import type { FishType } from './type/Fish';
import { FishSpawner } from './service/fishSpawner';

interface SpawnedFish {
    id: number;
    left: number;
    top: number;
    width: number;
    height: number;
    fishType: FishType;
    spawnTime: number;
}

const PIXELS_PER_METER = 3;
function App() {
    const [fish, setFish] = useState<SpawnedFish[]>([]);
    const [score, setScore] = useState(0);
    const [scrollY, setScrollY] = useState(0);
    const [lastSpawnTime, setLastSpawnTime] = useState(0);
    const [oceanHeight] = useState(4000); // Total ocean depth
    const [recentCatch, setRecentCatch] = useState<FishType | null>(null);

    // Handle scroll events
    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Fish spawning system
    useEffect(() => {
        const spawnInterval = setInterval(() => {
            const currentTime = Date.now();
            const viewportHeight = window.innerHeight;
            const viewportWidth = window.innerWidth;

            // Check if we should spawn a fish
            if (FishSpawner.shouldSpawnFish(scrollY, viewportHeight, lastSpawnTime, currentTime)) {
                const fishType = FishSpawner.selectFishType(scrollY, viewportHeight);

                if (fishType) {
                    const position = FishSpawner.generateFishPosition(
                        scrollY,
                        viewportHeight,
                        viewportWidth,
                        fishType
                    );

                    const newFish: SpawnedFish = {
                        id: currentTime + Math.random(), // More unique ID
                        left: position.left,
                        top: position.top,
                        width: position.width,
                        height: position.height,
                        fishType: fishType,
                        spawnTime: currentTime
                    };

                    setFish(prev => [...prev, newFish]);
                    setLastSpawnTime(currentTime);

                    // Auto-remove fish after its lifespan
                    const lifespan = FishSpawner.getFishLifespan(fishType);
                    setTimeout(() => {
                        setFish(prev => prev.filter(f => f.id !== newFish.id));
                    }, lifespan);
                }
            }
        }, 100); // Check every 100ms for smoother spawning

        return () => clearInterval(spawnInterval);
    }, [scrollY, lastSpawnTime]);

    // Handle fish click
    const handleFishClick = useCallback((fishId: number, fishType: FishType) => {
        setFish(prev => prev.filter(f => f.id !== fishId));
        setScore(prev => prev + fishType.score);

        // Show recent catch (only for valuable fish)
        if (fishType.score >= 50) {
            setRecentCatch(fishType);
            setTimeout(() => setRecentCatch(null), 2000);
        }
    }, []);

    // Get current zone info
    const currentZone = FishSpawner.getCurrentZoneName(scrollY);
    const rarityInfo = FishSpawner.getRarityInfo(scrollY, window.innerHeight);
    const depthMeters = Math.floor(scrollY / PIXELS_PER_METER);

    return (
        <div>
            {/* Fixed UI overlay */}
            <div style={{
                position: 'fixed',
                top: '20px',
                left: '20px',
                zIndex: 1000,
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                color: 'white',
                textShadow: '2px 2px 6px rgba(0,0,0,1)',
                pointerEvents: 'none',
                background: 'linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5))',
                backdropFilter: 'blur(8px)',
                padding: '12px 16px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.2)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
            }}>
                <div style={{
                    fontSize: '24px',
                    fontWeight: 'bold'
                }}>
                    💰 {score.toLocaleString()}
                </div>
                <div style={{
                    fontSize: '18px',
                }}>
                    📍 {depthMeters}m
                </div>
                <div style={{
                    fontSize: '18px',
                }}>
                    🌊 {currentZone}
                </div>
            </div>

            {/* Recent catch notification */}
            {recentCatch && (
                <div style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 1001,
                    color: recentCatch.rarity === 'legendary' ? '#ffd700' :
                        recentCatch.rarity === 'rare' ? '#0066ff' : '#00ff00',
                    fontSize: '28px',
                    fontWeight: 'bold',
                    textShadow: '3px 3px 6px rgba(0,0,0,0.9)',
                    pointerEvents: 'none',
                    animation: 'fadeInOut 2s ease-in-out'
                }}>
                    🎣 {recentCatch.name} +{recentCatch.score}
                </div>
            )}

            {/* Instructions for new players */}
            {score === 0 && (
                <div style={{
                    position: 'fixed',
                    bottom: '20px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 1000,
                    color: 'white',
                    fontSize: '16px',
                    textAlign: 'center',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                    pointerEvents: 'none',
                    background: 'rgba(0,0,0,0.3)',
                    padding: '10px 20px',
                    borderRadius: '10px'
                }}>
                    🌊 Scroll down to explore deeper waters! Click fish to catch them! 🐟
                    <br />
                    <span style={{ fontSize: '14px', opacity: 0.8 }}>
                        Deeper = Rarer fish but they disappear faster!
                    </span>
                </div>
            )}

            <style>
                {`
                @keyframes fadeInOut {
                    0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
                    20% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
                    80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                    100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                }
                `}
            </style>

            {/* Ocean container */}
            <Ocean >
                {fish.map((f) => (
                    <Fish
                        key={f.id}
                        id={f.id}
                        top={f.top}
                        left={f.left}
                        width={f.width}
                        height={f.height}
                        image={f.fishType.image}
                        fishType={f.fishType}
                        onClick={handleFishClick}
                    />
                ))}
            </Ocean>
        </div>
    );
}

export default App;