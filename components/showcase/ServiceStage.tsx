'use client'

import { useEffect, useRef, type CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react'
import { services } from '@/lib/services'
import ServiceCard from './ServiceCard'

const count = services.length
// Distances in hundredths of the small viewport height.
const desktop = { intro: 110, stride: 48, end: 10 }
const phone = { intro: 78, stride: 35, end: 14 }
function lengthOf(scene: typeof desktop) {
  return scene.intro + scene.stride * (count - 1) + scene.end
}
const clamp = (value: number) => Math.min(1, Math.max(0, value))
const smooth = (value: number) => {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

export default function ServiceStage() {
  const stage = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = stage.current!
    const sticky = root.querySelector<HTMLElement>('.nx-sticky')!
    const plane = root.querySelector<HTMLElement>('.nx-hero-plane')!
    const copy = root.querySelector<HTMLElement>('.nx-intro')!
    const deck = root.querySelector<HTMLElement>('.nx-deck')!
    const cards = Array.from(deck.querySelectorAll('a'))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const compact = window.matchMedia('(max-width: 820px)')
    const hover = window.matchMedia('(min-width: 821px) and (any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    let pointerX = 0, pointerY = 0, tiltX = 0, tiltY = 0
    let height = 0, distance = 0, cardWidth = 0, radius = 0, frontDepth = 0
    let frame = 0, previous = 0, offset = 0, current = 0, lastIndex = -1
    let progress = 0, travel = 0, offscreen = false, scrollChanged = true
    let scene = desktop, inset = 0

    function resetTilt() {
      pointerX = pointerY = 0
      if (tiltX || tiltY) schedule()
    }
    function movePointer(event: PointerEvent) {
      if (!hover.matches || event.pointerType === 'touch') return resetTilt()
      pointerX = 2 * clamp(event.clientX / document.documentElement.clientWidth) - 1
      pointerY = 2 * clamp(event.clientY / window.innerHeight) - 1
      schedule()
    }

    function updateScroll() {
      scrollChanged = false
      const top = root.getBoundingClientRect().top
      offscreen = top + height + distance < 0
      progress = distance ? clamp((inset - top) / distance) : 0
      travel = smooth(progress * lengthOf(scene) / (scene.intro - 5))
      sticky.style.setProperty('--land', String(travel))
      sticky.classList.toggle('is-landed', travel > .85)
      sticky.style.setProperty('--phase', String(progress))
      copy.inert = travel > .7
      document.documentElement.classList.toggle('nx-paper-nav', travel > .85 && top + distance + height > 36)
    }

    function paint(now: number) {
      frame = 0
      if (scrollChanged) updateScroll()
      const dt = previous ? Math.min(50, now - previous) : 16
      const follow = (from: number, to: number, duration: number) =>
        reduced.matches || Math.abs(to - from) < .0001 ? to : to + (from - to) * Math.exp(-dt / duration)

      // Keep fractional turns even when scrolling stops. Only keyboard and
      // swipe gestures add a whole card to the scroll position.
      const position = progress * lengthOf(scene)
      const target = offset + clamp((position - scene.intro) / (scene.stride * (count - 1))) * (count - 1)
      current = follow(current, target, compact.matches ? 72 : 105)
      tiltX = follow(tiltX, pointerX, 145)
      tiltY = follow(tiltY, pointerY, 145)

      const heroTilt = tiltX * 3.6 * (1 - smooth(position / 46))
      plane.style.transform = heroTilt ? `perspective(max(1400px, 85vw)) rotateY(${heroTilt}deg)` : ''
      const yaw = tiltX * .072 * travel
      const pitch = tiltY * .04 * travel
      const arc = Math.sin(Math.PI * travel)
      const scale = 1 - arc * .13
      const index = ((Math.round(current) % count) + count) % count
      const keepFocus = lastIndex !== index && deck.contains(document.activeElement)

      cards.forEach((card, i) => {
        const delta = i - current
        const step = delta - Math.round(delta / count) * count
        const angle = step * Math.PI / 3 + yaw
        const separation = Math.abs(step)
        const front = 1 - smooth(separation / .91)
        const side = 1 - smooth((Math.abs(angle) - .84) / .48)
        const alpha = front * (1 - travel) + side * travel
        card.style.visibility = alpha < .001 ? 'hidden' : 'visible'
        // Mid-turn both front faces can be clicked. Keep one keyboard stop.
        const inactive = separation > .72
        if (card.inert !== inactive) card.inert = inactive
        if (lastIndex !== index) card.tabIndex = index === i ? 0 : -1
        if (alpha < .001) return

        // Pitch the entire ring around its center so the side cards follow
        // the same orbit as the front card when the pointer moves vertically.
        const depth = Math.cos(angle) * radius
        const x = Math.sin(angle) * (radius * travel + cardWidth * .42 * (1 - travel))
        const y = height * .06 * arc - depth * Math.sin(pitch)
        const z = depth * Math.cos(pitch) - radius + frontDepth * travel
        card.style.opacity = String(alpha)
        card.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateX(${pitch}rad) rotateY(${angle + arc * .54}rad) rotateZ(${-arc * 10}deg) scale(${scale})`
      })
      if (keepFocus) cards[index].focus({ preventScroll: true })
      lastIndex = index
      if (target !== current || tiltX !== pointerX || tiltY !== pointerY) schedule()
      previous = frame ? now : 0
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    function onScroll() {
      if (!distance || (offscreen && root.getBoundingClientRect().bottom < 0)) return
      scrollChanged = true
      schedule()
    }
    function measure() {
      const layout = getComputedStyle(sticky)
      scene = compact.matches ? phone : desktop
      inset = parseFloat(layout.top) || 0
      height = sticky.clientHeight
      cardWidth = deck.clientWidth
      distance = layout.position === 'sticky' ? Math.max(0, root.offsetHeight - height) : 0
      radius = Math.min(sticky.clientWidth * (compact.matches ? .64 : .31), cardWidth * 1.41)
      if (compact.matches && distance) {
        // Start below the actual text, then move the same card to the centre.
        const start = copy.offsetTop + copy.offsetHeight + 26 + deck.clientHeight / 2
        sticky.style.setProperty('--card-start', `${start - height / 2}px`)
      }
      // Cap projected height so a tilted card clears the nav and service link.
      const perspective = cardWidth * 4.8
      const maxHeight = Math.max(deck.clientHeight, height - 210)
      frontDepth = Math.min(radius * .76, perspective * (1 - deck.clientHeight / maxHeight))
      deck.style.perspective = `${perspective}px`
      scrollChanged = true
      schedule()
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey) return
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      offset += event.key === 'ArrowRight' ? 1 : -1
      schedule()
    }
    let start: Touch | null = null
    function onTouchStart(event: TouchEvent) {
      start = event.touches.length === 1 ? event.touches[0] : null
    }
    function onTouchEnd(event: TouchEvent) {
      if (!start) return
      const end = event.changedTouches[0]
      const dx = end.clientX - start.clientX
      const dy = end.clientY - start.clientY
      start = null
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return
      offset -= Math.sign(dx)
      schedule()
    }
    const observer = new ResizeObserver(measure)
    root.classList.add('has-motion')
    observer.observe(sticky)
    observer.observe(root)
    observer.observe(copy)
    observer.observe(deck)
    deck.addEventListener('keydown', onKeyDown)
    deck.addEventListener('touchstart', onTouchStart, { passive: true })
    deck.addEventListener('touchend', onTouchEnd, { passive: true })
    sticky.addEventListener('pointermove', movePointer)
    sticky.addEventListener('pointerleave', resetTilt)
    sticky.addEventListener('pointercancel', resetTilt)
    window.addEventListener('blur', resetTilt)
    hover.addEventListener('change', resetTilt)
    window.addEventListener('scroll', onScroll, { passive: true })
    measure()
    return () => {
      cancelAnimationFrame(frame)
      root.classList.remove('has-motion')
      observer.disconnect()
      deck.removeEventListener('keydown', onKeyDown)
      deck.removeEventListener('touchstart', onTouchStart)
      deck.removeEventListener('touchend', onTouchEnd)
      sticky.removeEventListener('pointermove', movePointer)
      sticky.removeEventListener('pointerleave', resetTilt)
      sticky.removeEventListener('pointercancel', resetTilt)
      window.removeEventListener('blur', resetTilt)
      hover.removeEventListener('change', resetTilt)
      window.removeEventListener('scroll', onScroll)
      document.documentElement.classList.remove('nx-paper-nav')
    }
  }, [])

  return (
    <section ref={stage} className="nx-stage" aria-label="NEXO 4 ERP and services"
      style={{
        '--stage-height': `${100 + lengthOf(desktop)}svh`,
        '--phone-height': `${100 + lengthOf(phone)}svh`,
        '--phone-intro': `${phone.intro}svh`,
      } as CSSProperties}>
      <div className="nx-sticky">
        <div className="nx-sky nx-panel" aria-hidden="true" />
        <div className="nx-hero-plane">
          <div className="nx-intro">
            <div>
              <p className="nx-label">ERPNext <b>·</b> Websites <b>·</b> Mobile apps</p>
              <h1>Your business,<br /><span>connected by<br />ERPNext.</span></h1>
            </div>
            <div className="nx-lower">
              <p>We connect sales, inventory, manufacturing and finance for businesses across Pakistan. Our team also builds websites, mobile apps and integrations.</p>
              <div className="nx-actions">
                <Link className="nx-btn nx-ghost" href="/industries">Our industries</Link>
                <Link className="nx-btn" href="/contact">Get in touch <ArrowRight size={18} /></Link>
              </div>
              <p className="nx-location"><MapPin size={15} /> Lahore, Pakistan <span /> ERPNext specialists</p>
            </div>
            <a className="nx-scroll" href="#services">Scroll to explore <ArrowDown size={17} /></a>
          </div>
          <div className="nx-reel nx-panel" aria-hidden="true">
            <div>Our services &nbsp;·&nbsp; Our services &nbsp;·&nbsp; Our services &nbsp;·&nbsp; Our services</div>
          </div>
          <div className="nx-showcase">
            <div className="nx-deck" aria-label="Services" aria-roledescription="carousel" aria-keyshortcuts="ArrowLeft ArrowRight" role="group">
              {services.map((s, index) => <ServiceCard key={s.href} index={index} />)}
            </div>
          </div>
          <Link className="nx-all nx-btn nx-black" href="/services">All services <ArrowRight size={17} /></Link>
        </div>
      </div>
      <div id="services" />
    </section>
  )
}
