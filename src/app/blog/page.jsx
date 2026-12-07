import getPosts from "@/lib/posts";
import PageBanner from "@/components/pageBanner";
import PostCard from "@/components/postCard";

export async function generateMetadata() {
    return {
        title: "Andrew Akers - Blog",
        description: "Andrew Akers is a a writer, tech enthusiast, programmer, product marketer and creator of content and side projects.",
        openGraph: {
            title: "Andrew Akers - Blog",
            description: "Andrew Akers is a a writer, tech enthusiast, programmer, product marketer and creator of content and side projects.",
            url: '/blog',
            siteName: 'Andrew Akers',
            images: [
            {
                url: '/profile.jpeg',
                width: 800,
                height: 600,
            },
            {
                url: '/profile.jpeg',
                width: 1800,
                height: 1600,
            },
            ],
            locale: 'en_US',
            type: 'website',
        }
    }
}

export default async function Blog() {
    const posts = await getPosts();
    const orderedPosts = posts.filter(Boolean).sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
    });
    const renderedPosts = orderedPosts.map((post, index) => (
        <PostCard post={post} index={index} key={post.slug} />
    ));
    return (
        <main className="w-full">
            <PageBanner kicker="Latest dispatches" title="Blog" tagline="straight from the source">
                <p className="mt-8 max-w-xl bg-black/60 px-5 py-4 text-lg leading-snug text-white backdrop-blur-sm [text-shadow:0_2px_0_#000]">
                    <span className="font-ui font-bold uppercase tracking-wider text-vc-pink">Andrew: </span>
                    Notes on cybersecurity, AI and marketing.
                </p>
                <div className="mt-6 inline-flex items-center gap-3 bg-black px-4 py-1.5 font-ui text-sm font-semibold uppercase tracking-[0.2em] text-vc-teal">
                    Stories collected
                    <span className="text-white">{orderedPosts.length}/{orderedPosts.length}</span>
                </div>
            </PageBanner>
            <div className="mx-auto mt-16 grid max-w-[1300px] gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
                {renderedPosts}
            </div>
        </main>
    );
}
