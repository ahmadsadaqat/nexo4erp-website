'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import styles from './services.module.css'

const clamp = (value: number) => Math.min(1, Math.max(0, value))

export default function ServiceSequence({ children }: { children: ReactNode }) {
  const sequence = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = sequence.current!
    const clients = root.querySelector<HTMLElement>(`.${styles.clients}`)!
    const row = clients.querySelector<HTMLElement>(`.${styles.row}`)!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    function update() {
      frame = 0
      const height = window.innerHeight
      const bounds = root.getBoundingClientRect()
      // Blend the page margins into the panels before the statement pins.
      const enter = (.55 * height - bounds.top) / (.25 * height)
      const exit = (bounds.bottom - .32 * height) / (.28 * height)
      root.style.setProperty('--coverage', String(clamp(Math.min(enter, exit))))

      if (reduced.matches) return
      const logos = clients.getBoundingClientRect()
      const fraction = clamp((height - logos.top) / (height + logos.height))
      // Each row contains two copies. On narrow screens allow every logo to pass.
      const travel = Math.max(logos.width, row.offsetWidth / 2 - logos.width)
      clients.style.setProperty('--shift', `${fraction * travel}px`)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(schedule)
    observer.observe(root)
    observer.observe(clients)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reduced.addEventListener('change', schedule)
    update()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reduced.removeEventListener('change', schedule)
    }
  }, [])

  return <div ref={sequence} className={styles.sequence}>{children}</div>
}
