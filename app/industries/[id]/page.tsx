import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check } from 'lucide-react'
import JsonLd from '@/components/JsonLd'
import { INDUSTRIES } from '@/lib/constants'
import type { Industry } from '@/lib/types'
import { industries } from '../catalog'
import contact from '../../services/services.module.css'
import IndustrySequence from './IndustrySequence'
import styles from './industry.module.css'

export function generateStaticParams() {
  return industries.map(({ id }) => ({ id }))
}

const stories: Record<string, [string, string]> = {
  manufacturing: [
    'Before a production run, planners need to know which materials are available, which machines are free and when the order can ship.',
    'ERPNext links the bill of materials to each work order. As the floor records material use and quality checks, your team can compare actual costs with the original estimate.',
  ],
  retail: [
    'A customer wants the last item in a different branch. The cashier needs to see whether it’s still available before promising a pickup.',
    'Each sale updates stock and accounts together. Managers can check sales by outlet, plan transfers and reconcile the day’s receipts against the ledger.',
  ],
  healthcare: [
    'A visit can involve several departments. Reception, the pharmacy and accounts each need a different part of the same record.',
    'ERPNext connects appointments, prescriptions and invoices. The pharmacy can follow stock as it moves, while the billing team checks which services the patient received.',
  ],
  education: [
    'When a student changes courses, the registrar, teaching staff and accounts office all need the updated enrolment.',
    'Keep course assignments, fees and payments alongside the student record. Staff can check balances and match collections to the ledger without comparing separate spreadsheets.',
  ],
  logistics: [
    'Dispatchers need to know which vehicle can take the next load. The billing team needs to know which deliveries are complete.',
    'Connect trip schedules with fleet records, maintenance and customer accounts. Your team can follow a shipment through delivery and review the costs behind each trip.',
  ],
  'oil-gas': [
    'A maintenance crew needs the right parts on site before a scheduled shutdown. A stock balance across all locations only tells part of the story.',
    'Track equipment by location and check parts against the maintenance plan. Link inspection results and service costs to the asset so the next shift has its history.',
  ],
  trading: [
    'Before confirming a price, a sales rep needs to see the latest purchase cost, stock on hand and quantities already promised to other customers.',
    'Connect supplier orders to warehouse receipts and sales. Your team can check availability before quoting and follow the margin through delivery and invoicing.',
  ],
  construction: [
    'A delivery to one site, a crew shared across two jobs and a rented machine all affect the cost of a project.',
    'Assign purchases, labour and equipment to the right project. Site managers and accounts teams can compare actual spending with the budget at each milestone.',
  ],
  'financial-services': [
    'When a customer asks about a payment, the service team needs to see the same transaction that accounts will reconcile at month end.',
    'Connect client records, loan activity and the general ledger. Your team can trace transactions back to their source and review outstanding balances before preparing reports.',
  ],
}

function SolutionOverview({ industry, name, image }: { industry: Industry; name: string; image: string }) {
  return (
    <article className={styles.overview}>
      <header>
        <Image src="/nexoerp-black.svg" alt="NEXO 4 ERP" width={108} height={27} />
        <span>Solution overview</span>
      </header>
      <div className={styles.banner}>
        <Image src={image} fill alt="" sizes="(max-width: 760px) 88vw, 50vw" />
        <h2>{name}</h2>
      </div>
      <section id="modules">
        <h3>Core modules</h3>
        <ul data-nx-list="" className={styles.modules}>
          {industry.coreModules.map(({ name, description, icon: Icon }) => (
            <li key={name}>
              <Icon size={20} strokeWidth={1.6} aria-hidden />
              <div><h4>{name}</h4><p>{description}</p></div>
            </li>
          ))}
        </ul>
      </section>
      {industry.addOns.length > 0 && (
        <section>
          <h3>Optional add-ons</h3>
          {industry.addOns.map(({ name, description }) => (
            <div data-nx-enter="" className={styles.line} key={name}><h4>{name}</h4><p>{description}</p></div>
          ))}
        </section>
      )}
      <section>
        <h3>Common challenges</h3>
        {industry.painPoints.map(({ problem, result }) => (
          <div data-nx-enter="" className={styles.line} key={problem}><h4>{problem}</h4><p>{result}</p></div>
        ))}
      </section>
      <section>
        <h3>Available packages</h3>
        <div data-nx-list="" className={styles.packages}>
          {industry.packages.map(({ name, price, features }) => (
            <div key={name}>
              <p>{price}</p>
              <h4>{name}</h4>
              <ul>
                {features.map(feature => <li key={feature}><Check size={15} aria-hidden />{feature}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}

export default async function IndustryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const index = industries.findIndex(item => item.id === id)
  if (index === -1) notFound()

  const industry = INDUSTRIES[index]
  const { image, name, caption, modules } = industries[index]
  const next = industries[(index + 1) % industries.length]
  const paragraphs = stories[id] ?? [industry.heroSubheadline, industry.solvesDescription]
  const editions = industry.packages.map(pkg => pkg.name.split(' Edition ').pop()).join(' · ')

  return (
    <main className={`nx-directory ${styles.page}`}>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.nexo4erp.com' },
          { '@type': 'ListItem', position: 2, name: 'Industries', item: 'https://www.nexo4erp.com/industries' },
          { '@type': 'ListItem', position: 3, name: industry.name, item: `https://www.nexo4erp.com/industries/${id}` },
        ],
      }} />
      <IndustrySequence
        key={id}
        hero={<>
          <div className={styles.copy}>
            <div>
              <Link href="/industries" className="nx-label">Industries</Link>
              <h1>ERP for <span>{name}</span></h1>
            </div>
            <dl>
              <div><dt>Platform</dt><dd>ERPNext</dd></div>
              <div><dt>Core modules</dt><dd>{modules.length}</dd></div>
              <div><dt>Editions</dt><dd>{editions}</dd></div>
              <div><dt>Add-ons</dt><dd>{industry.addOns.length}</dd></div>
            </dl>
          </div>
          <div className={styles.photo}>
            <Image src={image} alt="" fill sizes="(max-width: 760px) 96vw, 55vw" preload />
          </div>
        </>}
        story={<>
          <h2>{caption}</h2>
          <div>
            {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <Link className="nx-btn nx-black" href="/contact#contact-form">Book a demo <ArrowRight size={16} /></Link>
            <ul>{modules.map(module => <li key={module}>{module}</li>)}</ul>
          </div>
        </>}
      >
        <SolutionOverview industry={industry} image={image} name={name} />
      </IndustrySequence>

      <Link className={`nx-panel ${styles.next}`} href={`/industries/${next.id}`}>
        <div>
          <p className="nx-label">Next industry</p>
          <h2>{next.name}</h2>
          <span><ArrowRight size={21} /></span>
        </div>
        <div data-nx-enter="photo" className={styles.nextPhoto}>
          <Image src={next.image} fill sizes="(max-width: 760px) 96vw, 42vw" alt="" />
        </div>
      </Link>
      <section data-nx-scroll="" className={contact.outro}>
        <div className={`nx-close nx-panel ${contact.contact}`}>
          <div>
            <h2>How does your<br />team work?<span>Show us.</span></h2>
            <p>Bring a sample document or report. We’ll show you how your team could handle it in ERPNext.</p>
            <Link className="nx-btn" href="/contact">Get in touch <ArrowRight size={17} /></Link>
          </div>
          <Image src="/sculptures/6.webp" alt="" width={620} height={620} unoptimized />
        </div>
      </section>
    </main>
  )
}
