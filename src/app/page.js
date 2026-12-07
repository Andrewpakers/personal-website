// import chtraiPic from '../assets/images/chtrai4.png'
import SSEPic from '../assets/images/SSE_Assessment.png'
import bcbapic from '../assets/images/bcbahourtracker.png'
import brokenAuthPic from '../assets/images/broken_auth_cover.webp'
import credStuffingPic from '../assets/images/cred_stuffing_cover.webp'
import islandAiPic from '../assets/images/island_ai.jpg'
import aiPlaybookPic from '../assets/images/island_ai_playbook_cover.jpg'
import buyersGuidePic from '../assets/images/island_buyers_guide_cover.jpg'
import jeopardyPic from '../assets/images/jeopardy_bot.png'
import Hero from '@/components/hero'
import Stats from '@/components/stats'
import Item from '@/components/item'
import Blade from '@/components/blade'
import Content from '@/components/content'
import Discipline from '@/components/discipline'
import PostCard from '@/components/postCard'
import getPosts from '@/lib/posts'

export async function generateMetadata() {
  return {
      title: "Andrew Akers",
      description: "Andrew Akers is a a writer, tech enthusiast, programmer, product marketer and creator of content and side projects.",
      openGraph: {
          title: "Andrew Akers",
          description: "Andrew Akers is a a writer, tech enthusiast, programmer, product marketer and creator of content and side projects.",
          url: '/',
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
      }
  }
}

const disciplines = [
  {
    slug: 'analyst-relations',
    title: 'Analyst Relations',
    imgAlt: 'Illustration of a rooftop billboard charting a climb into the leader quadrant at sunset',
    text: 'Briefing industry analysts, preparing for evaluations and turning their research into proof points sellers can use.',
  },
  {
    slug: 'messaging',
    title: 'Messaging',
    imgAlt: 'Illustration of a neon speech bubble sign on an art deco hotel at night',
    text: 'Positioning and messaging that turn technical capability into a story buyers understand and sellers repeat.',
  },
  {
    slug: 'seller-enablement',
    title: 'Seller Enablement',
    imgAlt: 'Illustration of a planning corkboard with photos, sticky notes and red string above a briefcase',
    text: 'Pitch decks, battlecards, demos and training that give the field what it needs to win deals.',
  },
  {
    slug: 'product-launches',
    title: 'Product Launches',
    imgAlt: 'Illustration of a rocket lifting off from a palm-lined beach at sunset',
    text: 'Taking products from roadmap to market, with product, sales, PR and demand gen moving together through launch day.',
  },
  {
    slug: 'competitive-analysis',
    title: 'Competitive Analysis',
    imgAlt: 'Illustration of two supercars racing toward a checkered finish line',
    text: 'Tracking the competition and building the intel, battlecards and win/loss insight that show where we win.',
  },
  {
    slug: 'content-creation',
    title: 'Content Creation',
    imgAlt: 'Illustration of a film camera and clapperboard on a beach at golden hour',
    text: "Whitepapers, buyer's guides, playbooks, blogs and video, written for the people who buy security.",
  },
]

const tilts = [-1, 0.8, -0.6, 0.6, -0.9, 1]

export default async function Home() {
  const posts = await getPosts();
  const orderedPosts = posts.filter(Boolean).sort((a, b) => {
      return new Date(b.date) - new Date(a.date);
  });
  const renderedPosts = orderedPosts.map((post, index) => (
      <PostCard post={post} index={index} key={post.slug} />
  ));
  return (
    <main className='w-full'>
      <Hero />

      <Blade
      id='stats'
      kicker='Player stats'
      title='The Protagonist'
      tagline='ten years in'
      className='!mt-20'>
        <Stats />
      </Blade>

      <Blade
      id='product-marketing'
      kicker='Abilities'
      title='Product Marketing'
      tagline='the day job'>
        <div className='grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3'>
          {disciplines.map((discipline, index) => (
            <Discipline
            key={discipline.slug}
            number={String(index + 1).padStart(2, '0')}
            title={discipline.title}
            image={`/art/pm-${discipline.slug}.svg`}
            imgAlt={discipline.imgAlt}
            tilt={tilts[index]}
            >
              {discipline.text}
            </Discipline>
          ))}
        </div>
      </Blade>

      <Blade
      id='projects'
      kicker='Missions'
      title='Projects'
      tagline='side hustles'>
        <div className='flex flex-col gap-24'>
          {/* <Item
          number='02'
          title='chtr.ai'
          image={chtraiPic}
          imgAlt='Screenshot of chtr-ai, a AI-powered chatroom proof of concept built by Andrew Akers'
          link={'https://chtr-ai.web.app/'}
          >
            <p>Built as a small proof of concept, Chtr.ai is chatroom app with a twist — all chatrooms include AI participants. Powered by OpenAI&apos;s ChatGPT, each bot has a personality and background, and they converse with eachother and human participants seamlessly.</p>
          </Item> */}
          <Item
          number='02'
          title='Jeopardy Bot'
          image={jeopardyPic}
          imgAlt='Illustration of a game show board next to a phone chatting with JeopardyBot, where Claude accepts a disputed answer'
          link={'https://t.me/Jeopardy_Practice_Bot'}
          linkText='Play on Telegram'
          details={[
            { label: 'Type', value: 'Telegram bot' },
            { label: 'Archive', value: 'Every clue since 1983' },
            { label: 'Judge', value: 'Claude' },
          ]}
          >
            <p><a href="https://t.me/Jeopardy_Practice_Bot" className='font-semibold text-vc-teal underline decoration-2 underline-offset-4 hover:text-white'>Jeopardy Bot</a> is a Telegram bot for practicing Jeopardy! with every clue from the show going back to 1983. Most trivia apps stick to multiple choice because free-text answers are hard to grade reliably. Here you type your response, and if the bot marks you wrong, you can dispute it. Claude reviews the dispute and makes the call.</p>
            <p className='mt-4'>I grew up watching Jeopardy! with my grandparents and now watch it with my wife, but I could never find a trivia app that scratched the same itch, so I built one over a weekend. Think you can jailbreak the judge? <a href="https://www.linkedin.com/in/andrewpakers/recent-activity/all/" className='font-semibold text-vc-teal underline decoration-2 underline-offset-4 hover:text-white'>Let me know on LinkedIn</a>.</p>
          </Item>
          <Item
          number='01'
          title='BCBA Hour Tracker'
          image={bcbapic}
          imgAlt='Screenshot of bcbahourtracker.com, a tool for BCBA candidates built by Andrew Akers'
          link={'https://www.bcbahourtracker.com'}
          details={[
            { label: 'Type', value: 'Web app' },
            { label: 'Crew', value: 'BCBA students & supervisors' },
          ]}
          >
            <p><a href="https://www.bcbahourtracker.com" className='font-semibold text-vc-teal underline decoration-2 underline-offset-4 hover:text-white'>BCBA Hour Tracker</a> is a tool to help students studying to become board certified behavior analysts document and plan their fieldwork hours. In addition, it is used by supervisors to managed and track their supervisees.</p>
          </Item>
        </div>
      </Blade>

      <Blade
      id='content'
      kicker='Intel'
      title='Content'
      tagline='on the record'>
        <div className='grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3'>
          <Content
          image={islandAiPic}
          imgAlt='Island Enterprise AI product page image of office chairs scattered across green hills beside a pond'
          link={'https://www.island.io/product/ai'}
          linkText='Explore Island AI'
          label='Product page'
          tilt={1.2}
          text={'Island AI governs every human and AI agent on one platform: block prompt injections, track AI spend and keep a single audit trail.'}
          />
          <Content
          image={aiPlaybookPic}
          imgAlt='Cover of the ebook AI Playbook for Security Teams by Island'
          link={'https://www.island.io/product/ai/ai-playbook-for-security-teams'}
          linkText='Read the playbook'
          label='Playbook'
          tilt={-1}
          text={"Legacy security tools weren't built for agents. This playbook maps the nine AI entry points, closes visibility and control gaps, and shows how to say yes to AI at scale."}
          />
          <Content
          image={buyersGuidePic}
          imgAlt="Cover of The Enterprise Browser Buyer's Guide by Island"
          link={'https://www.island.io/buyers-guide'}
          linkText='Read the guide'
          label="Buyer's guide"
          tilt={0.7}
          text={'What to evaluate, what to ask and how to choose the right enterprise browser, with the key capabilities and tradeoffs experts weigh.'}
          />
          <Content
          image={credStuffingPic}
          imgAlt='Screenshot of the cover of a PDF titled Credential Stuffing Attacks: What Are They and How to Combat Them'
          link={'https://auth0.com/resources/whitepapers/credential-stuffing-attacks/'}
          linkText='Read the whitepaper'
          tilt={-1.5}
          text={"Learn how credential stuffing attacks work, how to detect them, and how to prevent them."}
          />
          <Content
          image={SSEPic}
          imgAlt='Screenshot of the cover of a PDF titled SSE assessment, which is provided to users who complete an interactive assessment on their Security Services Edge capabilities'
          link={'https://www.cisco.com/c/m/en_us/products/security/sse-assessment-tool.html'}
          linkText='Take the assessment'
          label='Assessment'
          tilt={1}
          text={'This interactive assessment evaluates your Security Service Edge (SSE) capabilities and creates a customized report based on your maturity.'}
          />
          <Content
          image={brokenAuthPic}
          imgAlt='Screenshot of the cover of a PDF titled Fixing Broken Auth'
          link={'https://auth0.com/resources/whitepapers/broken-authentication'}
          linkText='Read the whitepaper'
          tilt={-0.8}
          text={'Broken Authentication is the second most critical security risk to applications, according to OWASP. Learn how to prevent it.'}
          />
        </div>
      </Blade>

      <Blade
      id='blog'
      kicker='Latest dispatches'
      title='Blog'
      tagline='straight from the source'>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {renderedPosts}
        </div>
      </Blade>
    </main>
  )
}
