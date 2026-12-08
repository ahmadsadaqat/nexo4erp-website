'use client'

import Link from 'next/link'
import {
  ArrowLeft,
  Code2,
  Cpu,
  Layers,
  CheckCircle2,
  Terminal,
  Database,
  ShieldAlert,
  GitFork,
  ArrowRight,
  Boxes,
  Workflow,
  Sparkles,
  ChevronRight,
} from 'lucide-react'
import OpenContactButton from '@/components/OpenContactButton'

const CUSTOM_CAPABILITIES = [
  {
    title: 'Custom DocTypes & Data Models',
    description:
      'We architect proprietary data structures, custom fields, and relation models that fit your unique business operations rather than forcing you into rigid templates.',
    icon: Database,
  },
  {
    title: 'Frappe Framework Engineering',
    description:
      'Full-stack Python and JavaScript development on Frappe. Build custom server-side scripts, hooks, background worker jobs, and high-performance database queries.',
    icon: Terminal,
  },
  {
    title: 'Bespoke Modules & Industry Add-ons',
    description:
      'Need specialized features like textile yarn dye lot management, pharmaceutical batch expiry tracking, or recurring subscription billing? We engineer dedicated modules.',
    icon: Boxes,
  },
  {
    title: 'Third-Party API & Hardware Integrations',
    description:
      'Connect your custom ERP with local payment gateways (JazzCash, Easypaisa, Bank Alfalah), logistics couriers (TCS, Trax, Leopards), weighbridges, barcode scanners, and IoT devices.',
    icon: GitFork,
  },
  {
    title: 'Custom Print Formats & Regulatory Reports',
    description:
      'Generate pixel-perfect tax invoices with QR codes, delivery challans, gate passes, and custom audit trails formatted specifically for your company branding.',
    icon: Layers,
  },
  {
    title: 'Granular Role-Based Access Control',
    description:
      'Implement field-level and document-level permission matrices ensuring sensitive commercial margins, purchase rates, and payroll details remain strictly confidential.',
    icon: Cpu,
  },
]

const DEVELOPMENT_STEPS = [
  {
    step: '01',
    title: 'Discovery & System Scoping',
    desc: 'Deep-dive analysis of your current paperwork, edge cases, and business logic to establish precise technical specifications.',
  },
  {
    step: '02',
    title: 'Architecture & Prototyping',
    desc: 'Database schema design, UI wireframing, and interactive sandbox prototypes for stakeholder feedback.',
  },
  {
    step: '03',
    title: 'Agile Custom Development',
    desc: 'Clean, modular Frappe/Python code adhering to best practices, version-controlled via Git with automated unit tests.',
  },
  {
    step: '04',
    title: 'User Acceptance & Go-Live',
    desc: 'Rigorous end-to-end testing with your real-world data, team onboarding, and post-deployment hypercare.',
  },
]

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

export default function CustomERPSoftwareContent() {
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
              <Code2 className='w-3.5 h-3.5' /> Bespoke Engineering
            </div>
            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-6'>
              Custom ERP Software{' '}
              <span className='text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-teal-500 dark:from-primary-400 dark:to-teal-300'>
                Engineered for Your Workflows
              </span>
            </h1>
            <p className='text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mb-10'>
              Stop struggling with rigid, one-size-fits-all software. NEXO 4 ERP builds tailored custom ERP solutions, custom modules, and deep API integrations built on open-source Frappe architecture for Pakistani businesses.
            </p>

            <div className='flex flex-wrap items-center gap-4'>
              <OpenContactButton label='Discuss Custom Requirements' className='px-8 py-4 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-500 transition-all duration-300 shadow-xl shadow-primary-600/20 inline-flex items-center gap-2 text-sm sm:text-base' />
              <Link
                href='/contact'
                className='px-8 py-4 bg-gray-100 dark:bg-zinc-800 text-gray-900 dark:text-white font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-zinc-700 transition-all text-sm sm:text-base inline-flex items-center gap-2'
              >
                Schedule Technical Call <ArrowRight className='w-4 h-4' />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className='py-20 bg-white dark:bg-zinc-950 border-t border-gray-100 dark:border-zinc-900'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center max-w-3xl mx-auto mb-16'>
            <h2 className='text-xs sm:text-sm font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400 mb-3'>
              Development Capabilities
            </h2>
            <h3 className='text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-4'>
              What We Can Build for Your Business
            </h3>
            <p className='text-gray-600 dark:text-gray-400 text-base sm:text-lg'>
              From high-volume transaction processing to custom field logic, our developers engineer software that adapts to you.
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {CUSTOM_CAPABILITIES.map((cap, idx) => (
              <div
                key={idx}
                className='p-8 rounded-2xl bg-gray-50 dark:bg-zinc-900/70 border border-gray-200/80 dark:border-zinc-800 hover:border-primary-500/50 transition-all group'
              >
                <div className='w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform'>
                  <cap.icon className='w-6 h-6' />
                </div>
                <h4 className='text-xl font-bold text-gray-900 dark:text-white mb-3'>
                  {cap.title}
                </h4>
                <p className='text-sm text-gray-600 dark:text-gray-400 leading-relaxed'>
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Roadmap */}
      <section className='py-24 bg-gray-50 dark:bg-black'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center max-w-3xl mx-auto mb-16'>
            <h2 className='text-xs sm:text-sm font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400 mb-3'>
              Methodology
            </h2>
            <h3 className='text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-4'>
              Our Custom Development Lifecycle
            </h3>
            <p className='text-gray-600 dark:text-gray-400 text-base sm:text-lg'>
              Transparent sprints with continuous staging access so your team tests features as they are built.
            </p>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {DEVELOPMENT_STEPS.map((step, idx) => (
              <div
                key={idx}
                className='p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow-sm relative'
              >
                <span className='text-4xl font-black text-primary-600/20 dark:text-primary-400/20 block mb-4'>
                  {step.step}
                </span>
                <h4 className='text-lg font-bold text-gray-900 dark:text-white mb-2'>
                  {step.title}
                </h4>
                <p className='text-sm text-gray-600 dark:text-gray-400 leading-relaxed'>
                  {step.desc}
                </p>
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
      <section className='py-20 bg-gray-900 text-white relative overflow-hidden'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center'>
          <h2 className='text-3xl sm:text-5xl font-black tracking-tight mb-6'>
            Have a Complex Business Logic to Automate?
          </h2>
          <p className='text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10'>
            Speak directly with our senior software architects in Lahore. We review your requirements and provide a detailed feasibility analysis.
          </p>
          <div className='flex flex-wrap items-center justify-center gap-4'>
            <OpenContactButton label='Request Architecture Scoping' className='px-8 py-4 bg-primary-500 text-white font-bold rounded-xl hover:bg-primary-400 transition-all duration-300 shadow-xl inline-flex items-center gap-2' />
            <Link
              href='/contact'
              className='px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl transition-all border border-zinc-700 inline-flex items-center gap-2'
            >
              Contact Our Engineers <ArrowRight className='w-4 h-4' />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
