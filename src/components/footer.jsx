import Link from "next/link";
import Image from "next/image";
import Logo from "./logo";
import { email, socials } from "@/lib/site";

export default function Footer() {
    return (
        <footer className="relative mt-28">
            <div className="relative aspect-[1600/260] min-h-[110px] w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-vc-magenta/40 via-vc-purple/10 to-transparent" aria-hidden="true" />
                <Image src="/art/skyline-strip.svg" alt="" fill unoptimized className="object-cover object-bottom" />
            </div>
            <div className="bg-[#1a0833]">
                <div className="mx-auto flex max-w-[1300px] flex-col gap-10 px-6 pb-10 pt-6 md:flex-row md:items-end md:justify-between">
                    <div className="flex flex-col gap-4">
                        <Link href="/" aria-label="Andrew Akers, home" className="w-fit">
                            <Logo size="sm" />
                        </Link>
                        <p className="font-script text-4xl neon-pink">Thanks for playing.</p>
                        <a href={`mailto:${email}`} className="w-fit font-ui text-lg font-semibold uppercase tracking-wider text-white/80 hover:text-vc-teal">
                            {email}
                        </a>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                        {socials.map((social) => (
                            <li key={social.label}>
                                <a href={social.href} className="btn-ghost-vice !px-4 !py-1.5 !text-base">
                                    {social.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="border-t border-white/10">
                    <div className="mx-auto flex max-w-[1300px] flex-col gap-2 px-6 py-5 font-ui text-sm uppercase tracking-wider text-white/[0.45] sm:flex-row sm:justify-between">
                        <span>© {new Date().getFullYear()} Andrew Akers</span>
                        <span>Fan-made tribute. Not affiliated with Rockstar Games.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
