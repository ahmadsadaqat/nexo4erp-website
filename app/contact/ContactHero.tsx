'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import styles from './contact.module.css'

const email = 'info@nexo4erp.com'
const phone = '+92 332 9400079'
const call = 'tel:+923329400079'
const whatsapp = 'https://wa.me/923329400079?text=' + encodeURIComponent('Hello, I would like to chat on WhatsApp about NEXO 4 ERP services.')
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', weekday: 'short',
  day: '2-digit', month: 'short', year: '2-digit', hourCycle: 'h23',
})

function useOfficeTime() {
  const [now, setNow] = useState<Date>()
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    function update() {
      setNow(new Date())
      timer = setTimeout(update, 60000 - Date.now() % 60000)
    }
    update()
    return () => clearTimeout(timer)
  }, [])
  if (!now) return null
  const parts = Object.fromEntries(clock.formatToParts(now).map(part => [part.type, part.value]))
  const open = !['Sat', 'Sun'].includes(parts.weekday) && Number(parts.hour) >= 9 && Number(parts.hour) < 18
  return { open, time: parts.hour + ':' + parts.minute, date: [parts.day, parts.month, parts.year].join(' ') }
}

export function Postmark() {
  const office = useOfficeTime()
  const path = useId()
  return (
    <svg className={styles.postmark} viewBox="0 0 264 166" aria-hidden="true">
      <defs>
        <path id={path} d="M117 83a65 65 0 1 1 130 0a65 65 0 1 1 -130 0" />
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="182" cy="83" r="78" />
        <circle cx="182" cy="83" r="56" />
        {[56, 74, 92, 110].map(y => (
          <path key={y} d={`M2 ${y} q9 -10 18 0 t18 0 t18 0 t18 0 t18 0 t13 0`} />
        ))}
      </g>
      <g fill="currentColor" textAnchor="middle">
        <text fontSize="11" letterSpacing="5.5"><textPath href={'#' + path} startOffset="25%">LAHORE</textPath></text>
        <text fontSize="11" letterSpacing="5"><textPath href={'#' + path} startOffset="75%">NEXO 4 ERP</textPath></text>
        <text x="182" y="86" fontSize="29" fontWeight="600">{office?.time}</text>
        <text x="182" y="106" fontSize="11" letterSpacing="2">{office?.date.toUpperCase()}</text>
      </g>
    </svg>
  )
}

function CopyEmail() {
  const [feedback, setFeedback] = useState('Copy')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setFeedback('Copied')
    } catch {
      setFeedback('Select to copy')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setFeedback('Copy'), 2500)
  }

  return (
    <button type="button" onClick={copy} aria-live="polite" title="Copy email address">
      {feedback} {feedback === 'Copied' ? <Check size={12} /> : <Copy size={11} />}
    </button>
  )
}

function usePostcardPointer() {
  const board = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const panel = board.current!
    const readout = panel.querySelector<HTMLElement>(`.${styles.crosshair} span`)!
    const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let cursor: { x: number; y: number } | null = null
    let frame = 0

    function draw() {
      frame = 0
      if (!cursor || !motion.matches) return
      const rect = panel.getBoundingClientRect()
      const x = cursor.x - rect.left
      const y = cursor.y - rect.top
      if (x < 0 || x > rect.width || y < 0 || y > rect.height) return
      const target = document.elementFromPoint(cursor.x, cursor.y)
      const letter = target?.getAttribute('data-letter')
      panel.style.setProperty('--x', x + 'px')
      panel.style.setProperty('--y', y + 'px')
      readout.style.setProperty('--offset', x > rect.width - 145 ? '-110%' : '16px')
      readout.style.setProperty('--vertical', y > rect.height - 80 ? '-115%' : '12px')
      readout.textContent = letter?.trim()
        ? letter + ' U+' + letter.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')
        : Math.round(100 * x / rect.width) + ', ' + Math.round(100 * y / rect.height)
    }

    function schedule() {
      if (cursor && !frame) frame = requestAnimationFrame(draw)
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || !motion.matches) return
      cursor = { x: event.clientX, y: event.clientY }
      schedule()
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return board
}

export default function ContactHero() {
  const board = usePostcardPointer()
  const office = useOfficeTime()
  const status = office ? (office.open ? 'Open now' : 'Currently closed') : 'Office hours'

  useEffect(() => {
    document.documentElement.classList.add('nx-paper-nav')
    return () => document.documentElement.classList.remove('nx-paper-nav')
  }, [])

  return (
    <section className={styles.hero} aria-labelledby="contact-heading">
      <div className={styles.details}>
        <div>
          <div className={styles.badge} data-open={office?.open}>{status}</div>
          <h1 id="contact-heading">We’re here<br />for <em><span>you</span></em>.</h1>
          <p>Tell us about your project, book an ERP demo or ask a question. Call our Lahore team or send us a message.</p>
          <a href="#contact-form" className="nx-btn nx-black">Send a message <ArrowUpRight size={16} /></a>
        </div>
        <dl>
          <div><dt>Office</dt><dd>Lahore, Pakistan</dd></div>
          <div><dt>Phone</dt><dd><a href={call}>{phone}</a></dd></div>
          <div><dt>Email</dt><dd><a href={'mailto:' + email}>{email}</a></dd></div>
        </dl>
      </div>
      <div data-nx-native="" className={`nx-panel ${styles.board}`} ref={board}>
        <div className={styles.glow} aria-hidden="true" />
        <div className={styles.cards}>
          <div className={styles.mail}>
            <p>( Write to us )</p>
            <div><span data-open={office?.open}>{status}</span> · Mon – Fri, 9am – 6pm PKT</div>
            <div><a href={'mailto:' + email}>{email}</a><CopyEmail /></div>
          </div>
          <div className={styles.address}>
            <div className={styles.stamp} aria-hidden="true">
              <Postmark />
              <div><span className="nx-symbol"><i /><i /><i /><i /></span></div>
            </div>
            <strong>Our Lahore office</strong>
            <p>Lahore, Pakistan</p>
            <p><a href={call}>{phone}</a></p>
            <p><a href={whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowUpRight size={14} /></a></p>
          </div>
        </div>
        <a className={styles.word} href={'mailto:' + email} aria-label={'Write to us at ' + email}>
          {['Write', 'to us.'].map(line => (
            <span key={line} aria-hidden="true">
              {Array.from(line).map((letter, index) => <span key={index} data-letter={letter}>{letter}</span>)}
            </span>
          ))}
        </a>
        <div aria-hidden="true" className={styles.crosshair}><span /></div>
      </div>
    </section>
  )
}
