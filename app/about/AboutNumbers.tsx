'use client'

import { useEffect, useRef } from 'react'

type Figure = { value: number; suffix: string; label: string }
const clamp = (n: number) => Math.max(0, Math.min(1, n))

export default function AboutNumbers({ figures }: { figures: Figure[] }) {
  const stage = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const progress = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = stage.current!
    const list = track.current!
    const digits = list.querySelectorAll<HTMLElement>('[data-count]')
    const startedAt = figures.map(() => 0)
    let frame = 0
    let position = -1
    let lastTime = 0

    function draw(now: number) {
      frame = 0
      const bounds = section.getBoundingClientRect()
      const distance = bounds.height - panel.current!.offsetHeight
      document.documentElement.classList.toggle('nx-paper-nav', bounds.top < 40 && bounds.bottom > 40)
      if (distance < 1) {
        // Short screens and reduced motion show the complete list.
        if (position !== -1) {
          list.style.removeProperty('transform')
          digits.forEach((digit, i) => { digit.textContent = String(figures[i].value) })
          position = -1
        }
        return
      }

      const target = clamp(-bounds.top / distance)
      const elapsed = lastTime ? now - lastTime : 16
      const delta = target - position
      if (position < 0 || Math.abs(delta) < .0001 || Math.abs(delta) > .7) {
        position = target
        lastTime = 0
      } else {
        position = target - delta * Math.exp(-elapsed / 80)
        lastTime = now
        schedule()
      }

      // Hold each figure for the count, then slide into the next one.
      const step = position * figures.length
      const index = Math.min(Math.floor(step), figures.length - 1)
      const t = index === figures.length - 1 ? 0 : clamp((step - index - .64) / .36)
      const slide = index + t * t * (3 - 2 * t)
      list.style.transform = `translateY(${-100 * slide}%)`
      progress.current!.style.transform = `scaleX(${position})`
      digits.forEach((digit, i) => {
        // Finish the count even when the visitor stops partway through a slide.
        if (bounds.top > window.innerHeight * .6 || slide < i - .6) {
          startedAt[i] = 0
          return
        }
        if (!startedAt[i]) startedAt[i] = now
        const count = clamp(Math.max((step - i) / .5, (now - startedAt[i]) / 650))
        if (count < 1) schedule()
        const value = String(Math.round(figures[i].value * (1 - (1 - count) ** 3)))
        if (digit.textContent !== value) digit.textContent = value
      })
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(section)
    window.addEventListener('scroll', schedule, { passive: true })
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      document.documentElement.classList.remove('nx-paper-nav')
    }
  }, [figures])

  return (
    <div className="nx-figures" ref={stage}>
      <section className="nx-figures-panel nx-panel" ref={panel} aria-labelledby="numbers-title">
        <h2 className="nx-label" id="numbers-title">In numbers</h2>
        <div className="nx-figures-window">
          <ul ref={track}>
            {figures.map(({ value, suffix, label }) => (
              <li key={label}>
                <span className="sr-only">{value}{suffix} </span>
                <div className="nx-figure-value" aria-hidden="true">
                  <span data-count>{value}</span><span>{suffix}</span>
                </div>
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="nx-figures-line" aria-hidden="true"><div ref={progress} /></div>
      </section>
    </div>
  )
}
