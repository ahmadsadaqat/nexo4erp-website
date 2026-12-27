import Link from 'next/link'
import ServiceDetail, { DetailList, DetailRow } from '@/components/showcase/ServiceDetail'

const SOLUTIONS = [
  {
    title: 'Enterprise Workflow Automation',
    description:
      'Eliminate repetitive manual entry, paper-based forms, and communication bottlenecks with end-to-end digital approval chains, automated purchase orders, and real-time alerts.',
    tag: 'Efficiency',
  },
  {
    title: 'Financial & Regulatory Compliance',
    description:
      'Comprehensive chart of accounts configured for Pakistani tax laws, automated withholding tax (WHT), sales tax ledgers, and seamless live integration with FBR PRAL digital invoicing.',
    tag: 'Compliance',
  },
  {
    title: 'Supply Chain & Multi-Warehouse Control',
    description:
      'Gain full traceability across central distribution hubs, retail branches, and transit shipments with automated reorder levels, lot/batch tracking, and barcode scanning.',
    tag: 'Logistics',
  },
  {
    title: 'Omni-Channel Retail & Distribution',
    description:
      'Unify physical outlets, wholesale dealer networks, and e-commerce platforms with centralized inventory sync, POS terminals, and customer credit limit enforcement.',
    tag: 'Commerce',
  },
  {
    title: 'Human Capital & Local Payroll',
    description:
      'Automated payroll calculations including local provident fund, EOBI, PESSI, income tax brackets, biometric attendance sync, and employee self-service portals.',
    tag: 'HR & People',
  },
  {
    title: 'Executive Intelligence & BI Dashboards',
    description:
      'Make data-backed decisions with live drill-down dashboards tracking gross margins, cash flow, receivable aging, inventory velocity, and departmental productivity.',
    tag: 'Analytics',
  },
]

const PILLARS = [
  {
    title: 'Tailored for Pakistan',
    description: 'Pre-configured with Pakistani tax slabs, bilingual reporting capabilities, and deep local regulatory readiness.',
  },
  {
    title: 'Scalable Architecture',
    description: 'Start with core modules and scale to multi-company, multi-currency operations without changing software.',
  },
  {
    title: 'Proven ROI in 90 Days',
    description: 'Structured implementation schedules focused on quick wins, clean data migration, and high user adoption.',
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
    <ServiceDetail
      art={6}
      title="Business solutions"
      statement="When a branch sells an item, your warehouse needs to know what to replenish and your accounts team needs to know what to collect. One transaction can tell them both."
      intro={<>We connect purchases, stock transfers, sales and payments across your branches in Pakistan. Each team can follow the same order from its first approval to the final payment. <Link href="/pricing">Explore pricing</Link>.</>}
      groups={[{ label: 'Areas we cover', tags: SOLUTIONS.map(item => item.tag) }]}
      topics={SOLUTIONS}
      faqs={FAQS}
      invitation="Which handoff slows your team down? Walk us through it and we’ll help you plan the first change."
    >
      <DetailRow heading="Working with NEXO">
        <DetailList items={PILLARS} />
      </DetailRow>
    </ServiceDetail>
  )
}
