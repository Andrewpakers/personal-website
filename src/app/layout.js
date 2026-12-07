import './globals.css'
import { Inter, Passion_One, Rubik, Barlow_Condensed, Yellowtail } from 'next/font/google'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Analytics } from '@vercel/analytics/react';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' })
const passionOne = Passion_One({ subsets: ['latin'], weight: ['400', '700', '900'], variable: '--font-display' })
const rubik = Rubik({ subsets: ['latin'], weight: ['800', '900'], variable: '--font-logo' })
const barlowCondensed = Barlow_Condensed({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-ui' })
const yellowtail = Yellowtail({ subsets: ['latin'], weight: '400', variable: '--font-script' })

const fontVariables = [inter, passionOne, rubik, barlowCondensed, yellowtail].map((font) => font.variable).join(' ')

export const metadata = {
  title: 'Andrew Akers',
  description: 'Andrew Akers is a product marketing manager with 10 years of experience in the cybersecurity industry',
  metadataBase: new URL('https://www.andrewakers.dev/'),
  themeColor: '#120827',
  openGraph: {
    title: "Andrew Akers",
    description: "Andrew Akers is a a writer, tech enthusiast, programmer, product marketer and creator of content and side projects.",
    // url: 'https://nextjs.org',
    siteName: 'Andrew Akers',
    images: [
    {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Andrew Akers, drawn as a Vice City game character in front of a sunset skyline',
    },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-white focus:px-4 focus:py-2 focus:font-ui focus:font-bold focus:uppercase focus:text-vc-ink">
          Skip to content
        </a>
        <Navbar />
        <div id="main" className="w-full">
          {children}
        </div>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
