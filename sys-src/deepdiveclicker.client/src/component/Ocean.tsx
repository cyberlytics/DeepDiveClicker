import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import './ocean.css'

declare global {
    interface Window {
        setOceanDepth: (depth: number) => void
        getOceanDepth: () => number
    }
}

const bottomColors = ['#1e90ff', '#0066cc', '#0044aa', '#002288', '#001144']
const bubbleImages = ['/images/bubble_1.png', '/images/bubble_2.png', '/images/bubble_3.png']

interface Bubble { id: number; left: number; size: number; duration: number; img: string; top: number }

export default function Ocean({ children }: React.PropsWithChildren<{}>) {
    const [depth, setDepth] = useState(1)
    const [bubbles, setBubbles] = useState<Bubble[]>([])
    const idRef = useRef(0)
    const oceanRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        window.setOceanDepth = (d) => setDepth(Math.max(1, d))
        window.getOceanDepth = () => depth
    }, [depth])

    const spawnBubble = useCallback(() => {
        if (!oceanRef.current) return
        const rect = oceanRef.current.getBoundingClientRect()
        const scrollY = window.scrollY
        const insideBottom = Math.min(rect.height, scrollY + window.innerHeight - (rect.top + scrollY))
        const top = insideBottom - 40
        const id = idRef.current++
        const left = Math.random() * 100
        const size = 20 + Math.random() * 40
        const duration = 5 + Math.random() * 5
        const img = bubbleImages[Math.floor(Math.random() * bubbleImages.length)]
        setBubbles(b => [...b, { id, left, size, duration, img, top }])
    }, [])

    useEffect(() => {
        const i = setInterval(spawnBubble, 800)
        return () => clearInterval(i)
    }, [spawnBubble])

    const handleEnd = (id: number) => setBubbles(b => b.filter(x => x.id !== id))

    const clamped = Math.min(Math.max(depth, 1), 5)
    const height = clamped * 2000
    const bottom = bottomColors[clamped - 1]

    const noiseSVG = useMemo(() => {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`
        return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
    }, [])

    const style: React.CSSProperties = {
        height: `${height}px`,
        backgroundImage: `linear-gradient(to bottom, #00bfff, ${bottom}), ${noiseSVG}`,
        backgroundRepeat: 'no-repeat, repeat',
        backgroundBlendMode: 'overlay',
        filter: 'contrast(150%) brightness(200%)'
    }

    return (
        <div className="ocean" style={style} ref={oceanRef}>
            {bubbles.map(b => (
                <img
                    key={b.id}
                    src={b.img}
                    className="bubble"
                    style={{
                        left: `${b.left}%`, width: `${b.size}px`, height: `${b.size}px`,
                        animationDuration: `${b.duration}s`, top: `${b.top}px`
                    }}
                    onAnimationEnd={() => handleEnd(b.id)}
                />
            ))}
            {children}
        </div>
    )
}
