import Link from 'next/link'
import Image from 'next/image'

// 404, as seen from the wrong end of a respawn.
export default function NotFound() {
  return (
    <main className='relative isolate grid min-h-[78vh] place-items-center overflow-hidden border-b-[5px] border-vc-ink'>
      <div className='absolute inset-0 -z-10 animate-wasted' aria-hidden='true'>
        <Image src='/art/vice-sunset.svg' alt='' fill priority unoptimized className='object-cover object-bottom' />
      </div>
      <div className='absolute inset-0 -z-10 bg-gradient-to-b from-black/40 via-black/10 to-black/60' aria-hidden='true' />
      <div className='px-4 py-20 text-center'>
        <h1 className='animate-slam font-display text-[6.5rem] font-bold uppercase leading-none tracking-wide text-[#d4202f] hud-text [animation-delay:900ms] sm:text-[11rem]'>
          Wasted
        </h1>
        <p className='mt-2 animate-fadeIn font-ui text-xl font-bold uppercase tracking-[0.3em] text-white hud-text-sm [animation-delay:1.6s]'>
          404 · This page doesn&apos;t exist
        </p>
        <div className='mt-10 animate-fadeIn [animation-delay:2s]'>
          <Link href='/' className='btn-vice'>Respawn at home <span aria-hidden='true'>›</span></Link>
        </div>
      </div>
    </main>
  )
}
