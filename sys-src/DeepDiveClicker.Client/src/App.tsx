// App.tsx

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


// Interface defining the structure for a fish currently active in the game.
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

    const lastSentScore = useRef<number | null>(null);

    const [fish, setFish] = useState<ActiveFish[]>([]);
    const [score, setScore] = useState(0);
    const [scrollY, setScrollY] = useState(0);
    const [lastSpawnTime, setLastSpawnTime] = useState(0);
    const [recentCatch, setRecentCatch] = useState<FishType | null>(null);
    const [shopOpen, setShopOpen] = useState(false);
    const {user} = useAuth();
    const username = 'Sven';

    // State to store the shop's data, including available and purchased items.
    const [shopContent, setShopContent] = useState<{
        availableItems: ShopItem[];
        purchasedItems: ShopItem[];
        currentScore?: number;
    }>({ availableItems: [], purchasedItems: [] });
    const [activeShopTab, setActiveShopTab] = useState<'available' | 'purchased'>('available');

    // Calculates the total passive income from all purchased items.
    // `useMemo` ensures this is only recalculated when the list of purchased items changes.
    const totalPassiveIncome = useMemo(() => {
        return shopContent.purchasedItems.reduce((sum, item) => sum + item.passiveIncome, 0);
    }, [shopContent.purchasedItems]);

    // Calculates the total lifespan bonus from all purchased items.
    const totalAdditionalLifespan = useMemo(() => {
        return shopContent.purchasedItems.reduce((sum, item) => sum + item.additionalLifespan, 0);
    }, [shopContent.purchasedItems]);

    // Fetches shop data and the player's initial score
    const fetchShopData = useCallback(async () => {
        try {
            const response = await fetch(API_CONFIG.BASE_URL + `/Shop?username=${user?.username}`);
            if (!response.ok) throw new Error('Network response was not ok');
            const data: {
                availableItems: ShopItem[];
                purchasedItems: ShopItem[];
                currentScore?: number;
            } = await response.json();
            setShopContent(data);
            // If the server provides a score, update the local score state.
            if (data.currentScore !== undefined) {
                setScore(data.currentScore);
                lastSentScore.current = data.currentScore;

                console.log(`Initial score loaded from server: ${data.currentScore}`);
            }
        } catch (error) {
            console.error("Failed to fetch shop items:", error);
        }
    }, [username]);

    useEffect(() => {
        fetchShopData();
    }, [fetchShopData]);

    // Effect to handle passive income generation.
    useEffect(() => {
        if (totalPassiveIncome === 0) {
            return;
        }

        const incomeInterval = setInterval(() => {
            setScore(prevScore => prevScore + totalPassiveIncome);
        }, PASSIVE_INCOME_INTERVAL_MS);

        return () => clearInterval(incomeInterval);
    }, [totalPassiveIncome]);

    // Effect to spawn fish
    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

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

    // Function to handle buying an item from the shop.
    const buyShopItem = async (itemName: string, itemPrice: number) => {
        if (score < itemPrice) {
            alert("Nicht genügend Geld!");
            return;
        }
        try {
            // Send a POST request to the server to purchase the item.
            const response = await fetch(
                API_CONFIG.BASE_URL + `/Shop?username=${user?.username}&itemname=${encodeURIComponent(itemName)}`,
                { method: 'POST', headers: { 'Content-Type': 'application/json' } }
            );
            if (response.ok) {
                setScore(prev => prev - itemPrice);
                setActiveShopTab('available');
                await fetchShopData();
            } else {
                const errorText = await response.text();
                alert(`Kauf fehlgeschlagen: ${errorText}`);
            }
        } catch {
            alert("Ein Fehler ist aufgetreten. Bitte versuche es erneut.");
        }
    };

    // Effect to periodically sync the player's total score with the backend.
    useEffect(() => {
        const syncInterval = setInterval(() => {
            setScore(currentScore => {
                if (currentScore !== lastSentScore.current && username) {

                    const syncScore = async () => {
                        try {
                            // Send a PUT request with the total current score.
                            const response = await fetch(
                                API_CONFIG.BASE_URL + `/Score?user=${user?.username}&score=${currentScore}`, // Wir senden den gesamten currentScore
                                {
                                    method: 'PUT',
                                    headers: {
                                        'Content-Type': 'application/json'
                                    }
                                }
                            );

                            if (response.ok) {
                                lastSentScore.current = currentScore;
                                console.log('Total score synced successfully.');
                            } else {
                                console.error('Failed to sync total score:', response.statusText);
                            }
                        } catch (error) {
                            console.error('Error while syncing total score:', error);
                        }
                    };

                    syncScore();
                }

                return currentScore;
            });
        }, SCORE_SYNC_INTERVAL_MS);

        // Cleanup function: clear the interval.
        return () => clearInterval(syncInterval);

    }, [username]);

    // Calculate the total depth level available to the player based on purchased upgrades.
    const depthLevel = 1 + shopContent.purchasedItems
        .reduce((sum, item) => sum + item.additionalDepth, 0);

    const currentZone = FishSpawner.getCurrentZoneName(scrollY);
    const depthMeters = Math.floor(scrollY / PIXELS_PER_METER);

    return (
        <div>
            <button
                onClick={() => setShopOpen(!shopOpen)}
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