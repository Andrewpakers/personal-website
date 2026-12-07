// import chtraiPic from '../assets/images/chtrai4.png'
import SSEPic from '../assets/images/SSE_Assessment.png'
import bcbapic from '../assets/images/bcbahourtracker.png'
import brokenAuthPic from '../assets/images/broken_auth_cover.webp'
import credStuffingPic from '../assets/images/cred_stuffing_cover.webp'
import Hero from '@/components/hero'
import Stats from '@/components/stats'
import Item from '@/components/item'
import Blade from '@/components/blade'
import Content from '@/components/content'
import ContentVideo from '@/components/contentVideo'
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

const videoProps = {
  opts: {
    height: '350',
    width: '600',
    playerVars: {
      autoplay: 0,
    },
  },
}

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
        <div className='mt-24'>
          <h3 className='mb-8 flex items-center gap-4 font-ui text-2xl font-bold uppercase tracking-[0.2em] text-white'>
            <span className='h-3 w-3 animate-pulse rounded-full bg-vc-blood' />
            Video Content
          </h3>
          <div className='grid gap-10 lg:grid-cols-2'>
            <ContentVideo
            videoID={'EiQ7JfmNMWU'}
            channel='Kubernetes security'
            text={'Kubernetes is a lynchpin for the majority of container deployments, but it is also a major target for attackers'}
            videoProps={videoProps}
            />
            <ContentVideo
            videoID={'feP745bb0YQ'}
            channel='Cisco Stealthwatch Cloud'
            text={'Cisco Stealthwatch Cloud provides visibility and threat detection across your public cloud, private network, and hybrid environment.'}
            videoProps={videoProps}
            />
          </div>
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
