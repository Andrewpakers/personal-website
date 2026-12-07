'use client'
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// End-of-article card that slams in like the mission complete screen.
export default function MissionPassed() {
    const ref = useRef(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setShown(true);
                observer.disconnect();
            }
        }, { threshold: 0.4 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={ref} className="mx-auto mt-24 max-w-[900px] px-4 text-center" aria-label="End of story">
            <div className="mx-auto h-[3px] w-full max-w-[760px] bg-gradient-to-r from-transparent via-vc-pink to-transparent" />
            <div className={'pt-14 ' + (shown ? 'animate-slam' : 'opacity-0')}>
                <p className="font-display text-6xl font-bold uppercase leading-none hud-text text-vc-gold sm:text-8xl">Mission passed!</p>
                <p className="mt-4 font-ui text-xl font-bold uppercase tracking-[0.35em] text-white">Respect +</p>
            </div>
            <div className={'mt-10 flex flex-wrap justify-center gap-4 ' + (shown ? 'animate-fadeInTop [animation-delay:450ms]' : 'opacity-0')}>
                <Link href="/blog" className="btn-vice">More stories <span aria-hidden="true">›</span></Link>
                <Link href="/" className="btn-ghost-vice">Back to home</Link>
            </div>
        </section>
    );
}
