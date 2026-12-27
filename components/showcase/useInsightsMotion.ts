import { useEffect, useRef } from 'react'
import styles from './insights.module.css'

const clamp = (value: number) => Math.min(1, Math.max(0, value))
function ease(value: number) {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

export default function useInsightsMotion() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = root.current!
    const get = (name: string) => container.querySelector<HTMLElement>('.' + name)!
    const hero = get(styles.hero)
    const panel = get(styles.panel)
    const summary = get(styles.summary)
    const example = get(styles.example)
    const cards = Array.from(get(styles.deck).children) as HTMLElement[]
    const rows = Array.from(get(styles.rows).children) as HTMLElement[]
    const band = get(styles.topics)
    const library = get(styles.library)
    const motion = matchMedia('(min-height: 560px) and (prefers-reduced-motion: no-preference) and (scripting: enabled)')
    const prompts = cards.map(card => card.dataset.prompt ?? '')
    let frame = 0
    let last = 0
    let position = window.scrollY
    const mounted = performance.now()

    function renderCards(progress: number, now: number) {
      panel.style.setProperty('--dock', String(ease(progress / .125)))
      panel.style.setProperty('--fade', String(ease((progress - .045) / .10)))
      panel.style.setProperty('--away', String(ease(progress / .085)))
      if (summary.inert !== (progress >= .085)) summary.inert = progress >= .085

      // Give each card a short entrance, a reading pause and a receding exit.
      const step = .86 / cards.length
      let prompt = prompts[0] ?? ''
      cards.forEach((card, i) => {
        const phase = (progress - .065) / step - i
        const enter = ease(phase / .52)
        const exit = i === cards.length - 1 ? 0 : ease((phase - 1.09) / .49)
        card.style.setProperty('--rise', String(1 - enter))
        card.style.setProperty('--recede', String(exit))
        const hidden = enter < .5 || exit > .28
        if (card.inert !== hidden) card.inert = hidden
        if (i > 0 && phase > .08) {
          const typing = clamp((phase - .08) / .55)
          const next = prompts[i]
          prompt = typing < .3
            ? prompts[i - 1].slice(0, Math.round(prompts[i - 1].length * (1 - typing / .3)))
            : next.slice(0, Math.round(next.length * (typing - .3) / .7))
        }
      })
      if (progress < .065 && now - mounted < prompt.length * 42) {
        prompt = prompt.slice(0, Math.floor((now - mounted) / 42))
        schedule()
      }
      if (example.textContent !== prompt) example.textContent = prompt
    }

    function draw(now: number) {
      frame = 0
      const y = window.scrollY
      const grid = library.getBoundingClientRect()
      document.documentElement.classList.toggle('nx-paper-nav', grid.top < 48 && grid.bottom > 48)
      if (!motion.matches) return

      const delta = y - position
      if (Math.abs(delta) < .25 || Math.abs(delta) > window.innerHeight) {
        position = y
        last = 0
      } else {
        position = y - delta * Math.exp(-(last ? now - last : 16) / 82)
        last = now
        schedule()
      }

      const heroRect = hero.getBoundingClientRect()
      const bandRect = band.getBoundingClientRect()
      const pinHeight = panel.offsetHeight
      const heroProgress = clamp((position - y - heroRect.top) / (heroRect.height - pinHeight))
      const bandProgress = clamp((position - y - bandRect.top) / (bandRect.height - pinHeight))
      if (heroRect.bottom > 0) renderCards(heroProgress, now)
      if (bandRect.top < window.innerHeight && bandRect.bottom > 0) {
        rows.forEach((row, i) => {
          if (row.querySelector(':focus-visible')) return
          const travel = row.scrollWidth - row.clientWidth
          row.scrollLeft = travel * (i % 2 ? 1 - bandProgress : bandProgress)
        })
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    function reset() {
      container.classList.toggle(styles.animated, motion.matches)
      if (!motion.matches) {
        summary.inert = false
        example.textContent = prompts[0] ?? 'Search articles'
        rows.forEach(row => { row.scrollLeft = 0 })
      }
      position = window.scrollY
      schedule()
    }

    function tilt(event?: PointerEvent) {
      if (!motion.matches || (event && event.pointerType !== 'mouse')) return
      const x = event ? event.clientX / window.innerWidth - .5 : 0
      const y = event ? event.clientY / window.innerHeight - .5 : 0
      panel.style.setProperty('--yaw', x * 4 + 'deg')
      panel.style.setProperty('--pitch', y * -3 + 'deg')
    }

    const resetTilt = () => tilt()
    const observer = new ResizeObserver(schedule)
    observer.observe(container)
    observer.observe(library)
    panel.addEventListener('pointermove', tilt)
    panel.addEventListener('pointerleave', resetTilt)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', reset)
    reset()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      panel.removeEventListener('pointermove', tilt)
      panel.removeEventListener('pointerleave', resetTilt)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', reset)
      document.documentElement.classList.remove('nx-paper-nav')
    }
  }, [])

  return root
}
