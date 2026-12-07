'use client'
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./logo";
import Hud from "./hud";
import { socials } from "@/lib/site";

const tabs = [
    { label: 'Home', href: '/', match: (path) => path === '/' },
    { label: 'Marketing', href: '/#product-marketing' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Content', href: '/#content' },
    { label: 'Blog', href: '/blog', match: (path) => path.startsWith('/blog') },
];

function ChevronDown({ className = '' }) {
    return (
        <svg viewBox="0 0 20 20" fill="currentColor" className={'h-4 w-4 ' + className} aria-hidden="true">
            <path fillRule="evenodd" d="M5.2 7.2a1 1 0 011.4 0L10 10.6l3.4-3.4a1 1 0 111.4 1.4l-4.1 4.1a1 1 0 01-1.4 0L5.2 8.6a1 1 0 010-1.4z" clipRule="evenodd" />
        </svg>
    );
}

// The social list is drawn like an in-game interaction menu.
function SocialMenu({ onPick }) {
    return (
        <div className="w-72 border-[3px] border-vc-ink shadow-panel">
            <div className="relative h-20 overflow-hidden">
                <Image src="/art/causeway.svg" alt="" fill unoptimized className="object-cover" />
                <span className="absolute inset-0 grid place-items-center font-script text-5xl text-white drop-shadow-[3px_3px_0_#0a0416]">Social</span>
            </div>
            <div className="flex justify-between bg-black px-4 py-1.5 font-ui text-sm font-semibold uppercase tracking-wider text-vc-teal">
                <span>Contacts</span>
                <span>{socials.length}/{socials.length}</span>
            </div>
            <ul className="bg-vc-ink/80 backdrop-blur-md">
                {socials.map((social) => (
                    <li key={social.label}>
                        <a href={social.href} onClick={onPick} className="menu-row group">
                            <span>{social.label}</span>
                            <span className="font-sans text-xs normal-case tracking-normal text-white/60 group-hover:text-vc-ink/70">{social.handle}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function Navbar() {
    const pathname = usePathname() || '/';
    const [socialOpen, setSocialOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const socialRef = useRef(null);

    useEffect(() => {
        setSocialOpen(false);
        setMobileOpen(false);
    }, [pathname]);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') {
                setSocialOpen(false);
                setMobileOpen(false);
            }
        };
        const onClick = (e) => {
            if (socialRef.current && !socialRef.current.contains(e.target)) setSocialOpen(false);
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('mousedown', onClick);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('mousedown', onClick);
        };
    }, []);

    return (
        <header className="sticky top-0 z-50 animate-fadeIn">
            <div className="h-1 bg-sunset-x" />
            <div className="border-b-[3px] border-vc-ink bg-vc-ink/80 backdrop-blur-md">
                <nav className="mx-auto flex h-[var(--nav-h)] max-w-[1400px] items-center gap-4 px-4 sm:px-6" aria-label="Main">
                    <Link href="/" aria-label="Andrew Akers, home" className="shrink-0 transition-transform hover:-rotate-2 hover:scale-105">
                        <Logo size="sm" />
                    </Link>

                    <ul className="ml-auto hidden items-stretch gap-1 lg:flex">
                        {tabs.map((tab) => {
                            const active = tab.match?.(pathname);
                            return (
                                <li key={tab.label}>
                                    <Link
                                        href={tab.href}
                                        aria-current={active ? 'page' : undefined}
                                        className={'block px-4 py-2 font-ui text-[1.05rem] font-semibold uppercase tracking-wider transition-colors '
                                            + (active
                                                ? 'bg-white text-vc-ink shadow-[inset_0_4px_0_#ff4f9a]'
                                                : 'bg-black/60 text-white/90 shadow-[inset_0_4px_0_rgba(255,255,255,0.08)] hover:bg-white/[0.15] hover:text-white')}
                                    >
                                        {tab.label}
                                    </Link>
                                </li>
                            );
                        })}
                        <li ref={socialRef} className="relative">
                            <button
                                type="button"
                                aria-expanded={socialOpen}
                                aria-haspopup="true"
                                onClick={() => setSocialOpen((open) => !open)}
                                className={'flex h-full items-center gap-1 px-4 py-2 font-ui text-[1.05rem] font-semibold uppercase tracking-wider transition-colors '
                                    + (socialOpen
                                        ? 'bg-white text-vc-ink shadow-[inset_0_4px_0_#29f0e0]'
                                        : 'bg-black/60 text-white/90 shadow-[inset_0_4px_0_rgba(255,255,255,0.08)] hover:bg-white/[0.15] hover:text-white')}
                            >
                                Social <ChevronDown className={'transition-transform ' + (socialOpen ? 'rotate-180' : '')} />
                            </button>
                            {socialOpen && (
                                <div className="absolute right-0 top-full mt-3 animate-fadeInBottom">
                                    <SocialMenu onPick={() => setSocialOpen(false)} />
                                </div>
                            )}
                        </li>
                    </ul>

                    <Hud className="ml-auto hidden sm:flex lg:ml-6" />

                    <button
                        type="button"
                        className="ml-auto grid h-11 w-11 place-items-center border-[3px] border-white/80 bg-black/50 text-white sm:ml-4 lg:hidden"
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-menu"
                        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                        onClick={() => setMobileOpen((open) => !open)}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            {mobileOpen
                                ? <path strokeLinecap="square" strokeWidth="2.5" d="M6 6l12 12M18 6L6 18" />
                                : <path strokeLinecap="square" strokeWidth="2.5" d="M4 6h16M4 12h10M4 18h16" />}
                        </svg>
                    </button>
                </nav>
            </div>

            {mobileOpen && (
                <div id="mobile-menu" className="animate-fadeInBottom border-b-[3px] border-vc-ink bg-vc-ink/95 px-4 pb-6 pt-4 backdrop-blur-md lg:hidden">
                    <div className="flex justify-between bg-black px-4 py-1.5 font-ui text-sm font-semibold uppercase tracking-wider text-vc-pink">
                        <span>Pause Menu</span>
                        <span>Map</span>
                    </div>
                    <ul className="flex flex-col gap-[2px]">
                        {tabs.map((tab) => (
                            <li key={tab.label}>
                                <Link href={tab.href} onClick={() => setMobileOpen(false)} className={'menu-row ' + (tab.match?.(pathname) ? '!bg-white !text-vc-ink' : '')}>
                                    {tab.label}
                                    <span aria-hidden="true">›</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 flex justify-between bg-black px-4 py-1.5 font-ui text-sm font-semibold uppercase tracking-wider text-vc-teal">
                        <span>Contacts</span>
                        <span>{socials.length}/{socials.length}</span>
                    </div>
                    <ul className="flex flex-col gap-[2px]">
                        {socials.map((social) => (
                            <li key={social.label}>
                                <a href={social.href} className="menu-row">
                                    {social.label}
                                    <span className="font-sans text-xs normal-case tracking-normal opacity-60">{social.handle}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
}

export default Navbar;
