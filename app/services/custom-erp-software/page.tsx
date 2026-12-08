import type { Metadata } from 'next'
import CustomERPSoftwareContent from './CustomERPSoftwareContent'
import JsonLd from '@/components/JsonLd'

const FAQS = [
  {
    question: 'Why choose custom ERP software over off-the-shelf software?',
    answer:
      'Off-the-shelf systems force your business into predetermined molds, leading to expensive workarounds and fragmented spreadsheets. Custom ERP software adapts directly to your proprietary competitive advantages and operational workflows.',
  },
  {
    question: 'Will customizations break when the underlying ERP updates?',
    answer:
      'No. We build custom applications using standard Frappe hooks and modular architecture. Your custom apps sit in separate repositories, allowing the core system to receive updates without overwriting custom features.',
  },
  {
    question: 'Can you integrate custom ERP software with local Pakistani couriers and payment gateways?',
    answer:
      'Yes! We frequently integrate with Trax, TCS, Leopards, Call Courier, JazzCash, Easypaisa, PayMob, and local banking APIs for instant reconciliation.',
  },
  {
    question: 'Who owns the source code of the custom software?',
    answer:
      'You do. All custom code, modules, doctypes, and configurations developed for your organization are your intellectual property with complete transparency.',
  },
]

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Custom ERP Software Development in Pakistan',
  provider: {
    '@type': 'Organization',
    name: 'NEXO 4 ERP',
  },
  areaServed: 'Pakistan',
  serviceType: 'Custom ERP development, Frappe framework, bespoke modules, and system integration',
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
      item: 'https://www.nexo4erp.com/services/custom-erp-software',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Custom ERP Software',
      item: 'https://www.nexo4erp.com/services/custom-erp-software',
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
  title: 'Custom ERP Software Development in Pakistan | NEXO 4 ERP',
  description:
    'Tailored custom ERP software engineered for Pakistani businesses. Custom Frappe doctypes, workflow automation, payment gateway & courier integrations with zero vendor lock-in.',
  alternates: {
    canonical: 'https://www.nexo4erp.com/services/custom-erp-software',
  },
  openGraph: {
    type: 'website',
    siteName: 'NEXO 4 ERP',
    images: [{ url: '/og-image.png' }],
    title: 'Custom ERP Software Development in Pakistan | NEXO 4 ERP',
    description:
      'Tailored custom ERP software engineered for Pakistani businesses. Custom Frappe doctypes, workflow automation, payment gateway & courier integrations with zero vendor lock-in.',
    url: 'https://www.nexo4erp.com/services/custom-erp-software',
  },
}

export default function CustomERPSoftwarePage() {
  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema, faqSchema]} />
      <CustomERPSoftwareContent />
    </>
  )
}
