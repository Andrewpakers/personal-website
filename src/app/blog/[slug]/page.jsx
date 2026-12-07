import { getPost } from '@/lib/posts'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import './post.css'
import portrait from '/src/assets/images/art/andrew-portrait.jpg'
import Image from 'next/image'
import MissionPassed from '@/components/missionPassed'
import formatDate from '@/lib/formatDate'


export async function generateMetadata({ params, searchParams }, parent) {
    const post = await getPost(params.slug)


    return {
      title: post?.title,
      description: post?.description,
      openGraph: {
        title: post?.title,
        description: post?.description,
        url: '/blog/' + post?.slug,
        siteName: 'Andrew Akers',
        images: [
          {
            url: post?.shareImg,
            width: 800,
            height: 600,
          },
          {
            url: post?.shareImg,
            width: 1800,
            height: 1600,
          },
        ],
        locale: 'en_US',
        type: 'website',
      },
    }
  }

export default async function PostPage({
  params,
}) {
  const post = await getPost(params.slug)
  // notFound is a Next.js utility
  if (!post) return notFound()

  return (
    <main className='w-full'>
      <header className='relative isolate overflow-hidden border-b-[5px] border-vc-ink'>
        <div className='absolute inset-0 -z-10' aria-hidden='true'>
          <Image src='/art/vice-sunset.svg' alt='' fill priority unoptimized className='object-cover object-[50%_70%]' />
          <div className='absolute inset-0 bg-gradient-to-r from-vc-night/95 via-vc-night/75 to-vc-night/40' />
        </div>
        <div className='mx-auto grid max-w-[1300px] items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.3fr_1fr]'>
          <div className='animate-fadeInLeft'>
            <Link href='/blog' className='kicker inline-flex items-center gap-3 text-vc-gold hover:text-white'>
              <span aria-hidden='true'>‹</span> Back to blog
            </Link>
            <h1 className='mt-5 font-display text-5xl font-bold uppercase leading-[0.9] hud-text sm:text-7xl'>{post?.title}</h1>
            <p className='mt-6 max-w-2xl text-xl leading-snug text-white/90'>{post?.description}</p>
            <div className='mt-8 flex items-center gap-4'>
              <Image className='h-16 w-16 rounded-full border-[3px] border-vc-pink object-cover shadow-[3px_3px_0_#0a0416]' width={64} height={64} src={portrait} alt='' />
              <div className='flex flex-col font-ui uppercase tracking-wider'>
                <span className='text-lg font-bold text-white'>{post?.author}</span>
                <span className='text-sm font-semibold text-vc-gold'>{formatDate(post?.date)}</span>
              </div>
            </div>
          </div>
          <div className='gta-panel relative aspect-[16/10] rotate-[1.5deg] animate-fadeInRight'>
            <Image src={post?.shareImg} alt='' fill priority sizes='(min-width: 1024px) 500px, 100vw' className='object-cover' />
          </div>
        </div>
      </header>
      <article className='post-body prose prose-lg prose-invert mx-auto mt-16 max-w-[760px] px-4 sm:px-6'>
        {post?.body}
      </article>
      <MissionPassed />
    </main>
  )
}
