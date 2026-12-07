import Image from "next/image";

// Sunset banner used at the top of inner pages.
export default function PageBanner({ kicker, title, tagline, children }) {
    return (
        <section className="relative isolate overflow-hidden border-b-[5px] border-vc-ink">
            <div className="absolute inset-0 -z-10" aria-hidden="true">
                <Image src="/art/vice-sunset.svg" alt="" fill priority unoptimized className="object-cover object-[50%_70%]" />
                <div className="absolute inset-0 bg-gradient-to-r from-vc-night/90 via-vc-night/50 to-vc-night/10" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-vc-night/80 to-transparent" />
            </div>
            <div className="mx-auto max-w-[1300px] px-4 py-20 sm:px-6 sm:py-28">
                <span className="kicker flex items-center gap-3 text-vc-gold">
                    <span className="h-[3px] w-10 bg-current" />
                    {kicker}
                </span>
                <div className="mt-3 flex flex-wrap items-end gap-x-6 gap-y-2 animate-fadeInLeft">
                    <h1 className="font-display text-7xl font-bold uppercase leading-[0.85] hud-text sm:text-8xl">{title}</h1>
                    {tagline && <span className="-rotate-3 pb-2 font-script text-4xl neon-pink sm:text-5xl">{tagline}</span>}
                </div>
                {children}
            </div>
        </section>
    );
}
