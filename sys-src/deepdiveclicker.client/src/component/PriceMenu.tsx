/*import { useEffect, useState } from 'react';
import type { PriceItem } from '../type/PriceItem';

interface PriceMenuProps {
    username: string;
}

export default function PriceMenu({ username }: PriceMenuProps) {
    const [prices, setPrices] = useState<PriceItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setLoading(true);
        fetch(`https://localhost:7297/Shop?username=${encodeURIComponent(username)}`)
            .then(res => {
                if (!res.ok) throw new Error(`Fehler ${res.status}`);
                return res.json() as Promise<PriceItem[]>;
            })
            .then(data => {
                setPrices(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, [username]);

    if (loading) return <div>Lade Preise…</div>;
    if (error) return <div style={{ color: 'red' }}> Fehler: {error} </div>;

    return (
        <div style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '250px',
            maxHeight: '300px',
            overflowY: 'auto',
            background: 'rgba(0,0,0,0.7)',
            color: 'white',
            padding: '12px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
            fontSize: '14px',
        }
        }>
            <h2 style={{ margin: '0 0 8px' }}> Fish - Preise </h2>
            {
                prices.length === 0
                    ? <div>Keine Einträge.</div>
                    : prices.map(item => (
                        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <span>{item.name} </span><span>{item.price.toLocaleString()} 💰</span>
                        </div>
                    ))
            }
        </div>
    );
}
*/