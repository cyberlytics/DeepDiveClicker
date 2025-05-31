import { useEffect, useState } from 'react';
import './App.css';
import Ocean from './component/Ocean';
import Fish from './component/Fish';

interface Fish {
    id: number;
    left: number;
    top: number;
    image: string;
}

function App() {

    const [fish, setFish] = useState<Fish[]>([]);

    useEffect(() => {
        const spawnInterval = setInterval(() => {
            const id = Date.now(); // Unique ID
            const newFish: Fish = {
                id,
                left: Math.random() * window.innerWidth,
                top: Math.random() * 2500, // Height beyond visible screen
                image: `/images/${Math.floor(Math.random() * 3) + 1}.png`,
            };

            setFish(prev => [...prev, newFish]);

            // Auto remove fish after 2–5 seconds
            const lifespan = Math.random() * 3000 + 2000;
            setTimeout(() => {
                setFish(prev => prev.filter(f => f.id !== id));
            }, lifespan);
        }, 1000); // New fish every second

        console.log(fish);
        return () => clearInterval(spawnInterval); // Cleanup on unmount
    }, []);

    return (
        <Ocean>
            {fish.map((f, index) => (
                    <Fish
                        key={index}
                        top={f.top}
                        left={f.left}
                        image={f.image}
                    />
            ))
            }
        </Ocean>
    );

}

export default App;