'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import styles from './service-detail.module.css'

const clamp = (value: number) => Math.max(0, Math.min(1, value))

function phase(progress: number, start: number, end: number) {
  const t = clamp((progress - start) / (end - start))
  return t * t * (3 - 2 * t)
}

type Props = { children: ReactNode; card: ReactNode; art: number; statement: string }

export default function ServiceHero({ children, card, art, statement }: Props) {
  const stage = useRef<HTMLElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const header = useRef<HTMLDivElement>(null)
  const artwork = useRef<HTMLDivElement>(null)
  const copy = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const section = stage.current!
    const panel = pin.current!
    const title = header.current!
    const face = artwork.current!
    const links = title.querySelectorAll('a')
    const text = copy.current!
    const words = text.querySelectorAll('span')
    const details = document.getElementById('details')!
    const motion = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 560px) and (scripting: enabled)')
    const hover = matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine)')
    let frame = 0, last = 0, progress = -1

    function draw(now: number) {
      frame = 0
      const bounds = details.getBoundingClientRect()
      document.documentElement.classList.toggle('nx-paper-nav', bounds.top < 48 && bounds.bottom > 48)
      if (!motion.matches) return

      const distance = section.offsetHeight - panel.offsetHeight
      const target = clamp(window.scrollY / distance)
      if (target === progress) return
      // Follow small wheel/trackpad deltas, but jump immediately on anchor navigation.
      const delta = Math.abs(target - progress)
      if (progress < 0 || delta < .00015 || delta > .35) {
        progress = target
        last = 0
      } else {
        const elapsed = last ? now - last : 16
        progress = target + (progress - target) * Math.exp(-elapsed / 80)
        last = now
        schedule()
      }

      const open = phase(progress, .04, .47)
      panel.style.setProperty('--closed', String(1 - open))
      panel.style.setProperty('--recede', String(phase(progress, 0, .25)))
      title.style.opacity = String(1 - phase(progress, .09, .25))
      links.forEach(link => { link.inert = progress > .21 })
      face.style.opacity = String(1 - phase(progress, .035, .21))
      face.inert = progress > .16
      panel.style.setProperty('--shade', String(.78 * phase(progress, .2, .5)))
      text.style.opacity = String(phase(progress, .46, .54))
      const read = (progress - .52) / .35
      words.forEach((word, i) => {
        const start = i / words.length
        word.style.opacity = String(.2 + .8 * phase(read, start, start + .24))
      })
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    function tilt(event: PointerEvent) {
      if (progress > .5 || !motion.matches || !hover.matches || event.pointerType === 'touch') return
      const rect = panel.getBoundingClientRect()
      panel.style.setProperty('--yaw', ((event.clientX - rect.left) / rect.width - .5) * 9 + 'deg')
      panel.style.setProperty('--pitch', (.5 - (event.clientY - rect.top) / rect.height) * 7 + 'deg')
    }
    function reset() {
      panel.style.removeProperty('--yaw')
      panel.style.removeProperty('--pitch')
    }
    function refresh() {
      progress = -1
      links.forEach(link => { link.inert = false })
      face.inert = false
      panel.removeAttribute('style')
      for (const el of [title, face, text, ...words]) el.style.removeProperty('opacity')
      schedule()
    }
    panel.addEventListener('pointermove', tilt)
    panel.addEventListener('pointerleave', reset)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', refresh)
    motion.addEventListener('change', refresh)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      panel.removeEventListener('pointermove', tilt)
      panel.removeEventListener('pointerleave', reset)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', refresh)
      motion.removeEventListener('change', refresh)
      document.documentElement.classList.remove('nx-paper-nav')
    }
  }, [])

  return (
    <header ref={stage} className={styles.stage}>
      <div ref={pin} className={`nx-panel ${styles.pin}`}>
        <div className="nx-sky" />
        <div className={styles.plane}>
          <div className={styles.heading} ref={header}>{children}</div>
          <div className={`nx-card nx-tone-${art} ${styles.gradient}`} aria-hidden />
          <div ref={artwork} className={styles.artwork}>{card}</div>
        </div>
        <p ref={copy} className={styles.statement}>
          {statement.split(' ').map((word, i) => <span key={i}>{word} </span>)}
        </p>
      </div>
    </header>
  )
}
