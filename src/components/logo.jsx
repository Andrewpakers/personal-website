// "ANDREW AKERS" stacked over a giant sunset "AA", in the spirit of the VI lockup.
export default function Logo({ size = 'lg', className = '' }) {
    if (size === 'sm') {
        return (
            <span className={'flex items-center gap-2 ' + className}>
                <span className="font-logo text-[2.1rem] font-black leading-none tracking-[-0.06em] text-sunset drop-shadow-[2px_2px_0_#0a0416]">AA</span>
                <span className="flex flex-col font-display text-[0.95rem] font-bold uppercase leading-[0.85] tracking-wide text-white">
                    <span>Andrew</span>
                    <span>Akers</span>
                </span>
            </span>
        );
    }
    return (
        <span className={'relative inline-block select-none ' + className}>
            <span aria-hidden="true" className="block font-logo text-[9.5rem] font-black leading-[0.78] tracking-[-0.07em] text-sunset drop-shadow-[7px_7px_0_#0a0416] sm:text-[13rem] lg:text-[15rem]">
                AA
            </span>
            <span className="absolute left-[3%] top-[-6%] flex flex-col font-display text-[2.1rem] font-bold uppercase leading-[0.8] hud-text sm:text-[2.9rem] lg:text-[3.3rem]">
                <span>Andrew</span>
                <span>Akers</span>
            </span>
        </span>
    );
}
