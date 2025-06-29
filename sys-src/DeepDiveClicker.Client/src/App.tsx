import { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import './App.css';
import Ocean from './component/Ocean';
import Fish from './component/Fish';
import type { FishType } from './type/Fish';
import { FishSpawner } from './service/fishSpawner';
import { API_CONFIG } from './api.config';
import { useAuth } from './context/AuthContextType';
import Shop from './component/Shop';
import type { ShopItem } from './component/Shop';
import {
    PIXELS_PER_METER,
    SCORE_SYNC_INTERVAL_MS,
    PASSIVE_INCOME_INTERVAL_MS,
    FISH_SPAWN_INTERVAL_MS,
    RECENT_CATCH_DISPLAY_MS,
    BIG_CATCH_SCORE_THRESHOLD,
    LIFESPAN_UPGRADE_MS_PER_POINT
} from './type/constants';
import { useGameData } from './hook/useGameData';
import { useScoreSync } from './hook/useScoreSync';

interface ActiveFish {
    id: number;
    left: number;
    top: number;
    width: number;
    height: number;
    fishType: FishType;
    spawnTime: number;
}

function App() {
    const { user, logout } = useAuth();
    const { shopContent, loading, buyItem, fetchShopData } = useGameData();

    const [fish, setFish] = useState<ActiveFish[]>([]);
    const [score, setScore] = useState(user?.score || 0);
    const [scrollY, setScrollY] = useState(0);
    const [lastSpawnTime, setLastSpawnTime] = useState(0);
    const [recentCatch, setRecentCatch] = useState<FishType | null>(null);
    const [shopOpen, setShopOpen] = useState(false);
    const [activeShopTab, setActiveShopTab] = useState<'available' | 'purchased'>('available');

    // Sync score with server
    useScoreSync(score);

    // Update score when shop data loads
    useEffect(() => {
        if (shopContent.currentScore !== undefined) {
            setScore(shopContent.currentScore);
        }
    }, [shopContent.currentScore]);

    const totalPassiveIncome = useMemo(() => {
        return shopContent.purchasedItems.reduce((sum: number, item: ShopItem) => sum + item.passiveIncome, 0);
    }, [shopContent.purchasedItems]);

    const totalAdditionalLifespan = useMemo(() => {
        return shopContent.purchasedItems.reduce(
            (sum: number, item: ShopItem) => sum + item.additionalLifespan,
            0
        );
    }, [shopContent.purchasedItems]);

    // Passive income
    useEffect(() => {
        if (totalPassiveIncome === 0) return;

        const interval = setInterval(() => {
            setScore(prev => prev + totalPassiveIncome);
        }, PASSIVE_INCOME_INTERVAL_MS);

        return () => clearInterval(interval);
    }, [totalPassiveIncome]);

    // Scroll handling
    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Fish spawning
    useEffect(() => {
        const spawnInterval = setInterval(() => {
            const now = Date.now();
            const vh = window.innerHeight;
            const vw = window.innerWidth;

            if (FishSpawner.shouldSpawnFish(scrollY, vh, lastSpawnTime, now)) {
                const type = FishSpawner.selectFishType(scrollY, vh);
                if (!type) return;

                const pos = FishSpawner.generateFishPosition(scrollY, vh, vw, type);
                const newFish: ActiveFish = {
                    id: now + Math.random(),
                    left: pos.left,
                    top: pos.top,
                    width: pos.width,
                    height: pos.height,
                    fishType: type,
                    spawnTime: now
                };

                setFish(prev => [...prev, newFish]);
                setLastSpawnTime(now);

                const lifespan = FishSpawner.getFishLifespan(type) + (totalAdditionalLifespan * LIFESPAN_UPGRADE_MS_PER_POINT);
                setTimeout(() => {
                    setFish(prev => prev.filter(f => f.id !== newFish.id));
                }, lifespan);
            }
        }, FISH_SPAWN_INTERVAL_MS);

        return () => clearInterval(spawnInterval);
    }, [scrollY, lastSpawnTime, totalAdditionalLifespan]);

    const handleFishClick = useCallback((fishId: number, fishType: FishType) => {
        setFish(prev => prev.filter(f => f.id !== fishId));
        setScore(prev => prev + fishType.score);

        if (fishType.score >= BIG_CATCH_SCORE_THRESHOLD) {
            setRecentCatch(fishType);
            setTimeout(() => setRecentCatch(null), RECENT_CATCH_DISPLAY_MS);
        }
    }, []);

    const buyShopItem = async (itemName: string, itemPrice: number) => {
        //if (user && user?.score < itemPrice) {
        //    console.log(user)
        //    console.log(itemPrice)
        //    alert("Not enough money!");
        //    return;
        //}

        try {
            await buyItem(itemName);
            // Refresh shop data to get updated score
            await fetchShopData();
            setActiveShopTab('available');
        } catch (error) {
            alert("Purchase failed. Please try again.");
        }
    };

    const depthLevel = 1 + shopContent.purchasedItems
        .reduce((sum: number, item: ShopItem) => sum + item.additionalDepth, 0);

    const currentZone = FishSpawner.getCurrentZoneName(scrollY);
    const depthMeters = Math.floor(scrollY / PIXELS_PER_METER);

    if (loading) {
        return (
            <div style={{
                minHeight: '100vh',
                background: 'linear-gradient(to bottom, #3b82f6, #1e40af)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '24px'
            }}>
                Loading...
            </div>
        );
    }

    return (
        <div>
            <button
                onClick={() => { setShopOpen(!shopOpen), fetchShopData() } }
                className="shop-toggle"
                style={{
                    position: 'fixed',
                    top: 40,
                    right: 40,
                    zIndex: 1000,
                    textShadow: '2px 2px 6px rgba(0,0,0,1)'
                }}
            >
                {shopOpen ? 'Close Shop' : 'Open Shop'}
            </button>
            <button type='button' className='logout-button' onClick={() => { localStorage.clear(), logout() }}>Logout</button>
            {shopOpen && (
                <Shop
                    shopContent={shopContent}
                    activeShopTab={activeShopTab}
                    setActiveShopTab={setActiveShopTab}
                    buyShopItem={buyShopItem}
                />
            )}

            <div style={{
                position: 'fixed', top: 20, left: 20, zIndex: 1000,
                display: 'flex', flexDirection: 'column', gap: 8,
                color: 'white', textShadow: '2px 2px 6px rgba(0,0,0,1)',
                backdropFilter: 'blur(8px)', padding: '12px 16px',
                borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
            }}>
                <div style={{ fontSize: 24, fontWeight: 'bold' }}>💰 {score.toLocaleString()}</div>
                <div style={{ fontSize: 18 }}>📍 {depthMeters}m</div>
                <div style={{ fontSize: 18 }}>🌊 {currentZone}</div>
                {totalPassiveIncome > 0 && (
                    <div style={{ fontSize: 16, color: '#a0e0ff' }}>
                        +{totalPassiveIncome.toLocaleString()}/s
                    </div>
                )}
            </div>

            {recentCatch && (
                <div style={{
                    position: 'fixed', top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)', zIndex: 1001,
                    color: '#ffd700', fontSize: 28, fontWeight: 'bold',
                    textShadow: '3px 3px 6px rgba(0,0,0,0.9)',
                    animation: 'fadeInOut 2s ease-in-out'
                }}>
                    🎣 {recentCatch.name} +{recentCatch.score}
                </div>
            )}

            {score === 0 && (
                <div style={{
                    position: 'fixed', bottom: 20, left: '50%',
                    transform: 'translateX(-50%)', zIndex: 1000,
                    color: 'white', fontSize: 16, textAlign: 'center',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                    background: 'rgba(0,0,0,0.3)', padding: '10px 20px',
                    borderRadius: '10px'
                }}>
                    🌊 Scroll down to explore deeper waters! Click fish to catch them! 🐟
                    <br />
                    <span style={{ fontSize: 14, opacity: 0.8 }}>
                        Deeper = Rarer fish but they disappear faster!
                    </span>
                </div>
            )}

            <style>{`
                @keyframes fadeInOut {
                  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
                  20% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
                  80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                  100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                }
            `}</style>

            <Ocean additionalDepth={depthLevel}>
                {fish.map(f => (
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