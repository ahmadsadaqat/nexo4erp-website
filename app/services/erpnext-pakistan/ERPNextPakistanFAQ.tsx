'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export const FAQS = [
  {
    question: 'How much does ERPNext cost?',
    answer:
      'ERPNext is open-source, meaning there are no per-user licensing fees like traditional ERPs. You only pay for implementation services, hosting, and ongoing support. The exact cost depends on the complexity of your business processes and the number of modules implemented.',
  },
  {
    question: 'Is ERPNext suitable for SMEs?',
    answer:
      'Absolutely. ERPNext is designed to be user-friendly and highly modular. SMEs can start with core modules like Accounting and Sales, and scale up to Manufacturing or HRMS as they grow.',
  },
  {
    question: 'Can ERPNext be hosted on-premise?',
    answer:
      'Yes, we offer both cloud hosting and on-premise deployment options based on your security requirements and IT infrastructure.',
  },
  {
    question: 'How long does implementation take?',
    answer:
      "A standard implementation takes between 4 to 12 weeks. This timeline varies based on your organization's size, data readiness, and any required customizations.",
  },
  {
    question: 'Do you provide training?',
    answer:
      'Yes, comprehensive user training is a core part of our implementation process. We ensure your team is confident using the system before going live.',
  },
  {
    question: 'Do you migrate data from Excel?',
    answer:
      'Yes, we handle data migration from Excel spreadsheets, QuickBooks, Tally, or any legacy software you are currently using.',
  },
  {
    question: 'Can ERPNext integrate with WhatsApp?',
    answer:
      'Yes, we can integrate ERPNext with WhatsApp to send automated invoices, payment reminders, and approval requests directly to your customers or managers.',
  },
]

export default function ERPNextPakistanFAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <section className='py-24 bg-white dark:bg-black'>
      <div className='max-w-3xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-12'>
          <h2 className='text-3xl font-bold text-gray-900 dark:text-white mb-4'>
            Frequently Asked Questions
          </h2>
        </div>
        <div className='space-y-4'>
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className='bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl overflow-hidden'
            >
              <button
                className='w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none'
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span className='font-semibold text-gray-900 dark:text-white pr-8'>
                  {faq.question}
                </span>
                {openFaq === idx ? (
                  <ChevronUp className='w-5 h-5 text-gray-500 shrink-0' />
                ) : (
                  <ChevronDown className='w-5 h-5 text-gray-500 shrink-0' />
                )}
              </button>
              <div
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openFaq === idx
                    ? 'max-h-[500px] pb-5 opacity-100'
                    : 'max-h-0 opacity-0'
                }`}
              >
                <p className='text-gray-600 dark:text-gray-400 leading-relaxed'>
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
