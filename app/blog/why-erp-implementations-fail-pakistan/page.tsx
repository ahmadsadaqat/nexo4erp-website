import type { Metadata } from 'next'
import WhyERPImplementationsFailContent from './WhyERPImplementationsFailContent'

export const metadata: Metadata = {
  title: 'Why Most ERP Implementations in Pakistan Fail | NEXO ERP',
  description:
    'Discover why 70%+ of ERP rollouts fail in Pakistan. Learn the 6 key pitfalls to avoid and get our buyer checklist for seamless ERPNext adoption.',
  alternates: {
    canonical:
      'https://www.nexo4erp.com/blog/why-erp-implementations-fail-pakistan',
  },
  openGraph: {
    siteName: 'NEXO ERP',
    title: 'Why Most ERP Implementations in Pakistan Fail | NEXO ERP',
    description:
      'Discover why 70%+ of ERP rollouts fail in Pakistan. Learn the 6 key pitfalls to avoid and get our buyer checklist for seamless ERPNext adoption.',
    url: 'https://www.nexo4erp.com/blog/why-erp-implementations-fail-pakistan',
    type: 'article',
    images: [
      {
        url: '/the-most-common-failure-points.jpg',
        width: 1200,
        height: 675,
        alt: 'The Risks of Generic ERP Rollout vs The NEXO ERP Difference',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Why Most ERP Implementations in Pakistan Fail | NEXO ERP',
    description:
      'Discover why 70%+ of ERP rollouts fail in Pakistan. Learn the 6 key pitfalls to avoid and get our buyer checklist for seamless ERPNext adoption.',
    images: ['/the-most-common-failure-points.jpg'],
  },
}

export default function WhyERPImplementationsFailPage() {
  return <WhyERPImplementationsFailContent />
}
