'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import styles from './industries.module.css'

type Industry = { id: string; name: string; image: string; modules: string[]; caption: string }

const filters = [
  { name: 'Inventory', matches: /stock|inventory/i },
  { name: 'Sales', matches: /selling|pos \(/i },
  { name: 'HR & payroll', matches: /payroll/i },
  { name: 'Assets', matches: /asset/i },
  { name: 'CRM', matches: /crm/i },
  { name: 'Quality', matches: /quality/i },
]

export default function IndustryCatalog({ industries }: { industries: Industry[] }) {
  const [selected, setSelected] = useState<string[]>([])
  const active = filters.filter(filter => selected.includes(filter.name))
  const results = industries.filter(({ modules }) =>
    !active.length || active.some(filter => modules.some(name => filter.matches.test(name)))
  )

  return (
    <section className={`nx-panel ${styles.catalog}`} id="catalog" aria-labelledby="catalog-title">
      <h2 id="catalog-title">All industries<sup aria-live="polite" aria-atomic="true">{results.length}<span className="sr-only"> matching industries</span></sup></h2>
      <div className={styles.filters} role="group" aria-label="Filter by ERP module">
        <button type="button" aria-pressed={!selected.length} onClick={() => setSelected([])}>All</button>
        {filters.map(({ name }) => {
          const checked = selected.includes(name)
          return (
            <button key={name} type="button" aria-pressed={checked}
              onClick={() => setSelected(checked ? selected.filter(item => item !== name) : [...selected, name])}>
              <span>{checked && <Check size={12} />}</span>{name}
            </button>
          )
        })}
      </div>
      <div data-nx-list="" className={styles.grid}>
        {results.map(({ id, name, image, modules, caption }) => (
          <Link className={styles.card} key={id} href={'/industries/' + id}>
            <div className={styles.photo}>
              <Image src={image} fill sizes="(max-width: 700px) 90vw, (max-width: 1023px) 44vw, 30vw" alt="" />
              <span className={styles.open}><ArrowUpRight size={20} /></span>
            </div>
            <div className={styles.meta}>
              <span>{modules.slice(0, 2).join(' · ')}</span>
              <span>{modules.length} modules</span>
            </div>
            <h3>{name}</h3>
            <p>{caption}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
