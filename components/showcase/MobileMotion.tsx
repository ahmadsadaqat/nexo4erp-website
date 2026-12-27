'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Pinned sequences own their transforms. Observe only their independent content
// and the ordinary article, grid and list blocks on the supporting pages.
const entrances = [
  '[data-nx-enter]', '[data-nx-list] > *', '.nx-close > div',
  '#articles-heading', '#catalog-title', '#clients-title',
  '#details > nav', '#details article > :is(p,img)',
  'main:not(.nx-directory) .grid > *',
  'main:not(.nx-directory) > section:not(.nx-about,.nx-mast) > div > :is(h2,h3,p,.text-center)',
  'main:not(.nx-directory) > section > div > .space-y-4 > div',
  'main:not(.nx-directory) > section > p',
  'main:not(.nx-directory) .prose > :is(h2,p,ul)',
  'main > article section > :is(h2,div,ul)', 'main > article h3',
  'main:not(.nx-directory) h1 + p',
]

function watchPage(main: HTMLElement) {
  const timelines = CSS.supports('animation-timeline: view()')
  const targets = [...entrances]
  if (!timelines) targets.push(
    '#details article > :is(section,div)', '[data-nx-native] > *',
    '#contact-form > div > *', '#contact-form form > label'
  )
  if (matchMedia('(max-height: 559px)').matches) {
    targets.push('.nx-card', '#featured-title', '#topic-heading', '.nx-figures li')
  }
  const selector = targets.join(',')
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      // Unobserve before moving the element so a slow scroll across the
      // viewport edge cannot repeatedly restart its entrance.
      observer.unobserve(target)
      target.classList.add('nx-in-view')
    }
  })
  main.querySelectorAll(selector).forEach(node => observer.observe(node))

  // Filtered cards can be removed and inserted again without a route change.
  const results = new MutationObserver(changes => {
    for (const change of changes) {
      change.removedNodes.forEach(node => {
        if (node instanceof Element) {
          observer.unobserve(node)
          node.classList.remove('nx-in-view')
        }
      })
      change.addedNodes.forEach(node => {
        if (node instanceof Element) observer.observe(node)
      })
    }
  })
  main.querySelectorAll('#articles [data-nx-list], #catalog [data-nx-list]').forEach(grid => {
    results.observe(grid, { childList: true })
  })

  // Browsers without view timelines still get the same scroll-linked reading
  // and zoom effects. Use the actual panel height, including wrapped copy.
  const stages = main.querySelectorAll<HTMLElement>(timelines ? '.nx-mast' : '.nx-mast, [data-nx-scroll]')
  stages.forEach(stage => stage.classList.add('nx-tracked'))
  let frame = 0
  function paint() {
    frame = 0
    for (const stage of stages) {
      const bounds = stage.getBoundingClientRect()
      const panel = stage.firstElementChild as HTMLElement
      const distance = stage.matches('.nx-mast') ? bounds.height : bounds.height - panel.offsetHeight
      const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(1, distance)))
      stage.style.setProperty('--nx-progress', String(progress))
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint)
  }
  if (stages.length) {
    paint()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
  }
  return () => {
    observer.disconnect()
    results.disconnect()
    main.querySelectorAll('.nx-in-view').forEach(node => node.classList.remove('nx-in-view'))
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    cancelAnimationFrame(frame)
    stages.forEach(stage => {
      stage.classList.remove('nx-tracked')
      stage.style.removeProperty('--nx-progress')
    })
  }
}

export default function MobileMotion() {
  const path = usePathname()
  useEffect(() => {
    if (path === '/') return
    const mobile = matchMedia('(max-width: 820px) and (prefers-reduced-motion: no-preference)')
    const short = matchMedia('(max-height: 559px)')
    let stop: (() => void) | undefined
    function sync() {
      stop?.()
      const main = document.querySelector<HTMLElement>('main:not(.nx-home)')
      stop = mobile.matches && main ? watchPage(main) : undefined
    }
    sync()
    mobile.addEventListener('change', sync)
    short.addEventListener('change', sync)
    return () => {
      mobile.removeEventListener('change', sync)
      short.removeEventListener('change', sync)
      stop?.()
    }
  }, [path])
  return null
}
