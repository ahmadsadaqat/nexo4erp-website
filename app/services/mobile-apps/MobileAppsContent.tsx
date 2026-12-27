import ServiceDetail, { DetailList, DetailRow } from '@/components/showcase/ServiceDetail'

const MOBILE_USE_CASES = [
  {
    title: 'Field Sales & Order Booking',
    description:
      'Empower mobile sales reps to take orders on the road, check live customer credit limits, view remaining inventory, apply promotional discounts, and sync back instantly.',
    tag: 'Sales & Van Operations',
  },
  {
    title: 'Offline-First Operation',
    description:
      'Pakistan’s mobile data signals drop in basements, industrial estates, and remote markets. Our apps work 100% offline and automatically sync once network connection restores.',
    tag: 'Reliability',
  },
  {
    title: 'Warehouse & QR / Barcode Scanner',
    description:
      'Turn standard smartphone cameras or rugged Android terminals into high-speed scanners for goods receiving, warehouse bin transfers, batch picks, and stock audits.',
    tag: 'Warehousing',
  },
  {
    title: 'Logistics, Fleet & COD Dispatch',
    description:
      'Track delivery vans, capture recipient electronic signatures, log cash-on-delivery collections, and record delivery timestamps with GPS validation.',
    tag: 'Distribution',
  },
  {
    title: 'Executive Approvals on the Go',
    description:
      'Never hold up procurement or payroll. Executives can approve purchase orders, payment requests, expense claims, and discount overrides with one tap on iOS and Android.',
    tag: 'Leadership',
  },
  {
    title: 'Field Service & Technician Dispatch',
    description:
      'Equip maintenance engineers and installation crews with assigned ticket details, customer addresses, spare parts requisition, and digital customer sign-off.',
    tag: 'Field Operations',
  },
]

const APP_FEATURES = [
  {
    title: 'Cross-Platform Native Experience',
    description: 'Smooth, responsive native iOS and Android apps built with modern Flutter and React Native technology.',
  },
  {
    title: 'Real-Time ERP Two-Way Sync',
    description: 'Instant data synchronization with your core ERP database with automated conflict resolution.',
  },
  {
    title: 'Hardware Peripheral Compatibility',
    description: 'Direct Bluetooth connectivity with portable thermal receipt printers, handheld POS scanners, and payment devices.',
  },
  {
    title: 'Biometric Security & Role Permissions',
    description: 'Fingerprint and FaceID login with strict user permissions so field agents only see their designated clients.',
  },
]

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

export default function MobileAppsContent() {
  return (
    <ServiceDetail
      art={2}
      title="Mobile apps"
      statement="A sales rep can take an order at a customer’s door, even without a signal. When the phone reconnects, the warehouse can see what to pack."
      intro="We build iOS and Android apps for field sales, warehouse and delivery teams. The apps connect to ERPNext so staff can check stock, book orders and confirm deliveries from their phones."
      groups={[{ label: 'Where our apps help', tags: MOBILE_USE_CASES.map(item => item.tag) }]}
      topics={MOBILE_USE_CASES}
      faqs={FAQS}
      invitation="What does your team need to do away from a desk? Let’s walk through a mobile demo."
    >
      <DetailRow heading="How the apps work">
        <DetailList items={APP_FEATURES} />
      </DetailRow>
    </ServiceDetail>
  )
}
