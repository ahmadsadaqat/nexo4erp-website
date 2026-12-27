'use client'

import { useEffect, useRef, type ReactNode } from 'react'

export default function AboutPanel({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = panel.current!
    const intro = element.querySelector<HTMLElement>('.nx-about-tilt')!
    const hover = window.matchMedia('(min-width: 761px) and (any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)')

    function reset() {
      intro.style.removeProperty('transform')
    }

    function move(event: PointerEvent) {
      if (!hover.matches || event.pointerType === 'touch') return reset()
      const bounds = element.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width
      const angle = (Math.max(0, Math.min(1, x)) - .5) * 7.2
      intro.style.transform = `perspective(max(1400px, 85vw)) rotateY(${angle}deg)`
    }

    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', reset)
    element.addEventListener('pointercancel', reset)
    hover.addEventListener('change', reset)
    window.addEventListener('blur', reset)
    return () => {
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', reset)
      element.removeEventListener('pointercancel', reset)
      hover.removeEventListener('change', reset)
      window.removeEventListener('blur', reset)
    }
  }, [])

  return <div ref={panel} className="nx-about-panel nx-panel">{children}</div>
}
