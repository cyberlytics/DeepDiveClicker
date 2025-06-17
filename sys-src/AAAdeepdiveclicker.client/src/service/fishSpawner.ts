import { DEPTH_ZONES, GLOBAL_FISH, type DepthZone, type FishType } from "../type/Fish";

// Fish spawning algorithm
export class FishSpawner {
    private static getDepthZone(scrollY: number): DepthZone | null {
        return DEPTH_ZONES.find(zone =>
            scrollY >= zone.minDepth && scrollY <= zone.maxDepth
        ) || null;
    }

    private static getVisibleDepthRange(scrollY: number, viewportHeight: number) {
        return {
            top: scrollY,
            bottom: scrollY + viewportHeight
        };
    }

    public static shouldSpawnFish(
        scrollY: number,
        viewportHeight: number,
        lastSpawnTime: number,
        currentTime: number
    ): boolean {
        // More frequent spawning for better game feel
        const baseInterval = 600; // Base 600ms interval
        return (currentTime - lastSpawnTime) > baseInterval;
    }

    public static selectFishType(scrollY: number, viewportHeight: number): FishType | null {
        const centerDepth = scrollY + viewportHeight / 2;
        const zone = this.getDepthZone(centerDepth);
        
        // Create combined fish pool
        const allAvailableFish: FishType[] = [];
        
        // Always add global fish (higher weight for common fish)
        Object.values(GLOBAL_FISH).forEach(fishType => {
            const weight = Math.ceil(fishType.spawnRate);
            for (let i = 0; i < weight; i++) {
                allAvailableFish.push(fishType);
            }
        });

        // Add depth-specific fish if in a zone
        if (zone && zone.fishTypes.length > 0) {
            zone.fishTypes.forEach(fishType => {
                // Reduce spawn rate for depth-specific fish to make them more special
                const adjustedSpawnRate = fishType.spawnRate * 0.3; // Make depth fish rarer
                const weight = Math.max(1, Math.ceil(adjustedSpawnRate));
                for (let i = 0; i < weight; i++) {
                    allAvailableFish.push(fishType);
                }
            });
        }

        if (allAvailableFish.length === 0) return null;

        // Random selection from weighted array
        return allAvailableFish[Math.floor(Math.random() * allAvailableFish.length)];
    }

    public static generateFishPosition(
        scrollY: number,
        viewportHeight: number,
        viewportWidth: number,
        fishType: FishType
    ) {
        const visibleRange = this.getVisibleDepthRange(scrollY, viewportHeight);

        return {
            left: Math.random() * (viewportWidth - fishType.size.width - 40) + 20,
            top: visibleRange.top + Math.random() * viewportHeight + 20,
            width: fishType.size.width,
            height: fishType.size.height
        };
    }

    public static getBackgroundForDepth(scrollY: number): string {
        const zone = this.getDepthZone(scrollY);
        return zone?.backgroundColor || DEPTH_ZONES[0].backgroundColor;
    }

    // Updated lifespan system with fast disappearing fish
    public static getFishLifespan(fishType: FishType): number {
        // Fast disappearing fish (rare depth-specific fish)
        if (fishType.fastDisappear) {
            const fastLifespan = {
                'common': 2000,      // 2 seconds
                'uncommon': 2500,    // 2.5 seconds  
                'rare': 3000,        // 3 seconds
                'legendary': 4000    // 4 seconds
            };
            
            const base = fastLifespan[fishType.rarity];
            const variance = 0.2; // ±20% variance for fast fish
            const min = base * (1 - variance);
            const max = base * (1 + variance);
            return Math.random() * (max - min) + min;
        }
        
        // Normal lifespan for global fish and regular depth fish
        const normalLifespan = {
            'common': 6000,      // 6 seconds (longer for global fish)
            'uncommon': 5000,    // 5 seconds  
            'rare': 4500,        // 4.5 seconds
            'legendary': 8000    // 8 seconds (legendary stay longer)
        };

        const variance = 0.3; // ±30% variance
        const base = normalLifespan[fishType.rarity];
        const min = base * (1 - variance);
        const max = base * (1 + variance);

        return Math.random() * (max - min) + min;
    }

    // Helper method to get current depth zone name for UI
    public static getCurrentZoneName(scrollY: number): string {
        const zone = this.getDepthZone(scrollY);
        return zone?.name || 'Unknown Waters';
    }

    // Helper method to check if fish is depth-specific
    public static isDepthSpecificFish(fishType: FishType): boolean {
        return fishType.spawnType === 'depth-specific';
    }

    // Helper method to get rarity distribution for current depth
    public static getRarityInfo(scrollY: number, viewportHeight: number): {
        globalFishCount: number;
        depthFishCount: number;
        zoneName: string;
    } {
        const centerDepth = scrollY + viewportHeight / 2;
        const zone = this.getDepthZone(centerDepth);
        
        return {
            globalFishCount: Object.keys(GLOBAL_FISH).length,
            depthFishCount: zone ? zone.fishTypes.length : 0,
            zoneName: zone?.name || 'Surface Waters'
        };
    }
}