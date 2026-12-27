'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import styles from './industries.module.css'

const clamp = (n: number) => Math.max(0, Math.min(1, n))

export default function IndustryShowcase({ hero, children }: { hero: ReactNode; children: ReactNode }) {
  const showcase = useRef<HTMLDivElement>(null)
  const header = useRef<HTMLElement>(null)
  const gallery = useRef<HTMLElement>(null)
  const rail = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = showcase.current!
    const panel = header.current!
    const stage = gallery.current!
    const row = rail.current!
    const intro = panel.querySelector<HTMLElement>(`.${styles.intro}`)!
    const catalog = document.getElementById('catalog')!
    const motion = matchMedia('(min-height: 560px) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let last = 0
    let position = window.scrollY

    function draw(now: number) {
      frame = 0
      const y = window.scrollY
      const height = window.innerHeight
      const grid = catalog.getBoundingClientRect()
      document.documentElement.classList.toggle('nx-paper-nav', grid.top < 48 && grid.bottom > 48)
      if (!motion.matches) return

      // Ease short wheel movements, but land immediately after anchor jumps.
      const delta = y - position
      if (Math.abs(delta) < .25 || Math.abs(delta) > height) {
        position = y
        last = 0
      } else {
        position = y - delta * Math.exp(-(last ? now - last : 16) / 85)
        last = now
        schedule()
      }

      const top = stage.getBoundingClientRect().top
      const start = y + top
      const distance = stage.offsetHeight - row.parentElement!.offsetHeight
      const heroProgress = clamp(position / (start - panel.offsetHeight))
      const progress = clamp((position - start) / distance)
      const travel = row.scrollWidth - row.clientWidth
      const coverage = clamp(Math.min((1.05 * height - top) / (.5 * height), (grid.top / height - .25) / .4))
      root.style.setProperty('--coverage', String(coverage))
      panel.style.setProperty('--travel', String(heroProgress))
      panel.style.setProperty('--exit', String(clamp(1 - top / height)))
      if (intro.inert !== (heroProgress > .44)) intro.inert = heroProgress > .44
      row.scrollLeft = travel * progress * progress * (3 - 2 * progress)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    function tilt(event?: PointerEvent) {
      if (event && (event.pointerType !== 'mouse' || !motion.matches)) return
      const x = event ? event.clientX / window.innerWidth - .5 : 0
      const y = event ? event.clientY / window.innerHeight - .5 : 0
      panel.style.setProperty('--yaw', x * 5 + 'deg')
      panel.style.setProperty('--pitch', -y * 4 + 'deg')
    }

    // Keep keyboard navigation in sync with the vertical scroll position.
    function focusCard(event: FocusEvent) {
      const link = event.target as HTMLElement
      if (!motion.matches || !link.matches(':focus-visible')) return
      const center = link.offsetLeft + (link.offsetWidth - row.clientWidth) / 2
      const fraction = clamp(center / (row.scrollWidth - row.clientWidth))
      // Invert the smoothstep curve used in draw().
      const progress = .5 - Math.sin(Math.asin(1 - 2 * fraction) / 3)
      const distance = stage.offsetHeight - row.parentElement!.offsetHeight
      position = window.scrollY + stage.getBoundingClientRect().top + distance * progress
      window.scrollTo({ top: position, behavior: 'instant' })
    }

    function reset() {
      root.classList.toggle(styles.animated, motion.matches)
      panel.style.removeProperty('--travel')
      panel.style.removeProperty('--exit')
      root.style.removeProperty('--coverage')
      intro.inert = false
      row.scrollLeft = 0
      tilt()
      schedule()
    }

    const resetTilt = () => tilt()
    const observer = new ResizeObserver(schedule)
    observer.observe(root)
    observer.observe(catalog)
    motion.addEventListener('change', reset)
    panel.addEventListener('pointermove', tilt)
    panel.addEventListener('pointerleave', resetTilt)
    row.addEventListener('focusin', focusCard)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reset()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      motion.removeEventListener('change', reset)
      panel.removeEventListener('pointermove', tilt)
      panel.removeEventListener('pointerleave', resetTilt)
      row.removeEventListener('focusin', focusCard)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      document.documentElement.classList.remove('nx-paper-nav')
    }
  }, [])

  return (
    <div ref={showcase} className={styles.showcase}>
      <div className={styles.hero}>
        <header className={`nx-panel ${styles.panel}`} ref={header}>{hero}</header>
      </div>
      <section ref={gallery} className={styles.gallery} aria-labelledby="featured-title">
        <div className={styles.pin}>
          <h2 className="nx-label" id="featured-title">Featured industries</h2>
          <div className={styles.rail} ref={rail}>{children}</div>
        </div>
      </section>
    </div>
  )
}
