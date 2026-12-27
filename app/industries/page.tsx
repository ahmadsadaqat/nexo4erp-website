import { pageMetadata } from '@/lib/pageMetadata'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { industries } from './catalog'
import IndustryCatalog from './IndustryCatalog'
import IndustryShowcase from './IndustryShowcase'
import styles from './industries.module.css'
import contact from '../services/services.module.css'

export const metadata = pageMetadata(
  '/industries',
  'Industries we serve | NEXO 4 ERP',
  'Explore ERP workflows for manufacturing, healthcare, retail, education, logistics and more in Pakistan.',
)

function PhotoWall() {
  return (
    <div className={styles.wall} aria-hidden="true">
      {[1, 5, 8, 4].map(offset => (
        <div key={offset} className={styles.column}>
          {Array.from({ length: 6 }, (_, row) => {
            const photo = industries[(row * 2 + offset) % industries.length]
            return (
              <div key={row}>
                <Image alt="" src={photo.image} fill sizes="(max-aspect-ratio: 1/1) 42vh, 44vw" />
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default function Industries() {
  return (
    <main className={`nx-directory ${styles.page}`}>
      <IndustryShowcase
        hero={<>
          <PhotoWall />
          <div className={styles.intro}>
            <div>
              <p className="nx-label">Industry solutions</p>
              <h1>Industries we serve<span>From factory floors to<br />pharmacy counters.</span></h1>
            </div>
            <div className="nx-lower">
              <p>See how teams across Pakistan use ERPNext and Odoo to manage stock, pay staff and keep their accounts up to date.</p>
              <div className="nx-actions">
                <a className="nx-btn nx-ghost" href="#catalog">All industries <ArrowDown size={16} /></a>
                <Link className="nx-btn" href="/contact">Get in touch <ArrowRight size={16} /></Link>
              </div>
            </div>
          </div>
        </>}
      >
        {industries.slice(0, 6).map(({ id, image, name, modules }, index) => (
          <Link key={id} href={'/industries/' + id} className={styles.feature}>
            <Image src={image} alt="" fill sizes="(max-width: 700px) 80vw, 44vw" />
            <div className={styles.meta}>
              <span>{modules.slice(0, 2).join(' · ')}</span>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <h3>{name}</h3>
            <span className={styles.open}><ArrowUpRight size={20} /></span>
          </Link>
        ))}
        <a href="#catalog" className={styles.more}>All industries <ArrowDown /></a>
      </IndustryShowcase>
      <IndustryCatalog industries={industries} />
      <section data-nx-scroll="" className={contact.outro}>
        <div className={`nx-close nx-panel ${contact.contact}`}>
          <div>
            <h2>How does your<br />team work?<span>Show us.</span></h2>
            <p>Bring a sample order, invoice or stock report. We’ll show you how your team could handle it in ERPNext or Odoo.</p>
            <Link href="/contact" className="nx-btn">Get in touch <ArrowRight size={17} /></Link>
          </div>
          <Image src="/sculptures/6.webp" alt="" width={620} height={620} unoptimized />
        </div>
      </section>
    </main>
  )
}
