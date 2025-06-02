import React, { useState, useEffect, useRef } from 'react';
import './ocean.css';

declare global {
    interface Window {
        setOceanDepth: (depth: number) => void;
        getOceanDepth: () => number;
    }
}

const bottomColors = ['#1e90ff', '#0066cc', '#0044aa', '#002288', '#001144'];
const bubbleImages = ['/images/bubble_1.png', '/images/bubble_2.png', '/images/bubble_3.png'];

interface Bubble {
    id: number;
    left: number;
    size: number;
    duration: number;
    img: string;
}

export default function Ocean({children}: React.PropsWithChildren<{}>) {
    const [depth, setDepth] = useState<number>(1);
    const [bubbles, setBubbles] = useState<Bubble[]>([]);
    const idRef = useRef(0);

    useEffect(() => {
        window.setOceanDepth = (d: number) => setDepth(Math.max(1, d));
        window.getOceanDepth = () => depth;
    }, [depth]);

    useEffect(() => {
        const interval = setInterval(() => {
            const id = idRef.current++;
            const left = Math.random() * 100;
            const size = 20 + Math.random() * 40;
            const duration = 5 + Math.random() * 5;
            const img = bubbleImages[Math.floor(Math.random() * bubbleImages.length)];
            setBubbles(b => [...b, { id, left, size, duration, img }]);
        }, 800);
        return () => clearInterval(interval);
    }, []);

    const handleEnd = (id: number) =>
        setBubbles(b => b.filter(x => x.id !== id));

    const clampedDepth = Math.min(Math.max(depth, 1), 5);
    const height = clampedDepth * 2000;
    const bottomColor = bottomColors[clampedDepth - 1];

    const style: React.CSSProperties = {
        height: `${height}px`,
        background: `linear-gradient(to bottom, #00bfff, ${bottomColor})`,
    };

    return (
        <div className="ocean" style={style}>
            {bubbles.map(b => (
                <img
                    key={b.id}
                    src={b.img}
                    className="bubble"
                    style={{
                        left: `${b.left}%`,
                        width: `${b.size}px`,
                        height: `${b.size}px`,
                        animationDuration: `${b.duration}s`,
                    }}
                    onAnimationEnd={() => handleEnd(b.id)}
                />
            ))}
            {children }
        </div>
    );
}
