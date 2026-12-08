'use client'

import Link from 'next/link'
import {
  ArrowLeft,
  Compass,
  FileSpreadsheet,
  CheckCircle2,
  Users,
  Target,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Briefcase,
  SearchCheck,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react'
import OpenContactButton from '@/components/OpenContactButton'

const CONSULTING_SERVICES = [
  {
    title: 'ERP Readiness & Feasibility Audit',
    description:
      'We evaluate your current operational maturity, existing software landscape, departmental bottlenecks, and team capabilities to determine whether your business is genuinely ready for ERP implementation.',
    icon: SearchCheck,
    tag: 'Pre-Implementation',
  },
  {
    title: 'Business Process Re-Engineering (BPR)',
    description:
      'Automating a broken process just makes mistakes faster. Our consultants re-engineer procurement, production cycles, credit approval workflows, and inventory tracking to eliminate waste before coding begins.',
    icon: Compass,
    tag: 'Process Optimization',
  },
  {
    title: 'Platform Architecture & Selection',
    description:
      'Unbiased technical guidance on choosing the right framework (ERPNext, custom open-source stacks, or tailored hybrid models) based on your transaction volumes, internal IT skillset, and budget.',
    icon: Target,
    tag: 'Strategic Advisory',
  },
  {
    title: 'Legacy Data Migration Strategy',
    description:
      'Prevent "garbage in, garbage out". We oversee the extraction, deduplication, cleansing, chart of accounts mapping, and trial balance reconciliation from legacy software or Excel sheets.',
    icon: FileSpreadsheet,
    tag: 'Data Integrity',
  },
  {
    title: 'Change Management & Team Adoption',
    description:
      'The #1 cause of ERP failure is human resistance. We run tailored change management workshops, role-specific SOP documentation, and hands-on training sessions in Urdu and English.',
    icon: GraduationCap,
    tag: 'People & Culture',
  },
  {
    title: 'Post Go-Live Governance & Audits',
    description:
      'Independent health checks after deployment to verify that transaction postings are accurate, inventory variances are reconciled, and senior management is getting reliable real-time reporting.',
    icon: ShieldCheck,
    tag: 'Assurance',
  },
]

const COMPARISON_POINTS = [
  {
    wrong: 'Buying software without scoping operational workflows first',
    right: 'Mapping detailed standard operating procedures before system setup',
  },
  {
    wrong: 'Importing dirty, un-reconciled spreadsheets with duplicate items',
    right: 'Comprehensive data cleansing, item grouping, and historical validation',
  },
  {
    wrong: 'Generic training videos that staff never watch or understand',
    right: 'Role-based, in-person training in Urdu with real day-to-day transactions',
  },
  {
    wrong: 'Abandoning the client immediately after launching the database',
    right: 'Dedicated on-site go-live hypercare and monthly advisory reviews',
  },
]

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

export default function ERPConsultingContent() {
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
              <Compass className='w-3.5 h-3.5' /> Strategic Advisory
            </div>
            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-6'>
              ERP Consulting & Implementation{' '}
              <span className='text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-teal-500 dark:from-primary-400 dark:to-teal-300'>
                Advisory in Pakistan
              </span>
            </h1>
            <p className='text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mb-10'>
              De-risk your digital transformation. NEXO 4 ERP provides independent consulting, business process re-engineering, data governance, and change management to ensure your ERP deployment succeeds on time and on budget.
            </p>

            <div className='flex flex-wrap items-center gap-4'>
              <OpenContactButton label='Book an Advisory Consultation' className='px-8 py-4 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-500 transition-all duration-300 shadow-xl shadow-primary-600/20 inline-flex items-center gap-2 text-sm sm:text-base' />
              <Link
                href='/contact'
                className='px-8 py-4 bg-gray-100 dark:bg-zinc-800 text-gray-900 dark:text-white font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-zinc-700 transition-all text-sm sm:text-base inline-flex items-center gap-2'
              >
                Schedule Strategic Call <ArrowRight className='w-4 h-4' />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className='py-20 bg-white dark:bg-zinc-950 border-t border-gray-100 dark:border-zinc-900'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center max-w-3xl mx-auto mb-16'>
            <h2 className='text-xs sm:text-sm font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400 mb-3'>
              Advisory Practice
            </h2>
            <h3 className='text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-4'>
              Our Consulting Capabilities
            </h3>
            <p className='text-gray-600 dark:text-gray-400 text-base sm:text-lg'>
              Hands-on guidance at every phase of your ERP journey, from initial concept to ongoing system governance.
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {CONSULTING_SERVICES.map((service, idx) => (
              <div
                key={idx}
                className='p-8 rounded-2xl bg-gray-50 dark:bg-zinc-900/70 border border-gray-200/80 dark:border-zinc-800 hover:border-primary-500/50 transition-all group flex flex-col justify-between'
              >
                <div>
                  <div className='flex items-center justify-between mb-6'>
                    <div className='w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center group-hover:scale-110 transition-transform'>
                      <service.icon className='w-6 h-6' />
                    </div>
                    <span className='px-3 py-1 rounded-full text-xs font-bold bg-white dark:bg-zinc-800 text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-zinc-700'>
                      {service.tag}
                    </span>
                  </div>
                  <h4 className='text-xl font-bold text-gray-900 dark:text-white mb-3'>
                    {service.title}
                  </h4>
                  <p className='text-sm text-gray-600 dark:text-gray-400 leading-relaxed'>
                    {service.description}
                  </p>
                </div>

                <div className='pt-6 border-t border-gray-100 dark:border-zinc-800 mt-6 flex items-center text-primary-600 dark:text-primary-400 text-xs font-bold'>
                  Review advisory scope <ChevronRight className='w-3.5 h-3.5 ml-1' />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Projects Fail vs How We Fix It */}
      <section className='py-24 bg-gray-50 dark:bg-black'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center max-w-3xl mx-auto mb-16'>
            <h2 className='text-xs sm:text-sm font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400 mb-3'>
              The Consulting Advantage
            </h2>
            <h3 className='text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-4'>
              Why ERP Projects Fail in Pakistan & How We Prevent It
            </h3>
            <p className='text-gray-600 dark:text-gray-400 text-base sm:text-lg'>
              Software is only 20% of the equation. The other 80% is process alignment, clean historical data, and staff willingness to change.
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto'>
            {COMPARISON_POINTS.map((item, idx) => (
              <div
                key={idx}
                className='p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-200/80 dark:border-zinc-800 shadow-sm flex flex-col justify-between'
              >
                <div className='mb-4'>
                  <span className='inline-block px-2.5 py-1 rounded bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-xs font-bold uppercase tracking-wider mb-2'>
                    Typical Pitfall
                  </span>
                  <p className='text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium'>
                    {item.wrong}
                  </p>
                </div>
                <div className='pt-4 border-t border-gray-100 dark:border-zinc-800'>
                  <span className='inline-block px-2.5 py-1 rounded bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2'>
                    NEXO 4 ERP Approach
                  </span>
                  <p className='text-sm sm:text-base text-gray-900 dark:text-white font-bold'>
                    {item.right}
                  </p>
                </div>
              </div>
            ))}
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
      <section className='py-20 bg-gradient-to-br from-gray-900 via-zinc-900 to-black text-white relative overflow-hidden'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center'>
          <h2 className='text-3xl sm:text-5xl font-black tracking-tight mb-6'>
            Ensure Your Next ERP Project is a Resounding Success
          </h2>
          <p className='text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10'>
            Speak with an experienced enterprise ERP consultant in Pakistan before committing to licensing, servers, or implementation contracts.
          </p>
          <div className='flex flex-wrap items-center justify-center gap-4'>
            <OpenContactButton label='Schedule Advisory Session' className='px-8 py-4 bg-primary-500 text-white font-bold rounded-xl hover:bg-primary-400 transition-all duration-300 shadow-xl inline-flex items-center gap-2' />
            <Link
              href='/contact'
              className='px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl transition-all border border-zinc-700 inline-flex items-center gap-2'
            >
              Contact Our Advisors <ArrowRight className='w-4 h-4' />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
