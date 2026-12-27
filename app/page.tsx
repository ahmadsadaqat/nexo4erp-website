import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { BLOG_POSTS, PACKAGE_TIERS, TESTIMONIALS } from '@/lib/constants'
import { industries } from './industries/catalog'
import { services } from '@/lib/services'
import HomeMotion from '@/components/showcase/HomeMotion'
import ServiceStage from '@/components/showcase/ServiceStage'
import IndustryRail from '@/components/showcase/IndustryRail'

export const metadata = { alternates: { canonical: '/' } }

const featuredIds = ['manufacturing', 'oil-gas', 'financial-services', 'retail', 'healthcare']
const featuredIndustries = industries.filter(i => featuredIds.includes(i.id))
  .sort((a, b) => featuredIds.indexOf(a.id) - featuredIds.indexOf(b.id))

export default function HomePage() {
  const client = TESTIMONIALS[0]
  return (
    <HomeMotion>
      <ServiceStage />
      <IndustryRail story={
        <>
          <h2><span>One order.</span> <span>Every team.</span></h2>
          <div className="nx-story-copy">
            <p>Sales confirms the order. Dispatch sees what to ship. Finance invoices the delivered quantity.</p>
            <Link href="/features">Explore ERPNext features <ArrowUpRight size={17} /></Link>
          </div>
          <div className="nx-numbers">
            <Link href="/industries">{industries.length}<span>Industries</span></Link>
            <Link href="/services">{services.length}<span>Services</span></Link>
            <Link href="/pricing">{PACKAGE_TIERS.length}<span>Editions</span></Link>
          </div>
        </>
      }>
        {featuredIndustries.map(industry => (
            <Link key={industry.id} className="nx-project" href={'/industries/' + industry.id}>
              <Image src={industry.image} alt="" fill sizes="(max-width: 820px) 76vw, 43vw" />
              <small>{industry.modules.slice(0, 2).join(' · ')}</small>
              <h3>{industry.name}<ArrowUpRight /></h3>
            </Link>
          ))}
      </IndustryRail>
      <section className="nx-quote nx-panel" id="testimonials">
        <div className="nx-label">Client stories</div>
        <blockquote>“{client.quote}”</blockquote>
        <p>{client.name} <span>{client.role}</span></p>
        <Link className="nx-btn nx-black" href="/testimonials">More client stories <ArrowRight size={17} /></Link>
      </section>
      <section className="nx-insights" id="blog">
        <div className="nx-mosaic">
          {BLOG_POSTS.slice(0, 4).map(post => (
            <Link href={'/blog/' + post.id} key={post.id}>
              <Image src={post.image} alt="" fill sizes="(max-width: 740px) 42vw, 25vw" />
              <span>{post.title}</span>
            </Link>
          ))}
          <div>
            <h2>Our insights</h2>
            <p>Practical guides to ERP selection, costs and rollout.</p>
            <Link href="/blog" className="nx-btn nx-ghost">All articles <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>
      <section className="nx-close nx-panel" id="contact">
        <div>
          <h2>Tell us how<br />you work.<span>We’ll show you<br />ERPNext.</span></h2>
          <p>Book a free consultation with our team.</p>
          <Link className="nx-btn" href="/contact">Get in touch <ArrowRight size={18} /></Link>
        </div>
        <div className="nx-symbol" aria-hidden="true"><i /><i /><i /><i /></div>
      </section>
    </HomeMotion>
  )
}
