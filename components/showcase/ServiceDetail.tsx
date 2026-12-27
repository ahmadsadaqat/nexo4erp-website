import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpLeft, ArrowUpRight } from 'lucide-react'
import { services } from '@/lib/services'
import contact from '@/app/services/services.module.css'
import ServiceCard from './ServiceCard'
import ServiceHero from './ServiceHero'
import styles from './service-detail.module.css'

type Item = { title: string; description: string; href?: string }
type Props = {
  art: number
  title: string
  statement: string
  intro: ReactNode
  groups: { label: string; tags: string[] }[]
  topics: Item[]
  children?: ReactNode
  faqs?: { question: string; answer: string }[]
  invitation: string
}

export function DetailRow({ heading, children, id }: { heading: string; children: ReactNode; id?: string }) {
  return (
    <section className={styles.row} id={id}>
      <h2>{heading}</h2>
      <div>{children}</div>
    </section>
  )
}

export function DetailList({ items }: { items: Item[] }) {
  return (
    <ul className={styles.list}>
      {items.map(({ title, description, href }) => (
        <li key={title}>
          <h3>{href ? <Link href={href}>{title} <ArrowUpRight size={16} /></Link> : title}</h3>
          <p>{description}</p>
        </li>
      ))}
    </ul>
  )
}

export default function ServiceDetail({ art, title, statement, intro, groups, topics, children, faqs, invitation }: Props) {
  return (
    <main className={`nx-directory ${styles.page}`}>
      <ServiceHero art={art} statement={statement} card={<ServiceCard index={art} href="#details" />}>
        <div>
          <Link href="/services" className="nx-label inline-flex items-center gap-2">
            <ArrowUpLeft size={15} /> Our services
          </Link>
          <h1><span>{title}</span></h1>
        </div>
        <div className="nx-actions">
          <a className="nx-btn nx-ghost" href="#details">Learn more</a>
          <Link className="nx-btn" href="/contact">Get in touch <ArrowRight size={17} /></Link>
        </div>
      </ServiceHero>

      <div className={`nx-panel ${styles.details}`} id="details" tabIndex={-1}>
        <nav aria-label="Our services" className={styles.menu}>
          <Link className="nx-label" href="/services">Our services</Link>
          {services.map(({ href, name }, i) => (
            <Link key={href} href={href} aria-current={i === art ? 'page' : undefined}>{name}</Link>
          ))}
        </nav>
        <article className={styles.content}>
          <p className={styles.intro}>{intro}</p>
          {groups.map(({ label, tags }) => (
            <section key={label} className={styles.group}>
              <h2>{label}</h2>
              <ul>{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            </section>
          ))}
          {topics.map(({ title, description }) => (
            <DetailRow key={title} heading={title}><p>{description}</p></DetailRow>
          ))}
          {children}
          {faqs?.map(({ question, answer }) => (
            <DetailRow key={question} heading={question}><p>{answer}</p></DetailRow>
          ))}
          <div className={styles.invite}>
            <p>{invitation}</p>
            <div>
              <Image alt="NEXO 4 ERP" src="/nexoerp-black.svg" width={122} height={40} />
              <Link className="nx-btn nx-black" href="/contact">Get in touch <ArrowRight size={17} /></Link>
            </div>
          </div>
        </article>
      </div>

      <section data-nx-scroll="" className={contact.outro}>
        <div className={`nx-close nx-panel text-white ${contact.contact}`}>
          <div>
            <h2>Have a project <span>in mind?</span></h2>
            <p>Tell us what you want to change and how your team works today.</p>
            <Link className="nx-btn" href="/contact">Talk to our team <ArrowRight size={17} /></Link>
          </div>
          <Image alt="" src={`/sculptures/${art % 8}.webp`} width={620} height={620} unoptimized />
        </div>
      </section>
    </main>
  )
}
