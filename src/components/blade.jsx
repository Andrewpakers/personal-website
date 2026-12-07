// A page section introduced like a mission title card.
export default function Blade({ id, kicker, title, tagline, children, className = '' }) {
    return (
        <section id={id} className={'relative mx-auto mt-28 w-full max-w-[1300px] px-4 sm:px-6 ' + className}>
            <header className="mb-12">
                <span className="kicker flex items-center gap-3">
                    <span className="h-[3px] w-10 bg-current" />
                    {kicker}
                </span>
                <div className="mt-2 flex flex-wrap items-end gap-x-6 gap-y-1">
                    <h2 className="font-display text-6xl font-bold uppercase leading-[0.85] hud-text sm:text-7xl">{title}</h2>
                    {tagline && (
                        <span className="-rotate-3 pb-1 font-script text-3xl neon-pink sm:text-4xl">{tagline}</span>
                    )}
                </div>
                <div className="mt-5 h-[3px] w-full bg-gradient-to-r from-vc-pink via-vc-purple/50 to-transparent" />
            </header>
            {children}
        </section>
    );
}
