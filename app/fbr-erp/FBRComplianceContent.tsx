import Image from 'next/image'
import Link from 'next/link'
import ServiceDetail, { DetailList, DetailRow } from '@/components/showcase/ServiceDetail'

const COMPLIANCE_FEATURES = [
  {
    title: 'FBR Digital Invoicing (SRO 709)',
    description:
      'Real-time invoice transmission to FBR via PRAL API with automatic IRN and QR code generation.',
  },
  {
    title: 'Withholding Tax (Sec. 236 WHT)',
    description:
      'Automatic WHT calculation and deduction at source for every applicable transaction.',
  },
  {
    title: 'Advance Income Tax',
    description:
      'Precise advance tax computation and reporting across all revenue streams.',
  },
  {
    title: 'SRB (Sindh Revenue Board)',
    description:
      'Full integration with SRB for Sindh-based businesses handling provincial sales tax.',
  },
  {
    title: 'PRA (Punjab Revenue Authority)',
    description:
      'Seamless PRA compliance for Punjab-registered service providers and businesses.',
  },
  {
    title: 'KPRA (KP Revenue Authority)',
    description:
      'KP provincial tax compliance built into the same system — no separate tools required.',
  },
  {
    title: 'EOBI Payroll Deductions',
    description:
      'Automatic EOBI contribution calculation and deduction integrated with your payroll.',
  },
  {
    title: 'PESSI Deductions',
    description:
      'Punjab Employees Social Security deductions handled seamlessly alongside payroll processing.',
  },
  {
    title: 'Pakistani Chart of Accounts',
    description:
      'Pre-configured chart of accounts aligned with Pakistani accounting standards and FBR requirements.',
  },
]

const INTEGRATION_STEPS = [
  {
    title: 'Record Sale',
    description:
      'Your team creates a sales invoice in NEXO 4 ERP — business as usual.',
  },
  {
    title: 'Invoice Auto-Formatted',
    description:
      "NEXO 4 ERP structures the invoice in FBR's exact required format automatically.",
  },
  {
    title: 'Transmitted to PRAL',
    description:
      'The formatted invoice is sent to FBR via PRAL API in real time — no manual step.',
  },
  {
    title: 'IRN + QR Returned',
    description:
      'FBR returns a unique Invoice Reference Number and QR code — printed on customer receipt.',
  },
]

const INDUSTRIES = [
  {
    name: 'Manufacturers',
    subtitle: 'FMCG, textile, chemical',
    description:
      'FBR compliance is critical for manufacturers managing high-volume raw material purchases and finished goods sales — every transaction must be invoiced electronically.',
    href: '/industries/manufacturing',
  },
  {
    name: 'Wholesalers & Distributors',
    subtitle: 'B2B bulk operations',
    description:
      'Distributors handle hundreds of invoices daily across multiple buyers — automated FBR integration eliminates the compliance bottleneck entirely.',
    href: '/industries/trading',
  },
  {
    name: 'Retail Chains',
    subtitle: 'Multi-location POS',
    description:
      'Every point-of-sale transaction must reach FBR in real time. NEXO 4 ERP connects your retail POS directly to PRAL across all outlets.',
    href: '/industries/retail',
  },
  {
    name: 'Import/Export Businesses',
    subtitle: 'Cross-border trade',
    description:
      'Import duties, customs integration, and export rebates require precise FBR reporting — NEXO 4 ERP handles the full compliance trail.',
    href: '/industries/trading',
  },
  {
    name: 'Service Companies',
    subtitle: 'Restaurants, clinics, couriers',
    description:
      'SRO 288(I)/2026 now extends FBR integration to service businesses — early compliance gives you a competitive advantage.',
    href: '/industries/healthcare',
  },
  {
    name: 'Trading Companies',
    subtitle: 'Buy-sell operations',
    description:
      'Trading companies with high transaction volumes need seamless FBR invoicing to avoid penalties and maintain smooth tax refund cycles.',
    href: '/industries/logistics',
  },
]

const FAQS = [
  {
    question:
      'Is FBR digital invoicing mandatory for all businesses in Pakistan?',
    answer:
      'Yes. Since August 2025, under SRO 709(I)/2025, all sales-tax-registered businesses in Pakistan are required to electronically transmit every invoice to FBR in real time. Non-compliance can result in penalties, blocked tax refunds, and business registration suspension.',
  },
  {
    question: 'What is PRAL and how does NEXO 4 ERP connect to it?',
    answer:
      "PRAL (Pakistan Revenue Automation Limited) is FBR's technology partner that manages the electronic invoicing infrastructure. NEXO 4 ERP connects directly to PRAL's API so that every invoice is automatically transmitted in the required format — no manual uploads, no separate software needed.",
  },
  {
    question: 'What taxes does NEXO 4 ERP handle automatically?',
    answer:
      'NEXO 4 ERP manages FBR sales tax invoicing, withholding tax under Section 236, advance income tax, SRB (Sindh), PRA (Punjab), KPRA (KP) provincial taxes, EOBI payroll deductions, and PESSI deductions — all from one unified system.',
  },
  {
    question: 'Does NEXO 4 ERP work for both B2B and B2C FBR invoicing?',
    answer:
      'Absolutely. NEXO 4 ERP handles both business-to-business and business-to-consumer invoicing. Whether you issue bulk invoices to distributors or point-of-sale receipts to walk-in customers, each transaction is transmitted to FBR with the correct format and tax treatment.',
  },
  {
    question: "What happens if my business doesn't integrate with FBR?",
    answer:
      'Businesses that fail to comply with FBR digital invoicing face financial penalties, potential suspension of their sales tax registration, blocked input tax adjustments, and inability to claim tax refunds. The penalties increase for continued non-compliance under the latest SRO 288(I)/2026 rules.',
  },
  {
    question: 'How long does FBR integration setup take with NEXO 4 ERP?',
    answer:
      'For businesses already using NEXO 4 ERP, FBR integration can be activated in as little as 2–3 days. For new NEXO 4 ERP implementations that include FBR compliance, the full setup typically takes 2–4 weeks depending on your business complexity and number of locations.',
  },
]

export default function FBRComplianceContent() {
  return (
    <ServiceDetail
      art={7}
      title="FBR integration"
      statement="Your cashier records a sale in NEXO 4 ERP. The system sends the invoice to FBR and adds the returned reference number and QR code to the customer’s receipt."
      intro={<>Connect your invoicing and point of sale to FBR through the PRAL API. <Link href="#how-it-works">Follow an invoice</Link> from the sales screen to the printed receipt.</>}
      groups={[{ label: 'Integration features', tags: ['Digital invoicing', 'Point of sale', 'PRAL API', 'QR codes', 'Payroll deductions'] }]}
      topics={COMPLIANCE_FEATURES}
      faqs={FAQS}
      invitation="Want to see the invoicing flow for your business? Book a free FBR integration demo."
    >
      <Image src="/FBR-integration-dashboard.png" alt="FBR invoicing dashboard with QR code" width={1200} height={630} />
      <DetailRow heading="How FBR invoicing works" id="how-it-works">
        <DetailList items={INTEGRATION_STEPS} />
      </DetailRow>
      <DetailRow heading="Industries we serve">
        <DetailList items={INDUSTRIES.map(item => ({ ...item, title: item.name + ' · ' + item.subtitle }))} />
      </DetailRow>
    </ServiceDetail>
  )
}
