'use client'

import { trackConversion } from '@/lib/conversions'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { ArrowRight, LockKeyhole } from 'lucide-react'
import { services } from '@/lib/services'
import { sendContactEmail } from '@/lib/email'
import styles from './contact.module.css'

export default function InquiryForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const values = new FormData(form)
    const field = (name: string) => String(values.get(name) ?? '').trim()
    const company = field('company')
    const service = field('service')
    setStatus('sending')

    const result = await sendContactEmail({
      name: field('name'),
      email: field('email'),
      phone: field('whatsapp'),
      subject: `${service} inquiry${company ? ' from ' + company : ''}`,
      // The inbox template displays the message but omits the subject.
      message: [
        `Service: ${service}`,
        ...(company ? [`Company: ${company}`] : []),
        '',
        field('message'),
      ].join('\n'),
    })

    if (!result.success) {
      setStatus('error')
      return
    }
    trackConversion('generate_lead', { lead_type: 'contact_form' })
    form.reset()
    setStatus('sent')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}
      onChange={() => { if (status === 'sent' || status === 'error') setStatus('idle') }}>
      <label htmlFor="contact-name">
        <span>Full name <b>*</b></span>
        <input type="text" id="contact-name" name="name" autoComplete="name" required pattern=".*\S.*" />
      </label>
      <label htmlFor="contact-whatsapp">
        <span>WhatsApp number (optional)</span>
        <input type="tel" id="contact-whatsapp" name="whatsapp" autoComplete="tel" />
      </label>
      <label htmlFor="contact-email">
        <span>Business email <b>*</b></span>
        <input type="email" id="contact-email" name="email" autoComplete="email" required />
      </label>
      <label htmlFor="contact-company">
        <span>Company name (optional)</span>
        <input type="text" id="contact-company" name="company" autoComplete="organization" />
      </label>
      <label className={styles.wide} htmlFor="contact-service">
        <span>Service</span>
        <select id="contact-service" name="service" defaultValue="ERPNext">
          {services.map(service => <option key={service.href}>{service.name}</option>)}
          <option>Not Sure</option>
        </select>
      </label>
      <label className={styles.wide} htmlFor="contact-message">
        <span>Message <b>*</b></span>
        <textarea id="contact-message" name="message" required rows={5}
          onChange={event => event.target.setCustomValidity(event.target.value && !event.target.value.trim() ? 'Please enter your message.' : '')} />
      </label>
      <div className={styles.send}>
        <p><LockKeyhole size={16} aria-hidden="true" /> <span>See how we use your details in our <Link href="/privacy">privacy policy</Link>.</span></p>
        <button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'} <ArrowRight size={18} />
        </button>
      </div>
      {status === 'sent' && <p role="status" className={styles.wide}>Thank you. Your message has been sent.</p>}
      {status === 'error' && <p role="alert" className={styles.wide}>We couldn’t send your message. Please try again or <a href="https://wa.me/923329400079">contact us on WhatsApp</a>.</p>}
    </form>
  )
}
