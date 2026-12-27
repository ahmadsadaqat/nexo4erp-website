import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Check, ArrowRight, Users, MapPin, Clock, Shield } from 'lucide-react'
import { BUSINESSES_SERVED, CLIENT_RETENTION_PERCENT, TRUST_POINTS } from '@/lib/constants'
import OpenContactButton from '@/components/OpenContactButton'
import AboutPanel from './AboutPanel'
import AboutNumbers from './AboutNumbers'

const DIFFERENTIATORS = [
  {
    text: 'We only do ERPNext and Odoo — not SAP, not Microsoft Dynamics, not every platform under the sun. Depth over breadth.',
    icon: Shield,
  },
  {
    text: 'Our team is Pakistan-based, fluent in local compliance, and available during Pakistani business hours.',
    icon: MapPin,
  },
  {
    text: "We've worked across 6 industries: manufacturing, retail, healthcare, logistics, NGOs, and professional services.",
    icon: Users,
  },
  {
    text: "We don't disappear after go-live. Our support retainers keep us accountable long-term.",
    icon: Clock,
  },
]

const TEAM = [
  {
    name: 'Ahmad Sadaqat',
    role: 'Senior Frappe/ERPNext Developer',
    initials: 'AS',
  },
  {
    name: 'Zaid Anwar',
    role: 'ERP, Point Of Sale Retail/day-to-day Operations Specialist',
    initials: 'ZA',
  },
  {
    name: 'Salman Imran',
    role: 'HR, Payroll, Workflow automation, Business Process Specialist',
    initials: 'SI',
  },
  {
    name: 'Ali Hamza',
    role: 'ERP Implementation CRMs with marketing, sales, and operations Expert',
    initials: 'AH',
  },
  {
    name: 'Awais Anwar',
    role: 'Bookkeeping Expert',
    initials: 'AA',
  },
  {
    name: 'Ahmad Shakeel',
    role: 'Internal and IT Audit Expert',
    initials: 'AS',
  },
]

const figures = [
  { value: 5, suffix: '+', label: 'Years of ERP experience' },
  { value: BUSINESSES_SERVED, suffix: '+', label: 'Businesses served' },
  { value: CLIENT_RETENTION_PERCENT, suffix: '%', label: 'Client retention' },
  { value: TEAM.length, suffix: '', label: 'Specialists on our team' },
]

const statement = [
  'We start with the people who take orders, check stock and run payroll.',
  'Then we build the system around the way they work.',
]
const wordCount = statement.join(' ').split(' ').length

function AboutHero() {
  let index = 0
  return (
    <section data-nx-scroll="" className='nx-about' aria-labelledby='about-heading'>
      <AboutPanel>
        <div className='nx-about-tilt'>
          <div className='nx-about-intro'>
            <div>
              <p className='nx-label'>About NEXO 4 ERP</p>
              <h1 id='about-heading'>ERPNext &amp; Odoo<br />specialists<br /><span>in Pakistan.</span></h1>
            </div>
            <Link className='nx-btn' href='/contact'>Get in touch <ArrowRight size={17} /></Link>
          </div>
        </div>
        <div className='nx-about-photo'>
          <Image src='/nexo-boardroom.webp' alt='' fill unoptimized preload />
        </div>
        <div className='nx-about-message'>
          <p className='nx-label'>Our approach</p>
          {statement.map(line => (
            <p key={line}>
              {line.split(' ').map(word => {
                const start = 38 + 47 * index++ / (wordCount - 1)
                return <span key={index} style={{ '--start': start + '%' } as CSSProperties}>{word} </span>
              })}
            </p>
          ))}
        </div>
      </AboutPanel>
    </section>
  )
}

export default function AboutContent() {
  return (
    <main className='relative z-10'>
      <AboutHero />
      <AboutNumbers figures={figures} />

      {/* Our Story */}
      <section className='py-16 bg-white dark:bg-zinc-950'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-3xl font-bold text-gray-900 dark:text-white mb-8'>
            Our Story
          </h2>
          <div className='space-y-6 text-gray-600 dark:text-gray-400 text-lg leading-relaxed'>
            <p>
              NEXO 4 ERP was founded with a straightforward belief: Pakistani
              businesses deserve enterprise-grade ERP without enterprise-grade
              licensing costs. For many years, we&apos;ve been implementing
              Frappe ERPNext and Odoo for businesses across Pakistan — cutting
              through the complexity that makes ERP projects fail, and
              delivering systems that teams actually use.
            </p>
            <p>
              We built NEXO 4 ERP — our branded ERPNext implementation framework —
              because we saw the same problems repeat across every project:
              misconfigured workflows, untrained users, no local compliance
              setup, and no support after go-live. NEXO 4 ERP is our answer to
              that.
            </p>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className='py-16 bg-gray-50 dark:bg-black'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center'>
            What Makes Us Different
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto'>
            {DIFFERENTIATORS.map((item, idx) => (
              <div
                key={idx}
                className='bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-gray-100 dark:border-zinc-800 shadow-sm flex items-start gap-4'
              >
                <div className='w-11 h-11 rounded-xl bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center flex-shrink-0'>
                  <item.icon className='w-5 h-5 text-primary-600 dark:text-primary-400' />
                </div>
                <p className='text-gray-700 dark:text-gray-300 leading-relaxed'>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Businesses Choose Us */}
      <section className='py-16 bg-white dark:bg-zinc-950'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-3xl font-bold text-gray-900 dark:text-white mb-8'>
            Why Businesses in Pakistan Choose NEXO 4 ERP
          </h2>
          <div className='space-y-4'>
            {TRUST_POINTS.map((point, idx) => (
              <div
                key={idx}
                className='flex items-start gap-4 bg-gray-50 dark:bg-zinc-900 rounded-xl p-5 border border-gray-100 dark:border-zinc-800'
              >
                <div className='w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center flex-shrink-0 mt-0.5'>
                  <Check className='w-3.5 h-3.5 text-primary-600 dark:text-primary-400' />
                </div>
                <span className='text-gray-700 dark:text-gray-300'>
                  {point.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className='py-16 bg-gray-50 dark:bg-black'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <h2 className='text-3xl font-bold text-gray-900 dark:text-white mb-4'>
            Meet Our Team
          </h2>
          <p className='text-gray-500 dark:text-gray-400 mb-10'>
            The people behind your ERP implementation.
          </p>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {TEAM.map((person, idx) => (
              <div
                key={idx}
                className='bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-gray-100 dark:border-zinc-800 shadow-sm'
              >
                <div className='w-20 h-20 rounded-full bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center mx-auto mb-4 text-primary-600 dark:text-primary-400 font-bold text-xl'>
                  {person.initials}
                </div>
                <h3 className='font-bold text-gray-900 dark:text-white'>
                  {person.name}
                </h3>
                <p className='text-sm text-gray-500 dark:text-gray-400'>
                  {person.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className='py-20 bg-primary-600 dark:bg-primary-900/30'>
        <div className='max-w-4xl mx-auto px-4 text-center'>
          <h2 className='text-3xl md:text-4xl font-bold text-white mb-4'>
            Ready to See NEXO 4 ERP in Action?
          </h2>
          <p className='text-primary-100 text-lg mb-8 max-w-2xl mx-auto'>
            Get a free 30-minute consultation with our ERP consultants.
            We&apos;ll assess your current setup, identify the right solution,
            and give you a clear implementation roadmap — no obligation.
          </p>
          <OpenContactButton />
        </div>
      </section>
    </main>
  )
}
