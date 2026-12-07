'use client'
import { useEffect, useState } from 'react'

const CASH = 1337

function Star({ filled }) {
    return (
        <svg viewBox="0 0 24 24" className={'h-5 w-5 ' + (filled ? 'animate-starFlash' : 'opacity-40')}>
            <path
                d="M12 1.8l2.9 6.6 7.2.7-5.4 4.8 1.6 7.1L12 17.3 5.7 21l1.6-7.1L1.9 9.1l7.2-.7z"
                fill={filled ? '#fff' : 'none'}
                stroke={filled ? '#000' : '#fff'}
                strokeWidth={filled ? 1.6 : 1.4}
                strokeLinejoin="round"
            />
        </svg>
    );
}

// Top-right HUD: cash counter and a wanted level that rises as you scroll.
export default function Hud({ className = '' }) {
    const [cash, setCash] = useState(0)
    const [wanted, setWanted] = useState(0)

    useEffect(() => {
        let frame
        const start = performance.now()
        const tick = (now) => {
            const t = Math.min(1, (now - start) / 1400)
            setCash(Math.round(CASH * (1 - Math.pow(1 - t, 3))))
            if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frame)
    }, [])

    useEffect(() => {
        const onScroll = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight
            const progress = max > 0 ? window.scrollY / max : 0
            setWanted(Math.min(5, Math.floor(progress * 5.5 + 0.08)))
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        return () => {
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onScroll)
        }
    }, [])

    return (
        <div aria-hidden="true" className={'flex flex-col items-end gap-0.5 leading-none ' + className} title="Wanted level rises the further you scroll">
            <span className="font-display text-[1.7rem] font-bold leading-none text-vc-cash hud-text-sm tabular-nums">
                ${cash.toLocaleString('en-US')}
            </span>
            <div className="flex gap-[1px]">
                {[1, 2, 3, 4, 5].map((i) => {
                    // Stars fill from the right, like the HUD.
                    const filled = 6 - i <= wanted
                    return <Star key={`${i}-${filled}`} filled={filled} />
                })}
            </div>
        </div>
    );
}
