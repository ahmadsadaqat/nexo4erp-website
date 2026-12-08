import type { Metadata } from 'next'
import ERPConsultingContent from './ERPConsultingContent'
import JsonLd from '@/components/JsonLd'

const FAQS = [
  {
    question: 'Why do we need an ERP consultant before buying software?',
    answer:
      'Over 60% of ERP implementations in Pakistan experience severe delays or failure due to inadequate scoping, poor data hygiene, and organizational resistance. An experienced consultant ensures you select the right solution, define precise workflows, and protect your investment.',
  },
  {
    question: 'Do you consult for businesses that already have a failed ERP rollout?',
    answer:
      'Yes. A significant portion of our advisory practice involves "ERP Rescue Projects" — stepping into stalled or misconfigured implementations, performing a gap analysis, and re-aligning the system for successful adoption.',
  },
  {
    question: 'Can you assist with local Pakistani tax compliance and FBR audit readiness?',
    answer:
      'Yes. Our senior advisors have deep expertise in Pakistani tax laws, withholding tax mechanisms, e-invoicing compliance with PRAL, and standard chart of accounts architecture.',
  },
  {
    question: 'Where is your consulting team based?',
    answer:
      'Our primary consulting team is based in Lahore, Pakistan, with consultants actively serving enterprises in Karachi, Islamabad, Faisalabad, Sialkot, and across the country.',
  },
]

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'ERP Consulting & Implementation Advisory in Pakistan',
  provider: {
    '@type': 'Organization',
    name: 'NEXO 4 ERP',
  },
  areaServed: 'Pakistan',
  serviceType: 'ERP consulting, business process re-engineering, digital transformation, and legacy data migration advisory',
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.nexo4erp.com',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Services',
      item: 'https://www.nexo4erp.com/services/erp-consulting',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'ERP Consulting',
      item: 'https://www.nexo4erp.com/services/erp-consulting',
    },
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export const metadata: Metadata = {
  title: 'ERP Consulting & Implementation Advisory in Pakistan | NEXO 4 ERP',
  description:
    'Independent ERP consulting in Pakistan. Business process re-engineering, vendor selection, data cleansing, ERP rescue audits, and team change management.',
  alternates: {
    canonical: 'https://www.nexo4erp.com/services/erp-consulting',
  },
  openGraph: {
    type: 'website',
    siteName: 'NEXO 4 ERP',
    images: [{ url: '/og-image.png' }],
    title: 'ERP Consulting & Implementation Advisory in Pakistan | NEXO 4 ERP',
    description:
      'Independent ERP consulting in Pakistan. Business process re-engineering, vendor selection, data cleansing, ERP rescue audits, and team change management.',
    url: 'https://www.nexo4erp.com/services/erp-consulting',
  },
}

export default function ERPConsultingPage() {
  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema, faqSchema]} />
      <ERPConsultingContent />
    </>
  )
}
