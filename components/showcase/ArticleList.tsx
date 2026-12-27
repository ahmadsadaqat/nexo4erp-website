'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, ArrowRight } from 'lucide-react'
import type { BlogPost } from '@/lib/types'
import useInsightsMotion from './useInsightsMotion'
import styles from './insights.module.css'

type Article = Pick<BlogPost, 'id' | 'title' | 'image' | 'excerpt' | 'date' | 'category' | 'readTime'> & {
  prompt: string
  topics: string[]
}

function Cover({ src, featured = false }: { src: string; featured?: boolean }) {
  const illustration = src === '/the-most-common-failure-points.jpg'
  const sizes = featured ? '(max-width: 740px) 90vw, 44vw' : '(max-width: 740px) 90vw, (max-width: 1023px) 44vw, 30vw'
  return (
    <div className={illustration ? `${styles.cover} ${styles.illustration}` : styles.cover}>
      <Image src={src} fill sizes={sizes} alt="" />
    </div>
  )
}

export default function ArticleList({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const library = useRef<HTMLInputElement>(null)
  const stage = useInsightsMotion()
  const featured = articles.slice(0, 4)
  const categories = ['All', ...new Set(articles.map(article => article.category))]
  const terms = query.toLowerCase().trim().split(/\s+/)
  const matches = articles.filter(article => {
    if (category !== 'All' && category !== article.category) return false
    const text = [article.title, article.excerpt, article.category, article.prompt, ...article.topics].join(' ').toLowerCase()
    return terms.every(term => text.includes(term))
  })

  function showAll() {
    setQuery('')
    setCategory('All')
  }

  return (
    <div ref={stage} className={styles.insights}>
      <section className={styles.hero}>
        <div className={`nx-panel ${styles.panel}`}>
          <div className={styles.heading}>
            <p className="nx-label">The NEXO journal</p>
            <h1>Our <span>Insights.</span></h1>
          </div>
          <form className={styles.search} role="search" aria-label="Find an article"
            onSubmit={event => {
              event.preventDefault()
              setCategory('All')
              library.current?.focus({ preventScroll: true })
              document.getElementById('articles')?.scrollIntoView()
            }}>
            <Search size={20} aria-hidden="true" />
            <div>
              <input type="search" aria-label="Search insights" placeholder="Search articles" value={query}
                onChange={event => setQuery(event.target.value)} />
              <span className={styles.example} aria-hidden="true">{featured[0]?.prompt}</span>
            </div>
            <button type="submit" aria-label="Go to articles and search"><ArrowRight size={19} /></button>
          </form>
          <div className={styles.summary}>
            <p>{articles.length} guides to ERPNext, Odoo and implementation costs in Pakistan.</p>
            <div className="nx-actions">
              <a className="nx-btn nx-ghost" href="#articles" onClick={showAll}>All articles</a>
              <Link className="nx-btn" href="/contact">Get in touch <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div className={styles.deck}>
            {featured.map(article => (
              <Link key={article.id} href={'/blog/' + article.id} data-prompt={article.prompt} className={styles.feature}>
                <Cover src={article.image} featured />
                <div className={styles.body}>
                  <small>{article.category} · {article.date}</small>
                  <h2>{article.title}</h2>
                  <p>{article.excerpt}</p>
                  <div className={styles.read}>
                    <span>Read article <ArrowRight size={16} /></span>
                    {article.readTime}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className={styles.topics} aria-labelledby="topic-heading">
        <div className={`nx-panel ${styles.band}`}>
          <h2 id="topic-heading">From choosing ERP<br />to going live.</h2>
          <div className={styles.rows}>
            {[0, 1, 2, 3].map(row => (
              <div key={row} className={styles.row}>
                {featured.map((_, index) => {
                  const article = featured[(index + row) % featured.length]
                  return <Link key={article.id} href={'/blog/' + article.id}>{article.topics[row] ?? article.category}</Link>
                })}
              </div>
            ))}
          </div>
          <a className="nx-btn nx-black" href="#articles" onClick={showAll}>View all articles <ArrowRight size={17} /></a>
        </div>
      </section>
      <section id="articles" className={`nx-panel ${styles.library}`} aria-labelledby="articles-heading">
        <h2 id="articles-heading">All articles<sup aria-live="polite" aria-atomic="true"> {matches.length}<span className="sr-only"> {matches.length === 1 ? 'result' : 'results'}</span></sup></h2>
        <label className={styles.find}>
          <Search size={18} aria-hidden="true" />
          <input ref={library} type="search" value={query} placeholder="Search articles" aria-label="Search articles"
            onChange={event => setQuery(event.target.value)} />
        </label>
        <div className={styles.filters} role="group" aria-label="Filter by topic">
          {categories.map(item => (
            <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        {!matches.length && <p role="status">No matching articles. <button className={styles.reset} onClick={showAll}>Clear search and filters</button></p>}
        <div data-nx-list="" className={styles.grid}>
          {matches.map(article => (
            <Link className={styles.card} href={'/blog/' + article.id} key={article.id}>
              <Cover src={article.image} />
              <small>{article.category}<span>{article.readTime}</span></small>
              <h3>{article.title}</h3>
              <p>{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
