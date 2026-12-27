'use client'

import { useEffect, useRef, type ReactNode } from 'react'

export default function HomeMotion({ children }: { children: ReactNode }) {
  const home = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = home.current!
    const compact = window.matchMedia('(max-width: 820px), (max-height: 679px)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const targets = root.querySelectorAll(
      '.nx-story h2 span, .nx-quote > *, .nx-mosaic > *, .nx-close > div'
    )
    // Leave the content visible without JS. Re-arm an entrance only when
    // the whole element has gone below the screen again.
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add('nx-arrived')
        else if (entry.boundingClientRect.top >= window.innerHeight) entry.target.classList.remove('nx-arrived')
      }
    })

    function sync() {
      observer.disconnect()
      const enabled = compact.matches && !reduced.matches
      targets.forEach(target => {
        target.classList.remove('nx-arrived')
        if (enabled) observer.observe(target)
      })
    }

    sync()
    compact.addEventListener('change', sync)
    reduced.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      compact.removeEventListener('change', sync)
      reduced.removeEventListener('change', sync)
    }
  }, [])

  return <main ref={home} className="nx-home">{children}</main>
}
