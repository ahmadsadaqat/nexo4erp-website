'use client'

import Link from 'next/link'
import {
  ArrowLeft,
  Smartphone,
  WifiOff,
  QrCode,
  Truck,
  CheckCircle2,
  BellRing,
  ShieldCheck,
  Zap,
  ArrowRight,
  Sparkles,
  ChevronRight,
  FileCheck2,
  Users2,
} from 'lucide-react'
import OpenContactButton from '@/components/OpenContactButton'

const MOBILE_USE_CASES = [
  {
    title: 'Field Sales & Order Booking',
    description:
      'Empower mobile sales reps to take orders on the road, check live customer credit limits, view remaining inventory, apply promotional discounts, and sync back instantly.',
    icon: Smartphone,
    tag: 'Sales & Van Operations',
  },
  {
    title: 'Offline-First Operation',
    description:
      'Pakistan’s mobile data signals drop in basements, industrial estates, and remote markets. Our apps work 100% offline and automatically sync once network connection restores.',
    icon: WifiOff,
    tag: 'Reliability',
  },
  {
    title: 'Warehouse & QR / Barcode Scanner',
    description:
      'Turn standard smartphone cameras or rugged Android terminals into high-speed scanners for goods receiving, warehouse bin transfers, batch picks, and stock audits.',
    icon: QrCode,
    tag: 'Warehousing',
  },
  {
    title: 'Logistics, Fleet & COD Dispatch',
    description:
      'Track delivery vans, capture recipient electronic signatures, log cash-on-delivery collections, and record delivery timestamps with GPS validation.',
    icon: Truck,
    tag: 'Distribution',
  },
  {
    title: 'Executive Approvals on the Go',
    description:
      'Never hold up procurement or payroll. Executives can approve purchase orders, payment requests, expense claims, and discount overrides with one tap on iOS and Android.',
    icon: BellRing,
    tag: 'Leadership',
  },
  {
    title: 'Field Service & Technician Dispatch',
    description:
      'Equip maintenance engineers and installation crews with assigned ticket details, customer addresses, spare parts requisition, and digital customer sign-off.',
    icon: FileCheck2,
    tag: 'Field Operations',
  },
]

const APP_FEATURES = [
  {
    title: 'Cross-Platform Native Experience',
    desc: 'Smooth, responsive native iOS and Android apps built with modern Flutter and React Native technology.',
  },
  {
    title: 'Real-Time ERP Two-Way Sync',
    desc: 'Instant data synchronization with your core ERP database with automated conflict resolution.',
  },
  {
    title: 'Hardware Peripheral Compatibility',
    desc: 'Direct Bluetooth connectivity with portable thermal receipt printers, handheld POS scanners, and payment devices.',
  },
  {
    title: 'Biometric Security & Role Permissions',
    desc: 'Fingerprint and FaceID login with strict user permissions so field agents only see their designated clients.',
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
    <main className='relative z-10'>
      {/* Hero */}
      <section className='pt-32 pb-16 lg:pt-40 lg:pb-24 relative overflow-hidden'>
        <div className='absolute inset-0 pointer-events-none'>
          <div className='absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-500/20 via-primary-500/5 to-transparent' />
        </div>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
          <Link
            href='/'
            className='inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-500 mb-8 text-sm font-semibold group'
          >
            <ArrowLeft className='w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1' /> Back to Home
          </Link>

          <div className='max-w-4xl'>
            <div className='inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-100/70 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-bold uppercase tracking-wider mb-6'>
              <Smartphone className='w-3.5 h-3.5' /> Enterprise Mobility
            </div>
            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-6'>
              Mobile ERP Apps for{' '}
              <span className='text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-teal-500 dark:from-primary-400 dark:to-teal-300'>
                Field Teams & Logistics
              </span>
            </h1>
            <p className='text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mb-10'>
              Bring your ERP to the frontlines. NEXO 4 ERP develops dedicated mobile applications for field sales reps, warehouse pickers, delivery drivers, and executives — built with offline-first sync and barcode scanning.
            </p>

            <div className='flex flex-wrap items-center gap-4'>
              <OpenContactButton label='Request Mobile App Demo' className='px-8 py-4 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-500 transition-all duration-300 shadow-xl shadow-primary-600/20 inline-flex items-center gap-2 text-sm sm:text-base' />
              <Link
                href='/contact'
                className='px-8 py-4 bg-gray-100 dark:bg-zinc-800 text-gray-900 dark:text-white font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-zinc-700 transition-all text-sm sm:text-base inline-flex items-center gap-2'
              >
                Discuss Use Cases <ArrowRight className='w-4 h-4' />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Grid */}
      <section className='py-20 bg-white dark:bg-zinc-950 border-t border-gray-100 dark:border-zinc-900'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center max-w-3xl mx-auto mb-16'>
            <h2 className='text-xs sm:text-sm font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400 mb-3'>
              Field & On-The-Go Solutions
            </h2>
            <h3 className='text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-4'>
              Mobile Apps Built for Every Department
            </h3>
            <p className='text-gray-600 dark:text-gray-400 text-base sm:text-lg'>
              Give each team member a specialized interface designed for quick touch interactions in high-pressure environments.
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {MOBILE_USE_CASES.map((app, idx) => (
              <div
                key={idx}
                className='p-8 rounded-2xl bg-gray-50 dark:bg-zinc-900/70 border border-gray-200/80 dark:border-zinc-800 hover:border-primary-500/50 transition-all group flex flex-col justify-between'
              >
                <div>
                  <div className='flex items-center justify-between mb-6'>
                    <div className='w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center group-hover:scale-110 transition-transform'>
                      <app.icon className='w-6 h-6' />
                    </div>
                    <span className='px-3 py-1 rounded-full text-xs font-bold bg-white dark:bg-zinc-800 text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-zinc-700'>
                      {app.tag}
                    </span>
                  </div>
                  <h4 className='text-xl font-bold text-gray-900 dark:text-white mb-3'>
                    {app.title}
                  </h4>
                  <p className='text-sm text-gray-600 dark:text-gray-400 leading-relaxed'>
                    {app.description}
                  </p>
                </div>

                <div className='pt-6 border-t border-gray-100 dark:border-zinc-800 mt-6 flex items-center text-primary-600 dark:text-primary-400 text-xs font-bold'>
                  Explore mobile module <ChevronRight className='w-3.5 h-3.5 ml-1' />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Specs */}
      <section className='py-24 bg-gray-50 dark:bg-black'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
            <div>
              <h2 className='text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-6'>
                Engineered for Real-World Field Conditions
              </h2>
              <p className='text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8'>
                Unlike consumer apps, enterprise mobile apps must withstand intermittent network outages, low-cost Android hardware, battery life constraints, and heavy barcode scanning cycles without freezing.
              </p>

              <div className='space-y-6'>
                {APP_FEATURES.map((item, idx) => (
                  <div key={idx} className='flex items-start gap-4'>
                    <div className='w-6 h-6 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 flex items-center justify-center flex-shrink-0 mt-1'>
                      <CheckCircle2 className='w-4 h-4' />
                    </div>
                    <div>
                      <h4 className='text-base font-bold text-gray-900 dark:text-white mb-1'>
                        {item.title}
                      </h4>
                      <p className='text-sm text-gray-600 dark:text-gray-400 leading-relaxed'>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className='p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-zinc-900 via-gray-900 to-black text-white border border-zinc-800 shadow-2xl relative'>
              <div className='w-14 h-14 rounded-2xl bg-primary-600/20 text-primary-400 flex items-center justify-center mb-6'>
                <Zap className='w-7 h-7' />
              </div>
              <h3 className='text-2xl sm:text-3xl font-bold mb-4'>
                See a Live Demonstration on Your Smartphone
              </h3>
              <p className='text-gray-300 text-sm sm:text-base mb-8 leading-relaxed'>
                We will send you a demo install link so you and your operations managers can test the order booking, barcode scanning, and approval workflows in real time.
              </p>
              <OpenContactButton label='Get Mobile Test Access' className='w-full sm:w-auto px-8 py-4 bg-primary-500 text-white font-bold rounded-xl hover:bg-primary-400 transition-all shadow-lg inline-flex items-center justify-center gap-2 text-sm sm:text-base' />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className='py-20 bg-white dark:bg-zinc-950 border-t border-gray-100 dark:border-zinc-900'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-3xl font-black text-gray-900 dark:text-white text-center mb-12'>
            Frequently Asked Questions
          </h2>
          <div className='space-y-6'>
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className='bg-gray-50 dark:bg-zinc-900 p-6 rounded-2xl border border-gray-200/80 dark:border-zinc-800'
              >
                <h3 className='text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-2'>
                  {faq.question}
                </h3>
                <p className='text-sm text-gray-600 dark:text-gray-400 leading-relaxed'>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className='py-20 bg-primary-600 text-white relative overflow-hidden'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center'>
          <h2 className='text-3xl sm:text-5xl font-black tracking-tight mb-6'>
            Mobilize Your Enterprise Workforce Today
          </h2>
          <p className='text-lg sm:text-xl text-primary-100 max-w-2xl mx-auto mb-10'>
            Connect your sales reps, van delivery drivers, and warehouse staff with intuitive mobile apps built for speed and precision.
          </p>
          <div className='flex flex-wrap items-center justify-center gap-4'>
            <OpenContactButton label='Schedule Mobile Consultation' className='px-8 py-4 bg-white text-primary-700 font-bold rounded-xl hover:bg-gray-50 transition-all duration-300 shadow-xl inline-flex items-center gap-2' />
            <Link
              href='/contact'
              className='px-8 py-4 bg-primary-700/80 hover:bg-primary-700 text-white font-bold rounded-xl transition-all border border-primary-400/30 inline-flex items-center gap-2'
            >
              Contact Us <ArrowRight className='w-4 h-4' />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
