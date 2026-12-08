import type { Metadata } from 'next'
import type React from 'react'

export const metadata: Metadata = {
  title: 'ERPNext & Odoo Client Testimonials | NEXO 4 ERP',
  description:
    'Read client testimonials and success stories from businesses that implemented ERPNext and Odoo with NEXO 4 ERP.',
  alternates: {
    canonical: 'https://www.nexo4erp.com/testimonials',
  },
  openGraph: {
    type: 'website',
    siteName: 'NEXO 4 ERP',
    images: [{ url: '/og-image.png' }],
    title: 'ERPNext & Odoo Client Testimonials | NEXO 4 ERP',
    description:
      'Read client testimonials and success stories from businesses that implemented ERPNext and Odoo with NEXO 4 ERP.',
    url: 'https://www.nexo4erp.com/testimonials',
  },
}

export default function TestimonialsLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
