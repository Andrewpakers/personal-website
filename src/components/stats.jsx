// Character sheet laid out like the in-game Stats screen.
const skills = [
    { label: 'Product Marketing', value: 95 },
    { label: 'Cybersecurity', value: 90 },
    { label: 'Writing', value: 88 },
    { label: 'Content Creation', value: 85 },
    { label: 'Programming', value: 72 },
];

const profile = [
    { label: 'Occupation', value: 'Product Marketing Manager' },
    { label: 'Industry', value: 'Cybersecurity' },
    { label: 'Experience', value: '10 years' },
    { label: 'Side quests', value: 'Writing · Code · Content' },
];

function SkillBar({ label, value }) {
    return (
        <li className="flex flex-col gap-1.5">
            <div className="flex justify-between font-ui text-lg font-semibold uppercase tracking-wider text-white">
                <span>{label}</span>
            </div>
            <div className="flex gap-1" role="img" aria-label={`${label}: ${value} out of 100`}>
                {Array.from({ length: 5 }, (_, i) => {
                    const fill = Math.max(0, Math.min(1, value / 20 - i));
                    return (
                        <span key={i} className="h-3 flex-1 border-2 border-black bg-white/[0.15]">
                            <span className="block h-full bg-gradient-to-r from-vc-orange to-vc-pink" style={{ width: `${fill * 100}%` }} />
                        </span>
                    );
                })}
            </div>
        </li>
    );
}

export default function Stats() {
    return (
        <div className="grid gap-8 lg:grid-cols-[1fr_1.25fr]">
            <div className="gta-panel bg-black/70">
                <div className="relative bg-sunset-x px-5 py-4">
                    <span className="font-script text-4xl text-white drop-shadow-[2px_2px_0_#0a0416]">Andrew Akers</span>
                </div>
                <div className="flex justify-between bg-black px-5 py-1.5 font-ui text-sm font-semibold uppercase tracking-wider text-vc-teal">
                    <span>Character</span>
                    <span>Protagonist</span>
                </div>
                <dl className="flex flex-col gap-[2px] bg-vc-ink">
                    {profile.map((row) => (
                        <div key={row.label} className="flex items-center justify-between gap-6 bg-white/[0.04] px-5 py-3">
                            <dt className="font-ui text-base font-semibold uppercase tracking-wider text-white/60">{row.label}</dt>
                            <dd className="text-right font-ui text-lg font-bold uppercase tracking-wide text-white">{row.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
            <div className="gta-panel bg-black/70 p-6 sm:p-8">
                <ul className="flex flex-col gap-5">
                    {skills.map((skill) => <SkillBar key={skill.label} {...skill} />)}
                </ul>
            </div>
        </div>
    );
}
