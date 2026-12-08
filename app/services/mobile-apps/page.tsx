import type { Metadata } from 'next'
import MobileAppsContent from './MobileAppsContent'
import JsonLd from '@/components/JsonLd'

const FAQS = [
  {
    question: 'Will the mobile app work if there is no internet connection in the field?',
    answer:
      'Yes. Our mobile apps are engineered with an offline-first SQLite database architecture. Sales reps and drivers can book orders and issue receipts offline; all transactions automatically sync when connected.',
  },
  {
    question: 'Can the app connect to thermal receipt printers via Bluetooth?',
    answer:
      'Yes. We support standard Bluetooth thermal printers (58mm and 80mm) for printing spot invoices, sales orders, delivery receipts, and payment acknowledgments on the spot.',
  },
  {
    question: 'Are the mobile apps available on both Android and iOS?',
    answer:
      'Yes, we deploy apps for both Google Play (Android) and Apple App Store (iOS), as well as direct private APK downloads for enterprise-managed corporate devices.',
  },
  {
    question: 'Can we customize the app interface with our company branding?',
    answer:
      'Absolutely. Every mobile application includes your corporate branding, logo, customized colors, and tailored form fields.',
  },
]

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Mobile ERP Apps & Field Applications in Pakistan',
  provider: {
    '@type': 'Organization',
    name: 'NEXO 4 ERP',
  },
  areaServed: 'Pakistan',
  serviceType: 'Mobile ERP app development, field sales automation, warehouse barcode scanning, and delivery apps',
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
      item: 'https://www.nexo4erp.com/services/mobile-apps',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Mobile Apps',
      item: 'https://www.nexo4erp.com/services/mobile-apps',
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
  title: 'Mobile ERP Apps & Field Applications in Pakistan | NEXO 4 ERP',
  description:
    'Dedicated iOS & Android mobile ERP apps for field sales, warehouse barcode scanning, van sales, and executive approvals. 100% offline-ready with instant ERP sync.',
  alternates: {
    canonical: 'https://www.nexo4erp.com/services/mobile-apps',
  },
  openGraph: {
    type: 'website',
    siteName: 'NEXO 4 ERP',
    images: [{ url: '/og-image.png' }],
    title: 'Mobile ERP Apps & Field Applications in Pakistan | NEXO 4 ERP',
    description:
      'Dedicated iOS & Android mobile ERP apps for field sales, warehouse barcode scanning, van sales, and executive approvals. 100% offline-ready with instant ERP sync.',
    url: 'https://www.nexo4erp.com/services/mobile-apps',
  },
}

export default function MobileAppsPage() {
  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema, faqSchema]} />
      <MobileAppsContent />
    </>
  )
}
