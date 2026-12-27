'use client'

import { useEffect, useRef, type CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import ServiceCard from '@/components/showcase/ServiceCard'
import { services } from '@/lib/services'
import styles from './services.module.css'

const intro = 64
const stride = 42
const travel = intro + stride * (services.length - 1) + 26
const clamp = (n: number) => Math.max(0, Math.min(n, 1))
function ease(n: number) {
  const t = clamp(n)
  return t * t * (3 - 2 * t)
}

export default function ServiceDeck() {
  const stage = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const titles = useRef<HTMLDivElement>(null)
  const deck = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = stage.current!
    const pin = panel.current!
    const copy = heading.current!
    const cards = Array.from(deck.current!.querySelectorAll('a'))
    const names = Array.from(titles.current!.querySelectorAll('a'))
    const hover = matchMedia('(any-hover: hover) and (any-pointer: fine)')
    let frame = 0, lastTime = 0, position = -1
    let distance = 0, inset = 0, small = false

    function draw(now: number) {
      frame = 0
      if (!distance) return
      const top = section.getBoundingClientRect().top
      const target = travel * clamp((inset - top) / distance)
      if (target === position) return
      const elapsed = lastTime ? now - lastTime : 16
      const difference = Math.abs(target - position)
      // Follow fractional scroll positions, including when the visitor reverses direction.
      if (position < 0 || difference < .01 || difference > 2.5 * stride) {
        position = target
        lastTime = 0
      } else {
        position = target + (position - target) * Math.exp(-elapsed / 90)
        lastTime = now
        schedule()
      }
      const open = ease(position / (intro * .9))
      const current = (services.length - 1) * clamp((position - intro) / (stride * (services.length - 1)))
      const active = Math.round(current)
      pin.style.setProperty('--open', String(open))
      copy.inert = open > .55

      cards.forEach((card, i) => {
        const delta = i - current
        const depth = Math.max(0, delta)
        const lift = clamp(-delta)
        const fan = depth * (1 - open)
        const opacity = (1 - ease((depth - 2) / 1.6)) * (1 - ease((lift - .57) / .43))
        card.style.opacity = String(opacity)
        card.style.pointerEvents = depth < 1 && lift < .85 ? 'auto' : 'none'
        card.style.zIndex = String(cards.length - i)
        // Fold the fan into a stack, then peel each card away from the one below.
        const x = fan * 15 + lift * (small ? 125 : 13)
        const y = depth * (3 - open * 6) - lift * (small ? 20 : 148)
        card.style.transform = `translate3d(${x}%,${y}%,0) rotate(${fan * 6 + lift * 15}deg) scale(${1 - depth * .06 + lift * .065})`

        const name = names[i]
        const angle = delta * .405
        const visible = Math.abs(delta) < 3.7
        name.style.visibility = visible ? 'visible' : 'hidden'
        if (!visible) return
        name.style.opacity = String(1 - ease((Math.abs(delta) - .7) / 3))
        name.style.transform = `translateY(${Math.sin(angle) * 2.93}em) rotateX(${-angle}rad)`
        name.classList.toggle(styles.active, active === i)
      })
    }

    function schedule() {
      if (distance && !frame) frame = requestAnimationFrame(draw)
    }

    function measure() {
      small = matchMedia('(max-width: 760px)').matches
      position = -1
      const style = getComputedStyle(pin)
      inset = parseFloat(style.top) || 0
      distance = style.position === 'sticky' ? section.offsetHeight - pin.offsetHeight : 0
      if (!distance) {
        cards.forEach(card => card.removeAttribute('style'))
        copy.inert = false
        pin.style.removeProperty('--open')
        reset()
      }
      schedule()
    }

    function move(event: PointerEvent) {
      if (small || !distance || !hover.matches || event.pointerType === 'touch') return
      const bounds = pin.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width - .5
      const y = (event.clientY - bounds.top) / bounds.height - .5
      pin.style.setProperty('--yaw', x * 8 + 'deg')
      pin.style.setProperty('--pitch', y * -7 + 'deg')
    }
    function reset() {
      pin.style.removeProperty('--yaw')
      pin.style.removeProperty('--pitch')
    }

    // Tab through the actual service links in order, bringing each card to the front.
    function showFocused(event: FocusEvent) {
      const link = event.target as HTMLAnchorElement
      if (!distance || !link.matches(':focus-visible')) return
      const i = cards.indexOf(link)
      const offset = i < 0 ? 0 : intro + i * stride
      const start = window.scrollY + section.getBoundingClientRect().top - inset
      position = -1
      window.scrollTo({ top: start + distance * offset / travel, behavior: 'instant' })
      schedule()
    }

    const observer = new ResizeObserver(measure)
    observer.observe(section)
    observer.observe(pin)
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    pin.addEventListener('pointermove', move)
    pin.addEventListener('pointerleave', reset)
    pin.addEventListener('focusin', showFocused)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      pin.removeEventListener('pointermove', move)
      pin.removeEventListener('pointerleave', reset)
      pin.removeEventListener('focusin', showFocused)
    }
  }, [])

  return (
    <section className={styles.stage} ref={stage} style={{ '--travel': travel + 'svh', '--intro': intro + 'svh' } as CSSProperties}>
      <div id="catalog" className={styles.anchor} />
      <div className={`nx-panel ${styles.pin}`} ref={panel}>
        <div className={styles.plane}>
          <header ref={heading} className={styles.intro}>
            <div>
              <p className="nx-label">Our services</p>
              <h1>We connect<br /><span>your operations.</span></h1>
            </div>
            <div className="nx-lower">
              <p>We set up ERPNext and Odoo, build websites and mobile apps, and connect them to the systems your team already uses.</p>
              <div className="nx-actions">
                <a className="nx-btn nx-ghost" href="#catalog">Explore services</a>
                <Link href="/contact" className="nx-btn">Get in touch <ArrowRight size={17} /></Link>
              </div>
            </div>
          </header>
          <div className={styles.directory}>
            <h2 className="nx-label">How we can help</h2>
            <div className={styles.wheel} ref={titles} aria-hidden="true">
              {services.map(service => (
                <Link href={service.href} key={service.href} tabIndex={-1}>{service.name}</Link>
              ))}
            </div>
          </div>
          <div className={styles.deck} ref={deck}>
            {services.map((service, i) => <ServiceCard index={i} key={service.href} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
