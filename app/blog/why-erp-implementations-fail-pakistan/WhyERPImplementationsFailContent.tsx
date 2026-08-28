'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Clock,
  User,
  Check,
  Building2,
  Fuel,
  UtensilsCrossed,
  HelpCircle,
  PhoneCall,
  MessageSquare,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react'
import JsonLd from '@/components/JsonLd'

const COMPARISON_ROWS = [
  {
    pitfall: 'Forcing generic, out-of-the-box templates',
    nexo: 'Mapping custom purchase-to-production workflows before configuration.',
  },
  {
    pitfall: 'Overlooking non-technical staff',
    nexo: 'Structured, hands-on user training delivered in Urdu and English.',
  },
  {
    pitfall: 'Rushed or dirty Excel data migration',
    nexo: 'Pre-migration data scrubbing, validation, and parallel-run testing.',
  },
  {
    pitfall: 'Treating local compliance as an add-on',
    nexo: 'Native integration of biometric attendance, payroll tax, and FBR digital invoicing.',
    nexoLink: '/fbr-erp',
    nexoLinkText: 'FBR digital invoicing',
  },
]

const FAILURE_POINTS = [
  {
    number: '01',
    title: 'Treating Implementation as Software Installation, Not Business Engineering',
    desc: 'Vendors install default modules, hand over login credentials, and consider the project complete. No one maps the real procurement-to-production-to-sales cycle on the factory floor before configuring the system.',
  },
  {
    number: '02',
    title: 'Ignoring the Technology Gap',
    desc: (
      <>
        Many established Pakistani businesses—such as{' '}
        <Link
          href='/industries/manufacturing'
          className='text-primary-600 dark:text-primary-400 font-semibold underline hover:text-primary-700 dark:hover:text-primary-300'
        >
          manufacturing plants
        </Link>{' '}
        and{' '}
        <Link
          href='/industries/oil-gas'
          className='text-primary-600 dark:text-primary-400 font-semibold underline hover:text-primary-700 dark:hover:text-primary-300'
        >
          oil &amp; gas suppliers
        </Link>
        —are run by experienced operators with limited business software background. Rollouts that assume high technical literacy lead directly to low user adoption.
      </>
    ),
  },
  {
    number: '03',
    title: 'Rushing Legacy Data Migration',
    desc: 'Historical stock balances, vendor ledgers, and customer accounts sitting in Excel are frequently uploaded without thorough verification. Starting with dirty data destroys user trust from day one.',
  },
  {
    number: '04',
    title: 'Surface-Level Staff Training',
    desc: 'A single walkthrough session is not training. Non-technical floor staff and store managers need structured, hands-on, repeated onboarding in Urdu to build confidence in daily data entry.',
  },
  {
    number: '05',
    title: 'Treating Integrations as Afterthoughts',
    desc: (
      <>
        Pakistani enterprises require interconnected operations: biometric machine syncing,{' '}
        <Link
          href='/fbr-erp'
          className='text-primary-600 dark:text-primary-400 font-semibold underline hover:text-primary-700 dark:hover:text-primary-300'
        >
          FBR Tier-1 POS integration
        </Link>
        , and batch tracking. When integrations are excluded from core scoping, staff revert to offline workarounds.
      </>
    ),
  },
  {
    number: '06',
    title: 'Lack of Employee Ownership',
    desc: 'When employees view an ERP as a monitoring tool rather than an operational aid, they resist adoption. Implementation without buy-in produces a system that is technically live but practically abandoned.',
  },
]

const CASE_STUDIES = [
  {
    client: 'Lal Khan Oil Mills',
    sector: 'Edible Oil & Agriculture Processing',
    icon: Building2,
    details:
      'Moving from manual registers to a complete digital ERP required mapping their operational procurement, raw seed crushing, and bulk distribution workflows. By training their team step by step in their own business terms, we delivered a smooth transition without operational downtime.',
  },
  {
    client: 'Vital Petroleum',
    sector: 'Oil & Gas Logistics / Energy',
    icon: Fuel,
    details:
      'Digitizing their HR & Payroll operations involved replacing spreadsheet calculations with automated biometric attendance syncing, custom salary structures, and an Employee Self Service (ESS) portal.',
  },
  {
    client: 'Pak United Foods',
    sector: 'Retail, Bakery & Restaurant Chain',
    icon: UtensilsCrossed,
    details:
      'Integrated mart, bakery, and restaurant operations onto a unified platform, giving management consolidated visibility over retail POS, kitchen inventory, and accounts.',
  },
]

const CHECKLIST_QUESTIONS = [
  {
    id: 1,
    question: 'Will you map our operational workflows on-site before configuring the software?',
    note: 'Ensure your implementation partner spends time on your shop floor or branch locations.',
  },
  {
    id: 2,
    question: 'How do you clean, validate, and test historical data during migration from Excel or legacy systems?',
    note: 'Look for structured parallel-run testing and ledger reconciliation before cutover.',
  },
  {
    id: 3,
    question: 'Is user training delivered hands-on in Urdu for non-technical operations staff?',
    note: 'Training should use your real business terminology, not abstract ERP jargon.',
  },
  {
    id: 4,
    question: (
      <>
        Are{' '}
        <Link
          href='/fbr-erp'
          className='text-primary-600 dark:text-primary-400 font-bold underline hover:text-primary-700 dark:hover:text-primary-300'
        >
          FBR digital invoicing
        </Link>
        , local tax rules (PRA/SRB), and biometric attendance integrated into the primary scope?
      </>
    ),
    note: 'Local compliance cannot be treated as an afterthought; it must be scoped from Day 1.',
  },
  {
    id: 5,
    question: 'Can you share verifiable local case studies in our industry?',
    note: 'Ask for direct references and verifiable rollouts across Pakistani enterprises.',
  },
]

export default function WhyERPImplementationsFailContent() {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({})

  const toggleCheck = (id: number) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  const handleOpenContactModal = (subject = 'ERP Implementation Audit Inquiry') => {
    window.dispatchEvent(
      new CustomEvent('open-contact-modal', {
        detail: { subject },
      })
    )
  }

  const whatsappUrl =
    'https://wa.me/923329400079?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20NEXO%20ERP%20solutions.'

  return (
    <main className='relative z-10'>
      {/* Schema JSON-LD */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline:
            'Why Most ERP Implementations in Pakistan Fail (And How to Avoid It)',
          description:
            'Discover why 70%+ of ERP rollouts fail in Pakistan. Learn the 6 key pitfalls to avoid and get our buyer checklist for seamless ERPNext adoption.',
          image: ['https://www.nexo4erp.com/the-most-common-failure-points.jpg'],
          datePublished: '2026-08-29T00:00:00+05:00',
          dateModified: '2026-08-29T00:00:00+05:00',
          author: {
            '@type': 'Organization',
            name: 'NEXO ERP Advisory Team',
            url: 'https://www.nexo4erp.com',
          },
          publisher: {
            '@type': 'Organization',
            name: 'NEXO ERP',
            logo: {
              '@type': 'ImageObject',
              url: 'https://www.nexo4erp.com/Favicon.png',
            },
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id':
              'https://www.nexo4erp.com/blog/why-erp-implementations-fail-pakistan',
          },
        }}
      />
      <JsonLd
        data={{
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
              name: 'Blog',
              item: 'https://www.nexo4erp.com/blog',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Why Most ERP Implementations in Pakistan Fail',
              item: 'https://www.nexo4erp.com/blog/why-erp-implementations-fail-pakistan',
            },
          ],
        }}
      />

      {/* Hero Section */}
      <section className='pt-32 pb-14 lg:pt-40 lg:pb-18 relative overflow-hidden'>
        <div className='absolute inset-0 pointer-events-none'>
          <div className='absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-500/15 via-transparent to-transparent' />
        </div>

        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
          <Link
            href='/blog'
            className='inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-500 mb-8 text-sm font-semibold transition-colors'
          >
            <ArrowLeft className='w-4 h-4 mr-2' /> Back to Blog
          </Link>

          <div className='flex flex-wrap items-center gap-3 mb-6'>
            <span className='bg-primary-50 dark:bg-primary-950/60 border border-primary-200 dark:border-primary-800 text-primary-700 dark:text-primary-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider'>
              Implementation Guide
            </span>
            <span className='text-gray-300 dark:text-zinc-700'>•</span>
            <div className='flex items-center text-xs text-gray-500 dark:text-gray-400 gap-1.5'>
              <Calendar className='w-3.5 h-3.5' /> August 2026
            </div>
            <span className='text-gray-300 dark:text-zinc-700'>•</span>
            <div className='flex items-center text-xs text-gray-500 dark:text-gray-400 gap-1.5'>
              <Clock className='w-3.5 h-3.5' /> 6 min read
            </div>
            <span className='text-gray-300 dark:text-zinc-700'>•</span>
            <div className='flex items-center text-xs text-gray-500 dark:text-gray-400 gap-1.5'>
              <User className='w-3.5 h-3.5' /> NEXO ERP Advisory Team
            </div>
          </div>

          <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem] font-extrabold text-gray-900 dark:text-white leading-[1.15] mb-8 tracking-tight'>
            Why Most ERP Implementations in Pakistan Fail{' '}
            <span className='text-primary-600 dark:text-primary-400'>
              (And How to Avoid It)
            </span>
          </h1>

          <div className='bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-sm mb-10'>
            <p className='text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed font-medium mb-4'>
              Ask any business owner in Pakistan who has tried to implement an ERP system, and you will likely hear a familiar story: expensive software, months of operational disruption, a system that never fit the business, and a quiet return to Excel sheets and paper registers.
            </p>
            <p className='text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed'>
              This outcome is not rare—it is the norm across local industries. The failure is rarely caused by software limitations; it stems from how implementations are executed.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison: Pitfall vs NEXO Approach */}
      <section className='py-12 bg-gray-50 dark:bg-zinc-950 border-y border-gray-200 dark:border-zinc-800'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-8'>
            <h2 className='text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3'>
              Common Implementation Pitfalls vs. The NEXO ERP Approach
            </h2>
            <p className='text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto'>
              A side-by-side comparison of why traditional rollouts breakdown in Pakistan, and how our process protects your operational continuity.
            </p>
          </div>

          <div className='overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-sm bg-white dark:bg-zinc-900'>
            <div className='grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-zinc-800'>
              {/* Pitfalls Column Header */}
              <div className='p-4 sm:p-5 bg-red-50/70 dark:bg-red-950/20 border-b border-gray-200 dark:border-zinc-800 flex items-center gap-2'>
                <AlertTriangle className='w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0' />
                <span className='font-bold text-red-900 dark:text-red-300 text-sm sm:text-base uppercase tracking-wider'>
                  Common Pitfall in Pakistan
                </span>
              </div>

              {/* NEXO Approach Column Header */}
              <div className='p-4 sm:p-5 bg-emerald-50/70 dark:bg-emerald-950/20 border-b border-gray-200 dark:border-zinc-800 flex items-center gap-2'>
                <CheckCircle2 className='w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0' />
                <span className='font-bold text-emerald-900 dark:text-emerald-300 text-sm sm:text-base uppercase tracking-wider'>
                  The NEXO ERP Approach
                </span>
              </div>
            </div>

            <div className='divide-y divide-gray-200 dark:divide-zinc-800'>
              {COMPARISON_ROWS.map((row, idx) => (
                <div
                  key={idx}
                  className='grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-zinc-800 hover:bg-gray-50/50 dark:hover:bg-zinc-800/30 transition-colors'
                >
                  <div className='p-4 sm:p-5 flex items-start gap-3 text-sm sm:text-base text-gray-700 dark:text-gray-300'>
                    <span className='text-red-500 dark:text-red-400 font-bold'>✕</span>
                    <span>{row.pitfall}</span>
                  </div>
                  <div className='p-4 sm:p-5 flex items-start gap-3 text-sm sm:text-base font-medium text-gray-900 dark:text-gray-100 bg-emerald-50/20 dark:bg-emerald-950/10'>
                    <Check className='w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-1' />
                    <div>
                      {row.nexoLink ? (
                        <>
                          Native integration of biometric attendance, payroll tax, and{' '}
                          <Link
                            href={row.nexoLink}
                            className='text-primary-600 dark:text-primary-400 font-bold underline hover:text-primary-700 dark:hover:text-primary-300'
                          >
                            {row.nexoLinkText}
                          </Link>
                          .
                        </>
                      ) : (
                        row.nexo
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Narrative: The Real Reason */}
      <section className='py-16 bg-white dark:bg-zinc-900'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight'>
            The Real Reason ERP Implementations Fail in Pakistan
          </h2>

          <div className='prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 space-y-6 leading-relaxed'>
            <p>
              Most ERP vendors—and even some ERPNext implementation partners—approach rollouts backwards: install the software, run a generic demo, and expect the business to adapt to the system.
            </p>
            <p>
              A Pakistani company that has operated on paper registers, spreadsheets, and informal approvals for decades does not work like a standard silicon-valley template. It has nuanced credit terms, raw material exceptions, and informal purchase loops. When a vendor forces a rigid, out-of-the-box structure onto that business, the organization does not change—it simply stops using the software.
            </p>
          </div>
        </div>
      </section>

      {/* The 6 Most Common Failure Points */}
      <section className='py-16 bg-gray-50 dark:bg-black border-t border-gray-200 dark:border-zinc-800'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='mb-10'>
            <span className='text-primary-600 dark:text-primary-400 font-semibold uppercase text-xs sm:text-sm tracking-wider'>
              Critical Pitfalls
            </span>
            <h2 className='text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-1'>
              The 6 Most Common Failure Points
            </h2>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-12'>
            {FAILURE_POINTS.map((point, index) => (
              <div
                key={index}
                className='bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden'
              >
                <div className='flex items-center justify-between mb-4'>
                  <span className='text-2xl sm:text-3xl font-extrabold text-primary-600 dark:text-primary-400 opacity-90'>
                    {point.number}
                  </span>
                  <div className='h-2 w-12 bg-primary-100 dark:bg-primary-950/60 rounded-full' />
                </div>
                <h3 className='text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3 leading-snug'>
                  {point.title}
                </h3>
                <p className='text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed'>
                  {point.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Infographic 1 */}
          <div className='bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-md overflow-hidden'>
            <div className='relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gray-100 dark:bg-zinc-800'>
              <Image
                src='/the-most-common-failure-points.jpg'
                alt='The Risks of Generic Rollout vs The NEXO ERP Difference Infographic'
                fill
                sizes='(max-width: 1024px) 100vw, 896px'
                className='object-contain'
                priority
              />
            </div>
            <p className='text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-4 italic'>
              Figure 1: The operational divide between generic ERP installations and business-first implementation engineering.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do Differently at NEXO ERP */}
      <section className='py-16 bg-white dark:bg-zinc-900 border-t border-gray-200 dark:border-zinc-800'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='mb-10'>
            <span className='text-primary-600 dark:text-primary-400 font-semibold uppercase text-xs sm:text-sm tracking-wider'>
              Our Proven Methodology
            </span>
            <h2 className='text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-1 mb-4'>
              What We Do Differently at NEXO ERP
            </h2>
            <p className='text-lg text-gray-700 dark:text-gray-300 leading-relaxed'>
              Our implementation philosophy focuses on understanding the business workflow first, then configuring{' '}
              <Link
                href='/services/erpnext-pakistan'
                className='text-primary-600 dark:text-primary-400 font-bold underline hover:text-primary-700 dark:hover:text-primary-300'
              >
                ERPNext and Odoo
              </Link>{' '}
              around it.
            </p>
          </div>

          {/* Case Studies */}
          <div className='space-y-6 mb-12'>
            {CASE_STUDIES.map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={idx}
                  className='bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-7 shadow-sm'
                >
                  <div className='flex items-center gap-3 mb-3'>
                    <div className='p-2.5 bg-primary-100 dark:bg-primary-950/60 rounded-xl text-primary-600 dark:text-primary-400'>
                      <Icon className='w-5 h-5' />
                    </div>
                    <div>
                      <h3 className='text-lg sm:text-xl font-bold text-gray-900 dark:text-white'>
                        {item.client}
                      </h3>
                      <span className='text-xs text-primary-600 dark:text-primary-400 font-medium'>
                        {item.sector}
                      </span>
                    </div>
                  </div>
                  <p className='text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed'>
                    {item.details}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Infographic 2 */}
          <div className='bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-md overflow-hidden'>
            <div className='relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-gray-100 dark:bg-zinc-800'>
              <Image
                src='/What-we-do-differently-at-NEXO-ERP.jpg'
                alt='Understand the Business First and Build the System Around It - NEXO ERP'
                fill
                sizes='(max-width: 1024px) 100vw, 896px'
                className='object-contain'
              />
            </div>
            <p className='text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-4 italic'>
              Figure 2: NEXO ERP&apos;s end-to-end framework: Mapping plant-floor workflows, biometric attendance, FBR e-invoicing, and ESS.
            </p>
          </div>
        </div>
      </section>

      {/* The 5-Question Vendor Evaluation Checklist */}
      <section className='py-16 bg-gray-50 dark:bg-black border-t border-gray-200 dark:border-zinc-800'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='mb-8'>
            <span className='text-primary-600 dark:text-primary-400 font-semibold uppercase text-xs sm:text-sm tracking-wider'>
              Buyer&apos;s Due Diligence
            </span>
            <h2 className='text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-1 mb-4'>
              The 5-Question Vendor Evaluation Checklist
            </h2>
            <p className='text-base sm:text-lg text-gray-600 dark:text-gray-400'>
              Before signing an implementation agreement with any ERP consultant in Pakistan, ask these five questions:
            </p>
          </div>

          <div className='space-y-4 mb-10'>
            {CHECKLIST_QUESTIONS.map((item) => {
              const isChecked = !!checkedItems[item.id]
              return (
                <div
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`cursor-pointer rounded-2xl p-5 sm:p-6 border transition-all duration-300 flex items-start gap-4 ${
                    isChecked
                      ? 'bg-primary-50/50 dark:bg-primary-950/20 border-primary-400 dark:border-primary-700 shadow-sm'
                      : 'bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <div
                    className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                      isChecked
                        ? 'bg-primary-600 text-white'
                        : 'border-2 border-gray-300 dark:border-zinc-700 text-transparent'
                    }`}
                  >
                    <Check className='w-4 h-4' />
                  </div>
                  <div className='flex-1'>
                    <p className='font-bold text-base sm:text-lg text-gray-900 dark:text-white leading-snug mb-1'>
                      {item.question}
                    </p>
                    <p className='text-xs sm:text-sm text-gray-500 dark:text-gray-400'>
                      💡 {item.note}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className='p-4 bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-900/60 rounded-xl flex items-center gap-3 text-sm text-primary-900 dark:text-primary-200'>
            <ShieldCheck className='w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0' />
            <span>
              <strong>Tip:</strong> If an implementor cannot give concrete answers and live customer references for all five points, your rollout carries high operational risk.
            </span>
          </div>
        </div>
      </section>

      {/* Stop Running Your Business on Spreadsheets & CTA */}
      <section className='py-16 sm:py-20 bg-white dark:bg-zinc-950 border-t border-gray-200 dark:border-zinc-800'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-10'>
            <h2 className='text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4'>
              Stop Running Your Business on Spreadsheets
            </h2>
            <p className='text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed'>
              ERP implementations succeed when systems are configured around real business processes. NEXO ERP provides end-to-end{' '}
              <Link
                href='/services/erpnext-pakistan'
                className='text-primary-600 dark:text-primary-400 font-bold underline hover:text-primary-700 dark:hover:text-primary-300'
              >
                ERPNext implementation services in Pakistan
              </Link>{' '}
              tailored to manufacturing, retail, and distribution workflows.
            </p>
          </div>

          {/* High-Converting CTA Box */}
          <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 via-primary-800 to-zinc-900 text-white p-8 sm:p-12 shadow-2xl'>
            <div className='absolute -right-20 -bottom-20 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl pointer-events-none' />
            <div className='relative z-10 max-w-2xl mx-auto text-center'>
              <span className='inline-block px-3.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs sm:text-sm font-semibold tracking-wide uppercase mb-4'>
                Zero-Risk Discovery
              </span>
              <h3 className='text-2xl sm:text-3xl md:text-4xl font-black mb-4 tracking-tight text-white'>
                Book a Free 30-Minute Implementation Audit
              </h3>
              <p className='text-primary-100 text-base sm:text-lg mb-8 leading-relaxed'>
                Speak directly with our Lahore-based ERP consultants to assess your business processes and get a realistic roadmap—with no sales pressure.
              </p>

              <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
                <button
                  type='button'
                  onClick={() => handleOpenContactModal('Free 30-Minute Implementation Audit')}
                  className='w-full sm:w-auto px-8 py-4 bg-white text-primary-800 hover:bg-gray-100 font-bold text-base rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 group'
                >
                  <PhoneCall className='w-4 h-4 text-primary-700 group-hover:scale-110 transition-transform' />
                  Schedule Your Free Consultation
                </button>

                <a
                  href={whatsappUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2'
                >
                  <MessageSquare className='w-4 h-4' />
                  Chat on WhatsApp (+92 332 9400079)
                </a>
              </div>
            </div>
          </div>

          {/* Related Links Navigation */}
          <div className='mt-12 pt-8 border-t border-gray-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4'>
            <Link
              href='/blog'
              className='inline-flex items-center text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400'
            >
              <ArrowLeft className='w-4 h-4 mr-2' /> Explore More Insights
            </Link>

            <Link
              href='/blog/erpnext-vs-odoo-pakistan'
              className='inline-flex items-center text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-500'
            >
              Read Next: ERPNext vs Odoo in Pakistan <ArrowRight className='w-4 h-4 ml-2' />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
