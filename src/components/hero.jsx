import Image from "next/image";
import Logo from "./logo";
import { email, linkedIn } from "@/lib/site";
import portrait from '@/assets/images/art/andrew-portrait.jpg'

function MailIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path strokeLinejoin="round" d="M3 6h18v12H3z" />
            <path strokeLinejoin="round" d="M3 6l9 7 9-7" />
        </svg>
    );
}

// A radar panel in the style of the in-game minimap, with a waypoint route.
function Minimap() {
    return (
        <div className="relative h-full w-full bg-[#1c0f33]">
            <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <rect width="200" height="200" fill="#1c0f33" />
                <path d="M0 150 C40 140 60 170 110 160 S170 120 200 130 V200 H0Z" fill="#0f3d52" />
                <path d="M130 0 C120 30 150 50 140 80 S160 110 200 100 V0Z" fill="#0f3d52" />
                <g fill="#2a1850">
                    <rect x="12" y="14" width="34" height="26" /><rect x="56" y="14" width="44" height="26" />
                    <rect x="12" y="52" width="34" height="38" /><rect x="56" y="52" width="20" height="38" />
                    <rect x="86" y="52" width="38" height="20" /><rect x="12" y="102" width="64" height="28" />
                    <rect x="86" y="84" width="38" height="46" />
                </g>
                <g stroke="#7d6a9e" strokeWidth="5" fill="none" strokeLinecap="round">
                    <path d="M0 46H200M0 96H180M51 0V160M81 0V200M130 40L170 200" />
                </g>
                <g stroke="#a594c2" strokeWidth="2" fill="none">
                    <path d="M0 46H200M0 96H180M51 0V160M81 0V200M130 40L170 200" />
                </g>
                <path className="[stroke-dasharray:6_5] animate-[dash_1.2s_linear_infinite]" d="M81 150V96H130L141 46" stroke="#ff4f9a" strokeWidth="5" fill="none" strokeLinejoin="round" />
                <circle cx="141" cy="46" r="9" fill="#ffd166" stroke="#0a0416" strokeWidth="3" />
                <path d="M81 140l-8 16 8-4 8 4z" fill="#fff" stroke="#0a0416" strokeWidth="2" strokeLinejoin="round" />
            </svg>
            <span className="absolute left-2 top-2 bg-black/70 px-1.5 py-0.5 font-ui text-[10px] font-bold uppercase tracking-[0.2em] text-vc-gold sm:text-xs">Waypoint set</span>
            <div className="absolute inset-x-2 bottom-2 flex gap-1">
                <span className="h-2 flex-[3] border border-black bg-vc-cash" />
                <span className="h-2 flex-[2] border border-black bg-vc-cyan" />
            </div>
        </div>
    );
}

function Collage() {
    return (
        <div className="relative mx-auto w-full max-w-[560px] animate-fadeInRight [animation-delay:150ms]">
            <div className="hatch absolute inset-0 translate-x-4 translate-y-4 text-vc-pink/70" aria-hidden="true" />
            <div className="relative grid aspect-[1/1.05] rotate-[1.5deg] grid-cols-[1.9fr_1fr] grid-rows-[1.35fr_1fr] gap-2 border-[6px] border-vc-ink bg-vc-ink shadow-[0_30px_60px_rgba(0,0,0,0.5)] sm:gap-2.5">
                <div className="group relative overflow-hidden">
                    <Image
                        src={portrait}
                        alt="Andrew Akers drawn as a game character: sunglasses on, grinning back at the camera from a mountain top, lit by a pink and orange sunset."
                        fill
                        priority
                        sizes="(min-width: 1024px) 360px, 60vw"
                        placeholder="blur"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute bottom-1 left-3 -rotate-6 font-script text-5xl text-white drop-shadow-[3px_3px_0_#c3218a] sm:text-6xl">Andrew</span>
                </div>
                <div className="group relative overflow-hidden">
                    <Image src="/art/deco-hotel.svg" alt="" fill unoptimized className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute left-1/2 top-[27%] -translate-x-1/2 rounded-md border-2 border-vc-teal/70 bg-vc-ink/[0.85] px-2.5 pb-1 font-script text-2xl animate-flicker neon-teal shadow-[0_0_18px_rgba(41,240,224,0.45)] sm:text-3xl">Akers</span>
                </div>
                <div className="group relative overflow-hidden">
                    <Image src="/art/causeway.svg" alt="" fill unoptimized className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="relative overflow-hidden">
                    <Minimap />
                </div>
            </div>
        </div>
    );
}

export default function Hero() {
    return (
        <section className="relative isolate overflow-hidden border-b-[5px] border-vc-ink">
            <div className="absolute inset-0 -z-10" aria-hidden="true">
                <Image src="/art/vice-sunset.svg" alt="" fill priority unoptimized className="animate-drift object-cover object-bottom" />
                <div className="absolute inset-0 bg-gradient-to-r from-vc-night/[0.85] via-vc-night/[0.35] to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-vc-night to-transparent" />
            </div>

            <div className="mx-auto grid max-w-[1300px] items-center gap-14 px-4 pb-28 pt-12 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pb-36 lg:pt-20">
                <div className="animate-fadeInLeft">
                    <p className="kicker mb-8 flex items-center gap-3 text-vc-gold">
                        <span className="h-[3px] w-10 bg-current" />
                        Now playing
                    </p>
                    <h1 className="pt-4">
                        <Logo />
                    </h1>
                    <p className="mt-10 max-w-xl bg-black/[0.55] px-5 py-4 text-xl font-medium leading-snug text-white backdrop-blur-sm [text-shadow:0_2px_0_#000] sm:text-2xl">
                        <span className="font-ui font-bold uppercase tracking-wider text-vc-pink">Andrew: </span>
                        Hey there. I&apos;m Andrew. I&apos;m a writer, tech enthusiast, programmer, product marketer and creator of content and side projects.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <a href={`mailto:${email}`} className="btn-vice">
                            <span className="keycap"><MailIcon /></span>
                            Email
                        </a>
                        <a href={linkedIn} className="btn-ghost-vice">
                            <span className="keycap">in</span>
                            LinkedIn
                        </a>
                    </div>
                </div>
                <Collage />
            </div>

            <div className="absolute bottom-6 left-6 hidden items-stretch border-[3px] border-vc-ink bg-white font-ui uppercase text-vc-ink shadow-panel lg:flex" aria-label="Rated 10+ years in cybersecurity">
                <div className="flex flex-col items-center justify-center bg-vc-ink px-3 py-1.5 text-white">
                    <span className="text-[10px] font-bold tracking-[0.2em]">Rated</span>
                    <span className="font-display text-3xl leading-none">10+</span>
                    <span className="text-[10px] font-bold tracking-[0.2em]">Years</span>
                </div>
                <ul className="flex flex-col justify-center px-3 text-xs font-bold leading-tight tracking-wider">
                    <li>Cybersecurity</li>
                    <li>Product Marketing</li>
                    <li>Code &amp; Side Projects</li>
                </ul>
            </div>
        </section>
    );
}
