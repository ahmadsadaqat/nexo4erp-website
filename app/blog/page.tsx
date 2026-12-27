import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { BLOG_POSTS } from '@/lib/constants'
import ArticleList from '@/components/showcase/ArticleList'
import contact from '../services/services.module.css'

export const metadata = {
  title: 'ERP insights and implementation guides | NEXO 4 ERP',
  description: 'Guides to choosing, budgeting for and rolling out ERPNext and Odoo in Pakistan.',
}

const features: Record<string, { prompt: string; topics: string[]; cover?: string }> = {
  'why-erp-implementations-fail-pakistan': {
    prompt: 'why do ERP projects fail?',
    topics: ['ERP rollouts', 'Staff training', 'Process mapping', 'Going live'],
  },
  'erpnext-vs-odoo-pakistan': {
    prompt: 'ERPNext or Odoo?',
    topics: ['ERPNext vs Odoo', 'Open source', 'Local compliance', 'Industry fit'],
    cover: '/insights/comparison.webp',
  },
  'erpnext-implementation-cost-pakistan': {
    prompt: 'how much does ERPNext cost?',
    topics: ['ERP budgets', 'Data migration', 'Cloud hosting', 'Support costs'],
    cover: '/insights/pricing.webp',
  },
  'erp-consultant-pakistan': {
    prompt: 'how to choose an ERP partner',
    topics: ['ERP consultants', 'Choosing a partner', 'Local support', 'Vendor evaluation'],
    cover: '/insights/consultant.webp',
  },
}

export default function BlogListPage() {
  const articles = BLOG_POSTS.map(({ id, title, image, excerpt, date, category, readTime }) => {
    const feature = features[id]
    return {
      id, title, image: feature?.cover ?? image, excerpt, date, category, readTime,
      prompt: feature?.prompt ?? title, topics: feature?.topics ?? [],
    }
  })
  return (
    <main className="nx-directory">
      <ArticleList articles={articles} />
      <section data-nx-scroll="" className={contact.outro}>
        <div className={`nx-close nx-panel text-white ${contact.contact}`}>
          <div>
            <h2>Planning an<br />ERP rollout?<span>Let’s talk.</span></h2>
            <p>Tell us how your team works today. We’ll help you compare ERPNext and Odoo and estimate what it would take to get started.</p>
            <Link href="/contact" className="nx-btn">Get in touch <ArrowRight size={17} /></Link>
          </div>
          <Image alt="" src="/sculptures/1.webp" width={620} height={620} unoptimized />
        </div>
      </section>
    </main>
  )
}
