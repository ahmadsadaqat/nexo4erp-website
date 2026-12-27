'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

// The four bars from the NEXO wordmark, relative to a 118 × 131 viewBox.
const mark = 'M0 44L22 32V111H0Z M32 12L54 0V131H32Z M64 44L86 32V119H64Z M96 16L118 4V95H96Z'
const clamp = (x: number) => Math.max(0, Math.min(1, x))
function ease(x: number) {
  const t = clamp(x)
  return t * t * (3 - 2 * t)
}

export default function IndustryRail({ story, children }: { story: ReactNode; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const anchor = useRef<HTMLDivElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const logo = useRef<SVGSVGElement>(null)
  const aperture = useRef<SVGPathElement>(null)
  const workflow = useRef<HTMLElement>(null)
  const industries = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = root.current!
    const panel = pin.current!
    const row = track.current!
    const symbol = logo.current!
    const mask = aperture.current!
    const intro = workflow.current!
    const gallery = industries.current!
    let frame = 0
    let duration = 0, width = 0, height = 0, unit = 0, railLength = 0
    let previous = -1
    let lastFrame = 0, inset = 0, lastFraction = -1, lastLeft = 0

    function reveal(progress: number) {
      if (progress === previous) return
      previous = progress
      const fade = ease((progress - .66) / .095)
      const zoom = clamp((progress - .65) / .33)
      // Aim the zoom into the second bar. The center of the complete mark
      // is empty, so scaling around the middle would leave a permanent gap.
      const fullScale = (width / unit + 32) / 22 + 1
      const initial = .88 + .22 * ease(progress / .52) + .45 * ease((progress - .46) / .26)
      const scale = initial + (fullScale - 1.55) * zoom ** (width <= 820 ? 2.4 : 3.4)
      const shift = 16 * unit * (scale - 1)
      const finished = zoom === 1
      const open = fade > 0
      intro.style.setProperty('--copy-fade', String(1 - ease((progress - .53) / .14)))
      intro.style.setProperty('--stats-fade', String(1 - ease((progress - .68) / .13)))
      intro.style.setProperty('--copy-visibility', progress >= .67 ? 'hidden' : 'visible')
      intro.inert = progress >= .81
      symbol.style.opacity = String(1 - fade)
      if (fade < 1) symbol.style.transform = `translateX(${shift}px) scale(${scale})`

      gallery.style.visibility = open ? 'visible' : 'hidden'
      gallery.inert = !finished
      gallery.style.opacity = String(fade)
      gallery.style.clipPath = finished ? 'none' : 'url(#nx-logo-window)'
      if (open && !finished) {
        mask.setAttribute('transform', `translate(${width / 2 + shift} ${height / 2}) scale(${unit * scale}) translate(-59 -65.5)`)
      }
    }

    function update(now: number) {
      frame = 0
      if (!duration) return
      const y = inset - section.getBoundingClientRect().top
      // Ease discrete wheel steps, but immediately follow jumps and restored scroll positions.
      const target = clamp(y / duration)
      const distance = Math.abs(target - previous)
      if (distance > .0001 && distance < .65) {
        const elapsed = lastFrame ? now - lastFrame : 16
        reveal(target + (previous - target) * Math.exp(-elapsed / 80))
        lastFrame = now
        schedule()
      } else {
        reveal(target)
        lastFrame = 0
      }
      const fraction = clamp((y - duration) / railLength)
      if (fraction === lastFraction) return
      const max = row.scrollWidth - row.clientWidth
      // After a horizontal swipe, continue from that card on the next vertical scroll.
      if (Math.abs(row.scrollLeft - lastLeft) > 1) lastLeft = row.scrollLeft
      const delta = fraction - lastFraction
      if (lastFraction < 0) lastLeft = fraction * max
      else if (delta > 0) lastLeft += (max - lastLeft) * delta / (1 - lastFraction)
      else lastLeft += lastLeft * delta / lastFraction
      row.scrollLeft = lastLeft
      lastFraction = fraction
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    function measure() {
      duration = anchor.current!.offsetTop
      inset = parseFloat(getComputedStyle(panel).top) || 0
      lastFraction = -1
      height = panel.clientHeight
      width = panel.clientWidth
      unit = parseFloat(getComputedStyle(symbol).width) / 118
      railLength = section.offsetHeight - duration - height
      previous = -1
      if (!duration) {
        intro.inert = gallery.inert = false
        intro.removeAttribute('style')
        gallery.removeAttribute('style')
        symbol.removeAttribute('style')
      }
      schedule()
    }
    const observer = new ResizeObserver(measure)
    section.classList.add('has-motion')
    observer.observe(section)
    observer.observe(panel)
    observer.observe(symbol)
    window.addEventListener('scroll', schedule, { passive: true })
    measure()
    return () => {
      cancelAnimationFrame(frame)
      section.classList.remove('has-motion')
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
    }
  }, [])

  function goTo(x: number) {
    const section = root.current!
    const row = track.current!
    const start = anchor.current!.offsetTop
    if (!start) return row.scrollTo({ left: x })
    const length = section.offsetHeight - start - pin.current!.clientHeight
    const inset = parseFloat(getComputedStyle(pin.current!).top) || 0
    const top = section.getBoundingClientRect().top - inset + start
    const progress = clamp(-top / length)
    const delta = x - row.scrollLeft
    const remaining = row.scrollWidth - row.clientWidth - row.scrollLeft
    const fraction = delta > 0
      ? progress + (1 - progress) * clamp(delta / Math.max(1, remaining))
      : progress - progress * clamp(-delta / Math.max(1, row.scrollLeft))
    if (fraction === progress) return row.scrollTo({ left: x, behavior: 'smooth' })
    window.scrollTo({ top: window.scrollY + top + length * fraction })
  }

  return (
    <div className="nx-flow" ref={root} id="features">
      <div className="nx-industry-anchor" id="industries" ref={anchor} />
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="nx-logo-window" clipPathUnits="userSpaceOnUse">
            <path ref={aperture} d={mark} />
          </clipPath>
        </defs>
      </svg>
      <div className="nx-flow-pin" ref={pin}>
        <section className="nx-story nx-panel" ref={workflow}>
          {story}
          <svg className="nx-story-logo" ref={logo} viewBox="0 0 118 131" fill="white" aria-hidden="true">
            <path d={mark} />
          </svg>
        </section>
        <section className="nx-work nx-panel" ref={industries}>
          <header>
            <h2>Industries we serve</h2>
            <div>
              <button aria-label="Previous industry" onClick={() => goTo(track.current!.scrollLeft - track.current!.firstElementChild!.clientWidth - 20)}><ArrowLeft /></button>
              <button aria-label="Next industry" onClick={() => goTo(track.current!.scrollLeft + track.current!.firstElementChild!.clientWidth + 20)}><ArrowRight /></button>
            </div>
          </header>
          <div className="nx-rail" ref={track} onFocus={event => {
            if (event.target.matches(':focus-visible')) goTo(event.target.offsetLeft - track.current!.clientWidth * .05)
          }}>{children}</div>
          <Link href="/industries" className="nx-btn nx-ghost">All industries <ArrowRight size={17} /></Link>
        </section>
      </div>
    </div>
  )
}
