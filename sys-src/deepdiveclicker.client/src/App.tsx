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

// Typdefinition für die Items, die vom Backend kommen
interface ShopItem {
    name: string;
    price: number;
    level: number; // Annahme: Das Backend liefert das Level mit, damit die UI es anzeigen kann
}

const PIXELS_PER_METER = 3;

function App() {
    const [fish, setFish] = useState<SpawnedFish[]>([]);
    const [score, setScore] = useState(0); 
    const [scrollY, setScrollY] = useState(0);
    const [lastSpawnTime, setLastSpawnTime] = useState(0);
    const [oceanHeight] = useState(4000);
    const [recentCatch, setRecentCatch] = useState<FishType | null>(null);
    const [shopOpen, setShopOpen] = useState(false);
    const username = 'Sven';

    const [shopItems, setShopItems] = useState<ShopItem[]>([]);

    const fetchShopData = useCallback(async () => {
        try {
            const response = await fetch(`https://localhost:7297/Shop?username=${encodeURIComponent(username)}`);
            if (response.ok) {
                throw new Error('Network response was not ok');
            }
            const data: ShopItem[] = await response.json();
            setShopItems(data);
        } catch (error) {
            console.error("Failed to fetch shop items:", error);
        }
    }, [username]);

    useEffect(() => {
        fetchShopData();
    }, [fetchShopData]);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const spawnInterval = setInterval(() => {
            const currentTime = Date.now();
            const viewportHeight = window.innerHeight;
            const viewportWidth = window.innerWidth;

            if (FishSpawner.shouldSpawnFish(scrollY, viewportHeight, lastSpawnTime, currentTime)) {
                const fishType = FishSpawner.selectFishType(scrollY, viewportHeight);
                if (fishType) {
                    const position = FishSpawner.generateFishPosition(scrollY, viewportHeight, viewportWidth, fishType);
                    const newFish: SpawnedFish = {
                        id: currentTime + Math.random(),
                        left: position.left,
                        top: position.top,
                        width: position.width,
                        height: position.height,
                        fishType: fishType,
                        spawnTime: currentTime
                    };
                    setFish(prev => [...prev, newFish]);
                    setLastSpawnTime(currentTime);

                    const lifespanUpgrade = shopItems.find(item => item.name === 'Erscheindauer');
                    const lsmultiplier = lifespanUpgrade ? lifespanUpgrade.level + 1 : 1;
                    const lifespan = FishSpawner.getFishLifespan(fishType) * lsmultiplier;
                    setTimeout(() => {
                        setFish(prev => prev.filter(f => f.id !== newFish.id));
                    }, lifespan);
                }
            }
        }, 100);

        return () => clearInterval(spawnInterval);
    }, [scrollY, lastSpawnTime, shopItems]);

    const handleFishClick = useCallback((fishId: number, fishType: FishType) => {
        setFish(prev => prev.filter(f => f.id !== fishId));

        const goldUpgrade = shopItems.find(item => item.name === 'Gold Multiplikator');
        const multiplier = goldUpgrade ? goldUpgrade.level + 1 : 1;
        setScore(prev => prev + fishType.score * multiplier);

        if (fishType.score >= 50) {
            setRecentCatch(fishType);
            setTimeout(() => setRecentCatch(null), 2000);
        }
    }, [shopItems]);

    const buyShopItem = async (itemName: string, itemPrice: number) => {
        if (score < itemPrice) {
            alert("Nicht genügend Geld!");
            return;
        }

        try {
            const response = await fetch(`https://localhost:7297/Shop?username=${encodeURIComponent(username)}&itemname=${encodeURIComponent(itemName)}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                setScore(prevScore => prevScore - itemPrice);
                // Nach dem Kauf die Shop-Daten neu laden, um z.B. aktualisierte Preise/Level zu erhalten
                await fetchShopData();
            } else {
                const errorText = await response.text();
                alert(`Kauf fehlgeschlagen: ${errorText}`);
            }
        } catch (error) {
            console.error("Error buying item:", error);
            alert("Ein Fehler ist aufgetreten. Bitte versuche es erneut.");
        }
    };

    const currentZone = FishSpawner.getCurrentZoneName(scrollY);
    const depthMeters = Math.floor(scrollY / PIXELS_PER_METER);

    return (
        <div>
            <button onClick={() => setShopOpen(!shopOpen)} style={{
                position: 'fixed',
                top: '20px',
                right: '40px',
                zIndex: 1000,
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                color: 'white',
                textShadow: '2px 2px 6px rgba(0,0,0,1)',
                background: 'linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5))',
                backdropFilter: 'blur(8px)',
                padding: '12px 16px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.2)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            }}>
                {shopOpen ? 'Close Shop' : 'Open Shop'}
            </button>
            {shopOpen && (
                <div style={{
                    position: 'fixed',
                    top: '80px',
                    right: '20px',
                    width: '400px',
                    height: '400px',
                    overflowY: 'auto',
                    zIndex: 1100,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    color: 'white',
                    textShadow: '2px 2px 6px rgba(0,0,0,1)',
                    background: 'linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5))',
                    backdropFilter: 'blur(8px)',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                }}>
                    <h1>Shop</h1>
                    {shopItems.map((item) => (
                        <div key={item.name} style={{
                            padding: '12px 16px',
                            borderRadius: '12px',
                            border: '1px solid rgba(255,255,255,0.2)',
                            background: 'linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5))',
                        }}>
                            <div style={{ fontWeight: 'bold', fontSize: '18px' }}>{item.name}</div>
                            <div style={{ fontWeight: 'bold', fontSize: '18px' }}>Level: {item.level}</div>
                            <button onClick={() => buyShopItem(item.name, item.price)} style={{
                                padding: '6px 10px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                marginTop: '8px'
                            }}>
                                Kaufe für {item.price}
                            </button>
                        </div>
                    ))}
                </div>
            )}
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
                pointerEvents: 'auto',
                background: 'linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5))',
                backdropFilter: 'blur(8px)',
                padding: '12px 16px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.2)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
                    💰 {score.toLocaleString()}
                </div>
                <div style={{ fontSize: '18px' }}>
                    📍 {depthMeters}m
                </div>
                <div style={{ fontSize: '18px' }}>
                    🌊 {currentZone}
                </div>
            </div>

            {recentCatch && (
                <div style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 1001,
                    color: '#ffd700',
                    fontSize: '28px',
                    fontWeight: 'bold',
                    textShadow: '3px 3px 6px rgba(0,0,0,0.9)',
                    pointerEvents: 'auto',
                    animation: 'fadeInOut 2s ease-in-out'
                }}>
                    🎣 {recentCatch.name} +{recentCatch.score}
                </div>
            )}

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
                    pointerEvents: 'auto',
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
            <Ocean>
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