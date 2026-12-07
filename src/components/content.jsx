import Image from "next/image";

// A piece of published work, filed like an intel dossier.
export default function Content({ image, imgAlt = "", link, linkText = "View", label = 'Whitepaper', text, tilt = 0, className = "" }) {
    return (
        <article className={'group flex flex-col ' + className}>
            <a href={link} className="block" tabIndex={-1} aria-hidden="true">
                <div
                    className="gta-panel transition-transform duration-300 group-hover:!rotate-0 group-hover:-translate-y-2 group-hover:shadow-panel-pink"
                    style={{ transform: `rotate(${tilt}deg)` }}
                >
                    <div className="relative aspect-[4/5] overflow-hidden bg-vc-plum">
                        <div className="hatch absolute inset-0 text-white/[0.05]" />
                        <div className="absolute inset-x-8 bottom-8 top-14">
                            <Image
                                className="object-contain drop-shadow-[6px_6px_0_#0a0416] transition-transform duration-500 group-hover:scale-105"
                                src={image}
                                fill
                                sizes="(min-width: 1024px) 320px, 80vw"
                                placeholder="blur"
                                alt={imgAlt}
                            />
                        </div>
                        <span className="absolute left-0 top-4 bg-vc-gold px-3 py-1 font-ui text-sm font-bold uppercase tracking-[0.2em] text-vc-ink">{label}</span>
                    </div>
                </div>
            </a>
            <p className="mt-6 flex-1 text-[1.05rem] leading-relaxed text-white/80">{text}</p>
            <a href={link} className="btn-vice mt-5 w-fit">{linkText} <span aria-hidden="true">›</span></a>
        </article>
    );
}
