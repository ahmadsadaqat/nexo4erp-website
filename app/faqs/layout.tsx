import type { Metadata } from 'next'
import type React from 'react'

export const metadata: Metadata = {
  title: 'ERPNext & Odoo FAQs | NEXO 4 ERP',
  description:
    'Answers to common questions about ERPNext implementation, Odoo implementation, pricing, migration, compliance, and support in Pakistan.',
  alternates: {
    canonical: 'https://www.nexo4erp.com/faqs',
  },
  openGraph: {
    type: 'website',
    siteName: 'NEXO 4 ERP',
    images: [{ url: '/og-image.png' }],
    title: 'ERPNext & Odoo FAQs | NEXO 4 ERP',
    description:
      'Answers to common questions about ERPNext implementation, Odoo implementation, pricing, migration, compliance, and support.',
    url: 'https://www.nexo4erp.com/faqs',
  },
}

export default function FaqsLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
