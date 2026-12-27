import { pageMetadata } from '@/lib/pageMetadata'
import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { clientLogos } from '@/lib/clientLogos'
import ServiceDeck from './ServiceDeck'
import ServiceSequence from './ServiceSequence'
import styles from './services.module.css'

export const metadata = pageMetadata(
  '/services',
  'ERP and software services | NEXO 4 ERP',
  'Explore ERPNext, Odoo, custom software, mobile, e-commerce and integration services in Pakistan.',
)

const approach = [
  'We follow an order from the first quote to the final payment. Then we connect your storefront, warehouse and accounts so each team sees the same information.',
  'Your staff can enter an order once and track it all the way to delivery.',
]

function Approach() {
  const count = approach.join(' ').split(' ').length
  let index = 0
  return (
    <section data-nx-scroll="" className={styles.approach} aria-label="How we work">
      <div className={`nx-panel ${styles.statement}`}>
        {approach.map(line => (
          <p key={line}>
            {line.split(' ').map(word => (
              <span key={index} style={{ '--start': 6 + 78 * index++ / count + '%' } as CSSProperties}>{word} </span>
            ))}
          </p>
        ))}
      </div>
    </section>
  )
}

function Clients() {
  return (
    <section className={`nx-panel ${styles.clients}`} aria-labelledby="clients-title">
      <h2 id="clients-title">Our clients</h2>
      {[clientLogos, [...clientLogos].reverse()].map((row, i) => (
        <div className={styles.row} key={i} aria-hidden={i === 1}>
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1}>
              {row.map(({ src, alt }) => (
                <li key={src}><Image src={src} alt={alt} width={240} height={140} /></li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </section>
  )
}

export default function Services() {
  return (
    <main className={`nx-directory ${styles.page}`}>
      <ServiceDeck />
      <ServiceSequence>
        <Approach />
        <Clients />
      </ServiceSequence>
      <section data-nx-scroll="" className={styles.outro}>
        <div className={`nx-close nx-panel ${styles.contact}`}>
          <div>
            <h2>What slows<br />your team down?<span>Let’s fix it.</span></h2>
            <p>Bring us a process that takes too long. We’ll walk through it with you and show you what we can simplify or automate.</p>
            <Link href="/contact" className="nx-btn">Get in touch <ArrowRight size={17} /></Link>
          </div>
          <Image src="/sculptures/2.webp" alt="" width={620} height={620} unoptimized />
        </div>
      </section>
    </main>
  )
}
