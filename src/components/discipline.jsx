import Image from "next/image";

// One product marketing discipline, presented as an unlocked ability card.
export default function Discipline({ number, title, image, imgAlt = "", children, tilt = 0, className = "" }) {
    return (
        <article className={'group ' + className}>
            <div
                className="gta-panel flex h-full flex-col transition-transform duration-300 group-hover:!rotate-0 group-hover:-translate-y-2 group-hover:shadow-panel-teal"
                style={{ transform: `rotate(${tilt}deg)` }}
            >
                <div className="relative aspect-[3/2] overflow-hidden">
                    <Image
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        src={image}
                        fill
                        unoptimized
                        alt={imgAlt}
                    />
                    <span className="absolute left-0 top-4 bg-vc-teal px-3 py-1 font-ui text-sm font-bold uppercase tracking-[0.2em] text-vc-ink">
                        Skill {number}
                    </span>
                </div>
                <div className="flex-1 border-t-[5px] border-vc-ink bg-black px-5 pb-6 pt-4">
                    <h3 className="font-display text-4xl font-bold uppercase leading-[0.95] text-white drop-shadow-[3px_3px_0_#0a0416]">{title}</h3>
                    <p className="mt-3 leading-relaxed text-white/75">{children}</p>
                </div>
            </div>
        </article>
    );
}
