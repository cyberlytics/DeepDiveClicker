import React, { useState, useEffect, useRef, useCallback, type PropsWithChildren } from 'react'
import './ocean.css'

declare global {
    interface Window {
        setOceanDepth: (depth: number) => void
        getOceanDepth: () => number
    }
}

const bottomColors = ['#1e90ff', '#0066cc', '#0044aa', '#002288', '#001144']
const bubbleImages = ['/images/bubble_1.png', '/images/bubble_2.png', '/images/bubble_3.png']

// Defines the properties for a single bubble object.
interface Bubble {
    id: number
    left: number // Horizontal position as a percentage.
    size: number
    duration: number
    img: string
    top: number
}

interface OceanProps extends PropsWithChildren {
    additionalDepth?: number
}

export default function Ocean({ children, additionalDepth }: OceanProps) {
    const [depth, setDepth] = useState<number>(1)
    const [bubbles, setBubbles] = useState<Bubble[]>([])
    const idRef = useRef(0)
    const oceanRef = useRef<HTMLDivElement>(null)

    // This allows for external scripts or console commands to interact with the ocean's depth.
    useEffect(() => {
        window.setOceanDepth = (d: number) => setDepth(Math.max(1, d))
        window.getOceanDepth = () => depth
    }, [depth])

    useEffect(() => {
        if (additionalDepth !== undefined && additionalDepth !== depth) {
            setDepth(Math.max(1, Math.min(5, additionalDepth)))
        }
    }, [additionalDepth, depth])

    const spawnBubble = useCallback(() => {
        if (!oceanRef.current) return
        // Calculate the spawn position for the bubble at the bottom of the visible screen area.
        const rect = oceanRef.current.getBoundingClientRect()
        const scrollY = window.scrollY
        const oceanTop = rect.top + scrollY
        const visibleBottom = scrollY + window.innerHeight
        const insideBottom = Math.min(rect.height, visibleBottom - oceanTop)
        const top = insideBottom - 40
        const id = idRef.current++
        const left = Math.random() * 100
        const size = 20 + Math.random() * 40
        const duration = 5 + Math.random() * 5
        const img = bubbleImages[Math.floor(Math.random() * bubbleImages.length)]
        setBubbles(b => [...b, { id, left, size, duration, img, top }])
    }, [])

    useEffect(() => {
        const interval = setInterval(spawnBubble, 800)
        return () => clearInterval(interval)
    }, [spawnBubble])

    // A handler to remove a bubble from the state array after its CSS animation has finished.
    const handleEnd = (id: number) => setBubbles(b => b.filter(x => x.id !== id))

    const sourceDepth = additionalDepth ?? depth
    const clampedDepth = Math.min(Math.max(sourceDepth, 1), 5)
    const height = clampedDepth * 2000
    const bottomColor = bottomColors[clampedDepth - 1]

    const style: React.CSSProperties = {
        height: `${height}px`,
        background: `linear-gradient(to bottom, #00bfff, ${bottomColor})`
    }

    return (
        <div className="ocean" style={style} ref={oceanRef}>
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
                        top: `${b.top}px`
                    }}
                    onAnimationEnd={() => handleEnd(b.id)}
                />
            ))}
            {children}
        </div>
    )
}
