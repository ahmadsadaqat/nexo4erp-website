import type { Metadata } from 'next'
import BusinessSolutionsContent from './BusinessSolutionsContent'
import JsonLd from '@/components/JsonLd'

const FAQS = [
  {
    question: 'What business solutions does NEXO 4 ERP provide?',
    answer:
      'We provide complete enterprise business software suites including cloud ERP, financial accounting, supply chain & multi-warehouse management, FBR digital invoicing integration, POS retail management, and HR/payroll tailored for businesses in Pakistan.',
  },
  {
    question: 'Can your business solutions integrate with our existing accounting or legacy systems?',
    answer:
      'Yes. Our platforms provide robust REST APIs and database connectors to integrate with existing legacy software, eCommerce stores, banking portals, and external applications.',
  },
  {
    question: 'How do you ensure user adoption across non-technical staff?',
    answer:
      'We deliver hands-on, role-specific training sessions in Urdu and English, complete with simplified user interfaces, quick-reference guides, and local on-site support during go-live.',
  },
  {
    question: 'What is the implementation timeline for an enterprise business solution?',
    answer:
      'Most standard deployments take between 3 to 8 weeks depending on business complexity, custom workflow requirements, and historical data migration volumes.',
  },
]

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Enterprise Business Solutions in Pakistan',
  provider: {
    '@type': 'Organization',
    name: 'NEXO 4 ERP',
  },
  areaServed: 'Pakistan',
  serviceType: 'Business software, ERP solutions, workflow automation, and financial systems',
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
      item: 'https://www.nexo4erp.com/services/business-solutions',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Business Solutions',
      item: 'https://www.nexo4erp.com/services/business-solutions',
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
  title: 'Enterprise Business Solutions in Pakistan | NEXO 4 ERP',
  description:
    'Modern business solutions for Pakistani enterprises. Automate workflows, unify finance, manage multi-warehouse inventory, and ensure FBR compliance with NEXO 4 ERP.',
  alternates: {
    canonical: 'https://www.nexo4erp.com/services/business-solutions',
  },
  openGraph: {
    type: 'website',
    siteName: 'NEXO 4 ERP',
    images: [{ url: '/og-image.png' }],
    title: 'Enterprise Business Solutions in Pakistan | NEXO 4 ERP',
    description:
      'Modern business solutions for Pakistani enterprises. Automate workflows, unify finance, manage multi-warehouse inventory, and ensure FBR compliance with NEXO 4 ERP.',
    url: 'https://www.nexo4erp.com/services/business-solutions',
  },
}

export default function BusinessSolutionsPage() {
  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema, faqSchema]} />
      <BusinessSolutionsContent />
    </>
  )
}
