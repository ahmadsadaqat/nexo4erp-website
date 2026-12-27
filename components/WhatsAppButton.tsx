'use client'

import { trackConversion } from '@/lib/conversions'

import { MessageCircle } from 'lucide-react'
import { TRANSLATIONS } from '@/lib/constants'
import styles from './WhatsAppButton.module.css'

const WHATSAPP_NUMBER = '923329400079'

export default function WhatsAppButton({ floating = false }: { floating?: boolean }) {
  const t = TRANSLATIONS.en

  const message =
    'Hello, I would like to chat on WhatsApp about NEXO 4 ERP services.'

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={whatsappLink}
      target='_blank'
      rel='noopener noreferrer nofollow'
      aria-label={t.whatsappChat}
      onClick={() => {
        trackConversion('whatsapp_click', {
          contact_method: 'whatsapp',
          button_location: floating ? 'floating_button' : 'footer',
        })
      }}
      className={floating ? styles.floating : 'inline-flex items-center gap-2'}
    >
      {floating ? (
        <svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32">
          <path
            d="M5.1 22.2A12.5 12.5 0 1 1 10 27L3.5 28.6Z"
            fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round"
          />
          <path
            d="M11.4 9.1c.6 0 .9.2 1.1.8l1.4 3.2c.2.5.1.8-.2 1.2l-1 1.2c-.2.3-.2.5 0 .8a11 11 0 0 0 4.8 4.1c.4.2.7.1.9-.2l1.5-1.8c.3-.4.6-.4 1.1-.2l3 1.4c.4.2.6.4.5 1-.1 2.3-1.9 3.6-4.2 3.6-3.3 0-7.3-2.8-9.5-5.5-1.6-2-2.8-4-2.6-6 .1-1.3.8-2.6 1.8-3.3.4-.3.9-.3 1.4-.3Z"
            fill="currentColor"
          />
        </svg>
      ) : <MessageCircle size={17} aria-hidden />}
      <span>{t.whatsappChat}</span>
    </a>
  )
}
