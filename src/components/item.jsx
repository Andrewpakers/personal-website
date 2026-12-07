import Image from "next/image";

// A project presented as a mission briefing next to its "screenshot" panel.
export default function Item({ children, number, title, details = [], image, imgAlt = "", link, linkText = 'Start mission', className = "" }) {
    const host = link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
    return (
        <article className={'grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] ' + className}>
            <div className="gta-panel bg-black/75">
                <div className="relative overflow-hidden bg-sunset-x px-6 pb-5 pt-4">
                    <span className="font-ui text-sm font-bold uppercase tracking-[0.3em] text-vc-ink/80">Mission {number}</span>
                    <h3 className="font-display text-5xl font-bold uppercase leading-[0.9] text-white drop-shadow-[3px_3px_0_#0a0416]">
                        <a href={link} className="hover:underline hover:decoration-4">{title}</a>
                    </h3>
                </div>
                <div className="flex justify-between bg-black px-6 py-1.5 font-ui text-sm font-semibold uppercase tracking-wider text-vc-gold">
                    <span>Objective</span>
                    <span>{host}</span>
                </div>
                <div className="px-6 py-6 text-lg leading-relaxed text-white/[0.85]">
                    {children}
                </div>
                {details.length > 0 && (
                    <dl className="mx-6 mb-6 flex flex-col gap-[2px]">
                        {details.map((detail) => (
                            <div key={detail.label} className="flex justify-between gap-6 bg-white/[0.06] px-4 py-2 font-ui uppercase tracking-wider">
                                <dt className="text-white/60">{detail.label}</dt>
                                <dd className="text-right font-bold text-white">{detail.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                <div className="px-6 pb-7">
                    <a href={link} className="btn-vice">{linkText} <span aria-hidden="true">›</span></a>
                </div>
            </div>
            <a href={link} className="group relative block" aria-label={`Visit ${title}`}>
                <div className="hatch absolute inset-0 translate-x-4 translate-y-4 text-vc-teal/60" aria-hidden="true" />
                <div className="gta-panel rotate-[1.5deg] transition-transform duration-300 group-hover:rotate-0 group-hover:scale-[1.02]">
                    <div className="flex items-center gap-2 border-b-[3px] border-vc-ink bg-vc-plum px-3 py-2">
                        <span className="h-3 w-3 rounded-full bg-vc-pink" />
                        <span className="h-3 w-3 rounded-full bg-vc-gold" />
                        <span className="h-3 w-3 rounded-full bg-vc-teal" />
                        <span className="ml-3 truncate font-ui text-sm font-semibold tracking-wider text-white/70">{host}</span>
                    </div>
                    <Image
                        className={'h-auto w-full'}
                        src={image}
                        sizes="(min-width: 1024px) 680px, 100vw"
                        placeholder="blur"
                        alt={imgAlt} />
                    <div className="scanlines pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
                </div>
            </a>
        </article>
    );
}
