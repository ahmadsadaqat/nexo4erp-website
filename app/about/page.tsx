import type { Metadata } from 'next'
import AboutContent from './AboutContent'

export const metadata: Metadata = {
  title: 'About NEXO 4 ERP — ERPNext & Odoo Consultants in Lahore, Pakistan',
  description:
    'NEXO 4 ERP is a Lahore-based ERP implementation company with deep Frappe ERPNext & Odoo expertise, serving businesses across all sectors in Pakistan.',
  alternates: {
    canonical: 'https://www.nexo4erp.com/about',
  },
  openGraph: {
    type: 'website',
    siteName: 'NEXO 4 ERP',
    images: [{ url: '/og-image.png' }],
    title: 'About NEXO 4 ERP — ERPNext & Odoo Consultants in Lahore, Pakistan',
    description:
    'NEXO 4 ERP is a Lahore-based ERP implementation company with deep Frappe ERPNext & Odoo expertise, serving businesses across all sectors in Pakistan.',
    url: 'https://www.nexo4erp.com/about',
  },
}

export default function AboutPage() {
  return <AboutContent />
}
