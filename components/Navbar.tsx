'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { services } from '@/lib/services'
import { BLOG_POSTS, INDUSTRIES } from '@/lib/constants'

const primary = [
  { name: 'About us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Industries', href: '/industries' },
  { name: 'Insights', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]
const pages = [
  ...primary,
  { name: 'Features', href: '/features' },
  { name: 'Editions & pricing', href: '/pricing' },
  { name: 'Client stories', href: '/testimonials' },
  { name: 'FAQs', href: '/faqs' },
  { name: 'Careers', href: '/careers' },
  { name: 'Locations', href: '/locations' },
  ...services,
  ...INDUSTRIES.map(({ name, id }) => ({ name, href: '/industries/' + id })),
  ...BLOG_POSTS.map(({ title, id }) => ({ name: title, href: '/blog/' + id })),
]

export default function Navbar() {
  const path = usePathname()
  // A native fragment link also scrolls when the same hash is already in the URL.
  const DemoLink = path === '/contact' ? 'a' : Link
  const { resolvedTheme, setTheme } = useTheme()
  const menu = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const results = pages.filter(({ name, href }) =>
    (name + ' ' + href).toLowerCase().includes(query.trim().toLowerCase())
  )

  function open() {
    setQuery('')
    menu.current?.showModal()
    menu.current?.querySelector('input')?.focus()
  }

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        open()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])

  return (
    <>
      <nav className="nx-nav" aria-label="Main">
        <Link href="/" className="nx-logo" aria-label="NEXO 4 ERP home">
          <Image width={524} height={131} src="/nexoerp-white.svg" alt="NEXO 4 ERP" loading="eager" unoptimized />
        </Link>
        {primary.map(({ href, name }) => (
          <Link className="nx-navlink" key={href} href={href} aria-current={path === href ? 'page' : undefined}>{name}</Link>
        ))}
        <DemoLink className="nx-demo" href="/contact#contact-form">Book a demo <ArrowUpRight size={15} /></DemoLink>
        <button onClick={open} aria-label="Search and menu" aria-haspopup="dialog">
          <Menu className="nx-menu-icon" size={19} /><Search className="nx-search-icon" size={16} />
        </button>
      </nav>
      <dialog className="nx-menu" ref={menu} aria-label="Site navigation" onClick={event => {
        if (event.target === menu.current) menu.current.close()
      }}>
        <div>
          <header>
            <Search size={20} />
            <input type="search" aria-label="Search pages" placeholder="Search NEXO 4 ERP"
              value={query} onChange={event => setQuery(event.target.value)}
              onKeyDown={event => { if (event.key === 'Enter') menu.current?.querySelector('a')?.click() }} />
            <button aria-label="Toggle color theme" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
              <Sun className="hidden dark:block" size={18} /><Moon className="dark:hidden" size={18} />
            </button>
            <button aria-label="Close menu" onClick={() => menu.current?.close()}><X size={20} /></button>
          </header>
          <div className="nx-results" key={query}>
            {results.map(({ href, name }) => (
              <Link key={href} href={href} prefetch={false} onClick={() => menu.current?.close()}>
                {name} <ArrowUpRight size={17} />
              </Link>
            ))}
            {!results.length && <p>No results. Try “ERPNext” or “retail”.</p>}
          </div>
        </div>
      </dialog>
    </>
  )
}
