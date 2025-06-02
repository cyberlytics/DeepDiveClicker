export interface FishType {
    id: string;
    name: string;
    image: string;
    score: number;
    spawnRate: number; // Higher = more common (1-10 scale)
    size: {
        width: number;
        height: number;
    };
    rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
    spawnType: 'global' | 'depth-specific'; // New property
    fastDisappear?: boolean; // New property for quick disappearing fish
}

export interface DepthZone {
    name: string;
    minDepth: number;
    maxDepth: number;
    backgroundColor: string;
    fishTypes: FishType[];
    ambientLight: number; // 0-1, affects fish visibility
}

// Global fish that spawn at any depth (low scores, high spawn rates)
export const GLOBAL_FISH: Record<string, FishType> = {
    smallFish: {
        id: 'smallFish',
        name: 'Small Fish',
        image: '/images/1.png',
        score: 1,
        spawnRate: 10,
        size: { width: 50, height: 40 }, // Increased from 25x20
        rarity: 'common',
        spawnType: 'global'
    },
    plankton: {
        id: 'plankton',
        name: 'Plankton',
        image: '/images/2.png',
        score: 1,
        spawnRate: 10,
        size: { width: 45, height: 35 }, // Increased from 15x15
        rarity: 'common',
        spawnType: 'global'
    },
    krill: {
        id: 'krill',
        name: 'Krill',
        image: '/images/3.png',
        score: 2,
        spawnRate: 8,
        size: { width: 55, height: 40 }, // Increased from 20x15
        rarity: 'common',
        spawnType: 'global'
    }
};

// Depth-specific fish types
export const DEPTH_SPECIFIC_FISH: Record<string, FishType> = {
    // Surface fish (0-500px)
    tropical: {
        id: 'tropical',
        name: 'Tropical Fish',
        image: '/images/4.png',
        score: 15,
        spawnRate: 6,
        size: { width: 60, height: 45 }, // Increased from 40x30
        rarity: 'common',
        spawnType: 'depth-specific'
    },
    tuna: {
        id: 'tuna',
        name: 'Tuna',
        image: '/images/5.png',
        score: 35,
        spawnRate: 4,
        size: { width: 80, height: 55 }, // Increased from 60x40
        rarity: 'uncommon',
        spawnType: 'depth-specific'
    },
    dolphin: {
        id: 'dolphin',
        name: 'Dolphin',
        image: '/images/6.png',
        score: 100,
        spawnRate: 1,
        size: { width: 100, height: 65 }, // Increased from 80x50
        rarity: 'rare',
        spawnType: 'depth-specific',
        fastDisappear: true
    },

    // Mid-water fish (500-1500px)
    shark: {
        id: 'shark',
        name: 'Shark',
        image: '/images/7.png',
        score: 150,
        spawnRate: 2,
        size: { width: 130, height: 75 }, // Increased from 120x60
        rarity: 'rare',
        spawnType: 'depth-specific',
        fastDisappear: true
    },
    swordfish: {
        id: 'swordfish',
        name: 'Swordfish',
        image: '/images/8.png',
        score: 75,
        spawnRate: 3,
        size: { width: 110, height: 50 }, // Increased from 100x35
        rarity: 'uncommon',
        spawnType: 'depth-specific'
    },
    jellyfish: {
        id: 'jellyfish',
        name: 'Jellyfish',
        image: '/images/9.png',
        score: 50,
        spawnRate: 4,
        size: { width: 85, height: 95 }, // Increased from 70x80
        rarity: 'uncommon',
        spawnType: 'depth-specific'
    },
    ghostRay: {
        id: 'ghostRay',
        name: 'Ghost Ray',
        image: '/images/10.png',
        score: 200,
        spawnRate: 0.8,
        size: { width: 105, height: 75 }, // Increased from 90x60
        rarity: 'rare',
        spawnType: 'depth-specific',
        fastDisappear: true
    },

    // Deep water fish (1500-2500px)
    anglerfish: {
        id: 'anglerfish',
        name: 'Anglerfish',
        image: '/images/11.png',
        score: 300,
        spawnRate: 1.5,
        size: { width: 95, height: 75 }, // Increased from 80x60
        rarity: 'rare',
        spawnType: 'depth-specific'
    },
    squid: {
        id: 'squid',
        name: 'Giant Squid',
        image: '/images/1.png',
        score: 500,
        spawnRate: 0.5,
        size: { width: 140, height: 110 }, // Reduced from 150x100
        rarity: 'legendary',
        spawnType: 'depth-specific',
        fastDisappear: true
    },
    glowfish: {
        id: 'glowfish',
        name: 'Bioluminescent Fish',
        image: '/images/2.png',
        score: 250,
        spawnRate: 1,
        size: { width: 70, height: 55 }, // Increased from 50x40
        rarity: 'rare',
        spawnType: 'depth-specific',
        fastDisappear: true
    },

    // Abyssal fish (2500px+)
    blobfish: {
        id: 'blobfish',
        name: 'Blobfish',
        image: '/images/3.png',
        score: 400,
        spawnRate: 1,
        size: { width: 105, height: 85 }, // Increased from 90x70
        rarity: 'rare',
        spawnType: 'depth-specific'
    },
    kraken: {
        id: 'kraken',
        name: 'Kraken',
        image: '/images/4.png',
        score: 2000,
        spawnRate: 0.2,
        size: { width: 170, height: 170 }, // Reduced from 200x200
        rarity: 'legendary',
        spawnType: 'depth-specific',
        fastDisappear: true
    },
    voidLeviathan: {
        id: 'voidLeviathan',
        name: 'Void Leviathan',
        image: '/images/5.png',
        score: 5000,
        spawnRate: 0.1,
        size: { width: 180, height: 120 }, // Reduced from 250x150
        rarity: 'legendary',
        spawnType: 'depth-specific',
        fastDisappear: true
    }
};

// Define depth zones with only depth-specific fish
export const DEPTH_ZONES: DepthZone[] = [
    {
        name: 'Surface Waters',
        minDepth: 0,
        maxDepth: 500,
        backgroundColor: 'linear-gradient(to bottom, #87CEEB, #4682B4)',
        ambientLight: 1.0,
        fishTypes: [
            DEPTH_SPECIFIC_FISH.tropical,
            DEPTH_SPECIFIC_FISH.tuna,
            DEPTH_SPECIFIC_FISH.dolphin
        ]
    },
    {
        name: 'Twilight Zone',
        minDepth: 500,
        maxDepth: 1500,
        backgroundColor: 'linear-gradient(to bottom, #4682B4, #191970)',
        ambientLight: 0.7,
        fishTypes: [
            DEPTH_SPECIFIC_FISH.shark,
            DEPTH_SPECIFIC_FISH.swordfish,
            DEPTH_SPECIFIC_FISH.jellyfish,
            DEPTH_SPECIFIC_FISH.ghostRay
        ]
    },
    {
        name: 'Midnight Zone',
        minDepth: 1500,
        maxDepth: 2500,
        backgroundColor: 'linear-gradient(to bottom, #191970, #000080)',
        ambientLight: 0.3,
        fishTypes: [
            DEPTH_SPECIFIC_FISH.anglerfish,
            DEPTH_SPECIFIC_FISH.squid,
            DEPTH_SPECIFIC_FISH.glowfish
        ]
    },
    {
        name: 'Abyssal Zone',
        minDepth: 2500,
        maxDepth: 4000,
        backgroundColor: 'linear-gradient(to bottom, #000080, #000000)',
        ambientLight: 0.1,
        fishTypes: [
            DEPTH_SPECIFIC_FISH.blobfish,
            DEPTH_SPECIFIC_FISH.kraken,
            DEPTH_SPECIFIC_FISH.voidLeviathan
        ]
    }
];