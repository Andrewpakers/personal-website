import Image from "next/image";
import Link from "next/link";
import formatDate from "@/lib/formatDate";

// Blog post card: a loading-screen panel over a postcard-style caption.
export default function PostCard({ post, index = 0 }) {
    const tilt = [-1.2, 0.8, -0.6][index % 3];
    return (
        <Link href={`/blog/${post?.slug}`} className="group block h-full">
            <article
                className="gta-panel flex h-full flex-col transition-all duration-300 group-hover:!rotate-0 group-hover:-translate-y-2 group-hover:shadow-panel-pink"
                style={{ transform: `rotate(${tilt}deg)` }}
            >
                <div className="relative aspect-[16/10] overflow-hidden border-b-[5px] border-vc-ink">
                    <Image
                        src={post?.shareImg}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-0 top-4 bg-vc-pink px-3 py-1 font-ui text-sm font-bold uppercase tracking-[0.2em] text-vc-ink">
                        {formatDate(post?.date)}
                    </span>
                </div>
                <div className="flex flex-1 flex-col bg-vc-cream p-6 text-vc-ink">
                    <h3 className="font-display text-[2rem] font-bold uppercase leading-[0.92]">{post?.title}</h3>
                    <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-vc-ink/75">{post?.description}</p>
                    <div className="mt-5 flex items-center justify-between font-ui text-sm font-bold uppercase tracking-wider">
                        <span className="text-vc-ink/60">{post?.author}</span>
                        <span className="text-vc-magenta transition-transform group-hover:translate-x-1">Read story ›</span>
                    </div>
                </div>
            </article>
        </Link>
    );
}
