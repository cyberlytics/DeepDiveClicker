import React from 'react';

// Interface for items available in the shop.
export interface ShopItem {
    name: string;
    price: number;
    passiveIncome: number;
    additionalDepth: number;
    additionalLifespan: number;
    upgradeType: 'Lifespan' | 'DepthIncreaser' | 'PassiveIncome';
}

interface ShopProps {
    shopContent: {
        availableItems: ShopItem[];
        purchasedItems: ShopItem[];
    };
    activeShopTab: 'available' | 'purchased';
    setActiveShopTab: (tab: 'available' | 'purchased') => void;
    buyShopItem: (itemName: string, itemPrice: number) => void;
}


const Shop: React.FC<ShopProps> = ({ shopContent, activeShopTab, setActiveShopTab, buyShopItem }) => {
    return (
        <div style={{
            position: 'fixed', top: 80, right: 20, width: 400,
            zIndex: 1100, color: 'white',
            background: 'linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5))',
            backdropFilter: 'blur(8px)', padding: '12px 16px',
            borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            display: 'flex', flexDirection: 'column'
        }}>
            <h1>Shop</h1>
            <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.2)', marginBottom: '10px' }}>
                <button
                    onClick={() => setActiveShopTab('available')}
                    style={{
                        flex: 1, padding: '10px', background: activeShopTab === 'available' ? 'rgba(255,255,255,0.2)' : 'none',
                        border: 'none', color: 'white', cursor: 'pointer', fontSize: '16px'
                    }}>
                    Verfügbar ({shopContent.availableItems.length})
                </button>
                <button
                    onClick={() => setActiveShopTab('purchased')}
                    style={{
                        flex: 1, padding: '10px', background: activeShopTab === 'purchased' ? 'rgba(255,255,255,0.2)' : 'none',
                        border: 'none', color: 'white', cursor: 'pointer', fontSize: '16px'
                    }}>
                    Gekauft ({shopContent.purchasedItems.length})
                </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '350px' }}>
                {activeShopTab === 'available' && shopContent.availableItems.map(item => (
                    <div key={item.name} style={{
                        padding: '12px 16px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5))'
                    }}>
                        <div style={{ fontWeight: 'bold', fontSize: 18 }}>
                            {item.name}
                        </div>
                        <div>
                            {item.upgradeType === 'Lifespan'
                                ? 'Erhöht die Zeit, in welcher die Fische sichtbar sind'
                                : item.upgradeType === 'DepthIncreaser'
                                    ? 'Erhöht die Tiefe, in welcher man Fische tauchen kann'
                                    : 'Generiert nebenbei Geld'}
                        </div>
                        <div>
                            Passive: {item.passiveIncome} • Depth: {item.additionalDepth}m
                        </div>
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

                {activeShopTab === 'purchased' && shopContent.purchasedItems.map(item => (
                    <div key={item.name} style={{
                        padding: '12px 16px',
                        borderRadius: '12px',
                        border: '1px solid rgba(0,255,100,0.4)',
                        background: 'linear-gradient(135deg, rgba(0,30,10,0.7), rgba(0,20,5,0.5))',
                        opacity: 0.8
                    }}>
                        <div style={{ fontWeight: 'bold', fontSize: 18 }}>{item.name}</div>
                        <div>Passive: {item.passiveIncome} • Depth: {item.additionalDepth}m</div>
                        <div style={{ marginTop: '8px', color: '#90ee90', fontWeight: 'bold' }}>✓ Gekauft</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Shop;