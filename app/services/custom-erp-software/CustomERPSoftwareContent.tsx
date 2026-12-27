import ServiceDetail, { DetailList, DetailRow } from '@/components/showcase/ServiceDetail'

const CUSTOM_CAPABILITIES = [
  {
    title: 'Custom DocTypes & Data Models',
    description:
      'We architect proprietary data structures, custom fields, and relation models that fit your unique business operations rather than forcing you into rigid templates.',
  },
  {
    title: 'Frappe Framework Engineering',
    description:
      'Full-stack Python and JavaScript development on Frappe. Build custom server-side scripts, hooks, background worker jobs, and high-performance database queries.',
  },
  {
    title: 'Bespoke Modules & Industry Add-ons',
    description:
      'Need specialized features like textile yarn dye lot management, pharmaceutical batch expiry tracking, or recurring subscription billing? We engineer dedicated modules.',
  },
  {
    title: 'Third-Party API & Hardware Integrations',
    description:
      'Connect your custom ERP with local payment gateways (JazzCash, Easypaisa, Bank Alfalah), logistics couriers (TCS, Trax, Leopards), weighbridges, barcode scanners, and IoT devices.',
  },
  {
    title: 'Custom Print Formats & Regulatory Reports',
    description:
      'Generate pixel-perfect tax invoices with QR codes, delivery challans, gate passes, and custom audit trails formatted specifically for your company branding.',
  },
  {
    title: 'Granular Role-Based Access Control',
    description:
      'Implement field-level and document-level permission matrices ensuring sensitive commercial margins, purchase rates, and payroll details remain strictly confidential.',
  },
]

const DEVELOPMENT_STEPS = [
  {
    title: 'Discovery & System Scoping',
    description: 'Deep-dive analysis of your current paperwork, edge cases, and business logic to establish precise technical specifications.',
  },
  {
    title: 'Architecture & Prototyping',
    description: 'Database schema design, UI wireframing, and interactive sandbox prototypes for stakeholder feedback.',
  },
  {
    title: 'Agile Custom Development',
    description: 'Clean, modular Frappe/Python code adhering to best practices, version-controlled via Git with automated unit tests.',
  },
  {
    title: 'User Acceptance & Go-Live',
    description: 'Rigorous end-to-end testing with your real-world data, team onboarding, and post-deployment hypercare.',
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
    <ServiceDetail
      art={1}
      title="Custom ERP software"
      statement="Your team may need a different approval process, a report for one customer or a new way to price an order. We build those changes into ERPNext."
      intro="We start with a real example from your business. Together we check what ERPNext already supports, then design and test any extra fields, reports or modules with the people who use them."
      groups={[{ label: 'What we build', tags: ['Frappe apps', 'DocTypes', 'Workflows', 'Print formats', 'API integrations', 'Reports'] }]}
      topics={CUSTOM_CAPABILITIES}
      faqs={FAQS}
      invitation="Show us a form, report or approval that your current system can’t handle."
    >
      <DetailRow heading="How we develop your software">
        <DetailList items={DEVELOPMENT_STEPS} />
      </DetailRow>
    </ServiceDetail>
  )
}
