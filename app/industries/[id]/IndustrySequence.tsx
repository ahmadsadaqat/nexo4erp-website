'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import styles from './industry.module.css'

const clamp = (n: number) => Math.max(0, Math.min(1, n))

type Props = { hero: ReactNode; story: ReactNode; children: ReactNode }

export default function IndustrySequence({ hero, story, children }: Props) {
  const heroStage = useRef<HTMLElement>(null)
  const storyPanel = useRef<HTMLElement>(null)
  const preview = useRef<HTMLElement>(null)
  const windowRef = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const header = heroStage.current!
    const panel = header.firstElementChild as HTMLElement
    const back = header.querySelector('a')!
    const paper = storyPanel.current!
    const stage = preview.current!
    const viewport = windowRef.current!
    const content = sheet.current!
    const motion = matchMedia('(min-height: 560px) and (prefers-reduced-motion: no-preference)')
    const hover = matchMedia('(min-width: 761px) and (any-hover: hover) and (any-pointer: fine)')
    let frame = 0, lastTime = 0, position = window.scrollY, distance = 0

    function draw(now: number) {
      frame = 0
      const bounds = paper.getBoundingClientRect()
      document.documentElement.classList.toggle('nx-paper-nav', bounds.top < 48 && bounds.bottom > 48)
      if (!motion.matches) return

      const y = window.scrollY
      const delta = y - position
      if (Math.abs(delta) < .2 || Math.abs(delta) > window.innerHeight) {
        position = y
        lastTime = 0
      } else {
        const elapsed = lastTime ? now - lastTime : 16
        position = y - delta * Math.exp(-elapsed / 80)
        lastTime = now
        schedule()
      }

      const progress = clamp(position / Math.max(1, header.offsetHeight - panel.offsetHeight))
      const rect = stage.getBoundingClientRect()
      const start = rect.top + y
      const offset = Math.max(0, Math.min(distance, position - start))
      const coverage = clamp(Math.min(1 - rect.top / window.innerHeight, rect.bottom / window.innerHeight) * 2 - .95)
      panel.style.setProperty('--progress', String(progress))
      stage.style.setProperty('--coverage', String(coverage))
      back.inert = progress > .86
      // Keep the browser chrome still. Only the industry guide moves through it.
      content.style.transform = `translate3d(0, ${-offset}px, 0)`
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    function tilt(event?: PointerEvent) {
      if (event && (!motion.matches || !hover.matches || event.pointerType === 'touch')) return
      const x = event ? event.clientX / window.innerWidth - .5 : 0
      const y = event ? event.clientY / window.innerHeight - .5 : 0
      panel.style.setProperty('--yaw', x * 7 + 'deg')
      panel.style.setProperty('--pitch', -y * 5 + 'deg')
    }

    function measure() {
      // Allow for different package counts, text wrapping and font changes.
      distance = motion.matches ? Math.max(0, content.offsetHeight - viewport.clientHeight) : 0
      stage.style.setProperty('--distance', distance + 'px')
      schedule()
    }

    const resetTilt = () => tilt()
    function reset() {
      stage.classList.toggle(styles.pinned, motion.matches)
      panel.style.removeProperty('--progress')
      content.style.removeProperty('transform')
      back.inert = false
      position = window.scrollY
      resetTilt()
      measure()
    }

    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    observer.observe(content)
    panel.addEventListener('pointermove', tilt)
    panel.addEventListener('pointerleave', resetTilt)
    panel.addEventListener('pointercancel', resetTilt)
    motion.addEventListener('change', reset)
    hover.addEventListener('change', resetTilt)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    reset()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      panel.removeEventListener('pointermove', tilt)
      panel.removeEventListener('pointerleave', resetTilt)
      panel.removeEventListener('pointercancel', resetTilt)
      motion.removeEventListener('change', reset)
      hover.removeEventListener('change', resetTilt)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      document.documentElement.classList.remove('nx-paper-nav')
    }
  }, [])

  return (
    <>
      <header ref={heroStage} className={styles.hero}>
        <div className={`nx-panel ${styles.panel}`}>
          <div className={styles.plane}>{hero}</div>
        </div>
      </header>
      <section data-nx-native="" ref={storyPanel} className={`nx-panel ${styles.story}`}>{story}</section>
      <section ref={preview} className={styles.preview} aria-label="Industry solution overview">
        <div className={`nx-panel ${styles.backdrop}`}>
          <div className={styles.browser}>
            <div className={styles.toolbar} aria-hidden><i /><i /><i /></div>
            <div className={styles.viewport} ref={windowRef}>
              <div ref={sheet}>{children}</div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
