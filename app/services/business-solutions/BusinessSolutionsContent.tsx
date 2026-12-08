'use client'

import Link from 'next/link'
import {
  ArrowLeft,
  Building2,
  TrendingUp,
  ShieldCheck,
  Cpu,
  Layers,
  BarChart3,
  CheckCircle2,
  Workflow,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Users2,
  FileCheck2,
} from 'lucide-react'
import OpenContactButton from '@/components/OpenContactButton'
import WhatsAppButton from '@/components/WhatsAppButton'

const SOLUTIONS = [
  {
    title: 'Enterprise Workflow Automation',
    description:
      'Eliminate repetitive manual entry, paper-based forms, and communication bottlenecks with end-to-end digital approval chains, automated purchase orders, and real-time alerts.',
    icon: Workflow,
    tag: 'Efficiency',
  },
  {
    title: 'Financial & Regulatory Compliance',
    description:
      'Comprehensive chart of accounts configured for Pakistani tax laws, automated withholding tax (WHT), sales tax ledgers, and seamless live integration with FBR PRAL digital invoicing.',
    icon: FileCheck2,
    tag: 'Compliance',
  },
  {
    title: 'Supply Chain & Multi-Warehouse Control',
    description:
      'Gain full traceability across central distribution hubs, retail branches, and transit shipments with automated reorder levels, lot/batch tracking, and barcode scanning.',
    icon: Layers,
    tag: 'Logistics',
  },
  {
    title: 'Omni-Channel Retail & Distribution',
    description:
      'Unify physical outlets, wholesale dealer networks, and e-commerce platforms with centralized inventory sync, POS terminals, and customer credit limit enforcement.',
    icon: Building2,
    tag: 'Commerce',
  },
  {
    title: 'Human Capital & Local Payroll',
    description:
      'Automated payroll calculations including local provident fund, EOBI, PESSI, income tax brackets, biometric attendance sync, and employee self-service portals.',
    icon: Users2,
    tag: 'HR & People',
  },
  {
    title: 'Executive Intelligence & BI Dashboards',
    description:
      'Make data-backed decisions with live drill-down dashboards tracking gross margins, cash flow, receivable aging, inventory velocity, and departmental productivity.',
    icon: BarChart3,
    tag: 'Analytics',
  },
]

const PILLARS = [
  {
    title: 'Tailored for Pakistan',
    desc: 'Pre-configured with Pakistani tax slabs, bilingual reporting capabilities, and deep local regulatory readiness.',
    icon: ShieldCheck,
  },
  {
    title: 'Scalable Architecture',
    desc: 'Start with core modules and scale to multi-company, multi-currency operations without changing software.',
    icon: Cpu,
  },
  {
    title: 'Proven ROI in 90 Days',
    desc: 'Structured implementation schedules focused on quick wins, clean data migration, and high user adoption.',
    icon: TrendingUp,
  },
]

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

export default function BusinessSolutionsContent() {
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
              <Sparkles className='w-3.5 h-3.5' /> Enterprise Digital Transformation
            </div>
            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-6'>
              Integrated Business Solutions for{' '}
              <span className='text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-teal-500 dark:from-primary-400 dark:to-teal-300'>
                Growing Pakistani Enterprises
              </span>
            </h1>
            <p className='text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mb-10'>
              Unify your core operations onto a single modern platform. NEXO 4 ERP designs, implements, and supports comprehensive business solutions that automate workflows, secure financial visibility, and drive sustainable growth across Pakistan.
            </p>

            <div className='flex flex-wrap items-center gap-4'>
              <OpenContactButton label='Schedule Solution Discovery' className='px-8 py-4 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-500 transition-all duration-300 shadow-xl shadow-primary-600/20 inline-flex items-center gap-2 text-sm sm:text-base' />
              <Link
                href='/pricing'
                className='px-8 py-4 bg-gray-100 dark:bg-zinc-800 text-gray-900 dark:text-white font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-zinc-700 transition-all text-sm sm:text-base inline-flex items-center gap-2'
              >
                View Packages <ArrowRight className='w-4 h-4' />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className='py-16 bg-white dark:bg-zinc-950 border-y border-gray-100 dark:border-zinc-900'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {PILLARS.map((pillar, idx) => (
              <div
                key={idx}
                className='p-6 rounded-2xl bg-gray-50 dark:bg-zinc-900/60 border border-gray-100 dark:border-zinc-800'
              >
                <div className='w-12 h-12 rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-4'>
                  <pillar.icon className='w-6 h-6' />
                </div>
                <h3 className='text-xl font-bold text-gray-900 dark:text-white mb-2'>
                  {pillar.title}
                </h3>
                <p className='text-sm text-gray-600 dark:text-gray-400 leading-relaxed'>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Solutions Grid */}
      <section className='py-24 bg-gray-50 dark:bg-black relative'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center max-w-3xl mx-auto mb-16'>
            <h2 className='text-xs sm:text-sm font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400 mb-3'>
              Complete Capabilities
            </h2>
            <h3 className='text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-4'>
              Modular Solutions Built to Solve Complex Challenges
            </h3>
            <p className='text-gray-600 dark:text-gray-400 text-base sm:text-lg'>
              Select the capabilities your business needs today, and scale seamlessly as your operational demands expand.
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {SOLUTIONS.map((item, idx) => (
              <div
                key={idx}
                className='group bg-white dark:bg-zinc-900/90 rounded-2xl p-8 border border-gray-200/80 dark:border-zinc-800 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between'
              >
                <div>
                  <div className='flex items-center justify-between mb-6'>
                    <div className='w-14 h-14 rounded-2xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center group-hover:scale-110 transition-transform'>
                      <item.icon className='w-7 h-7' />
                    </div>
                    <span className='px-3 py-1 rounded-full text-xs font-bold bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-300'>
                      {item.tag}
                    </span>
                  </div>
                  <h4 className='text-xl font-bold text-gray-900 dark:text-white mb-3'>
                    {item.title}
                  </h4>
                  <p className='text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6'>
                    {item.description}
                  </p>
                </div>

                <div className='pt-4 border-t border-gray-100 dark:border-zinc-800 flex items-center text-primary-600 dark:text-primary-400 text-xs font-bold group-hover:translate-x-1 transition-transform'>
                  Learn workflow details <ChevronRight className='w-3.5 h-3.5 ml-1' />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose NEXO 4 ERP */}
      <section className='py-20 bg-white dark:bg-zinc-950 border-t border-gray-100 dark:border-zinc-900'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
            <div>
              <h2 className='text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-6'>
                Why Pakistani Organizations Rely on NEXO 4 ERP
              </h2>
              <p className='text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6'>
                Generic ERP implementations often fail because they treat Pakistan like Western markets. We understand the ground realities: fluctuating withholding taxes, cash-on-delivery tracking, local courier APIs, offline-first factory realities, and multi-tier distributor credit rules.
              </p>
              <div className='space-y-4'>
                {[
                  '100% compliant with FBR PRAL e-invoicing standards',
                  'Local Lahore-based implementation engineers and Frappe certified specialists',
                  'Bilingual Urdu/English interface options for factory workers & drivers',
                  'Predictable, transparent implementation milestones with zero hidden lock-ins',
                ].map((text, i) => (
                  <div key={i} className='flex items-start gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5' />
                    <span className='text-sm sm:text-base font-medium text-gray-700 dark:text-gray-300'>
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className='p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-gray-900 to-zinc-900 text-white border border-zinc-800 shadow-2xl relative overflow-hidden'>
              <div className='absolute -right-10 -bottom-10 w-64 h-64 bg-primary-600/20 rounded-full blur-3xl pointer-events-none' />
              <h3 className='text-2xl sm:text-3xl font-bold mb-4'>
                Need an Audit of Your Current Business Processes?
              </h3>
              <p className='text-gray-300 text-sm sm:text-base mb-8 leading-relaxed'>
                Our enterprise solution architects evaluate your existing spreadsheets, inventory bottlenecks, and accounting software to provide an honest, actionable modernization roadmap.
              </p>
              <OpenContactButton label='Request Free Process Audit' className='w-full sm:w-auto px-8 py-4 bg-primary-500 text-white font-bold rounded-xl hover:bg-primary-400 transition-all shadow-lg inline-flex items-center justify-center gap-2 text-sm sm:text-base' />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className='py-20 bg-gray-50 dark:bg-black'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-3xl font-black text-gray-900 dark:text-white text-center mb-12'>
            Frequently Asked Questions
          </h2>
          <div className='space-y-6'>
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className='bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-gray-200/80 dark:border-zinc-800'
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
            Ready to Streamline Your Business Operations?
          </h2>
          <p className='text-lg sm:text-xl text-primary-100 max-w-2xl mx-auto mb-10'>
            Connect with our solution consultants in Lahore today for a customized demonstration and live system scoping.
          </p>
          <div className='flex flex-wrap items-center justify-center gap-4'>
            <OpenContactButton label='Talk to a Specialist' className='px-8 py-4 bg-white text-primary-700 font-bold rounded-xl hover:bg-gray-50 transition-all duration-300 shadow-xl inline-flex items-center gap-2' />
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
