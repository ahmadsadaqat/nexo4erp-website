import ServiceDetail, { DetailList, DetailRow } from '@/components/showcase/ServiceDetail'

const CONSULTING_SERVICES = [
  {
    title: 'ERP Readiness & Feasibility Audit',
    description:
      'We evaluate your current operational maturity, existing software landscape, departmental bottlenecks, and team capabilities to determine whether your business is genuinely ready for ERP implementation.',
    tag: 'Pre-Implementation',
  },
  {
    title: 'Business Process Re-Engineering (BPR)',
    description:
      'Automating a broken process just makes mistakes faster. Our consultants re-engineer procurement, production cycles, credit approval workflows, and inventory tracking to eliminate waste before coding begins.',
    tag: 'Process Optimization',
  },
  {
    title: 'Platform Architecture & Selection',
    description:
      'Unbiased technical guidance on choosing the right framework (ERPNext, custom open-source stacks, or tailored hybrid models) based on your transaction volumes, internal IT skillset, and budget.',
    tag: 'Strategic Advisory',
  },
  {
    title: 'Legacy Data Migration Strategy',
    description:
      'Prevent "garbage in, garbage out". We oversee the extraction, deduplication, cleansing, chart of accounts mapping, and trial balance reconciliation from legacy software or Excel sheets.',
    tag: 'Data Integrity',
  },
  {
    title: 'Change Management & Team Adoption',
    description:
      'The #1 cause of ERP failure is human resistance. We run tailored change management workshops, role-specific SOP documentation, and hands-on training sessions in Urdu and English.',
    tag: 'People & Culture',
  },
  {
    title: 'Post Go-Live Governance & Audits',
    description:
      'Independent health checks after deployment to verify that transaction postings are accurate, inventory variances are reconciled, and senior management is getting reliable real-time reporting.',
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
    <ServiceDetail
      art={5}
      title="ERP consulting"
      statement="Choosing an ERP starts with the people who will use it. We work with your team to trace daily tasks, find the sticking points and plan the rollout."
      intro="Our consultants help businesses in Pakistan choose between ERPNext and Odoo, prepare their data and get stalled projects moving again. We work with department leads to decide what needs to change before launch."
      groups={[{ label: 'Advisory services', tags: CONSULTING_SERVICES.map(item => item.tag) }]}
      topics={CONSULTING_SERVICES}
      faqs={FAQS}
      invitation="Planning a rollout or reviewing an existing one? Let’s look at where you need help."
    >
      <DetailRow heading="Common rollout problems and how we address them">
        <DetailList items={COMPARISON_POINTS.map(point => ({ title: point.wrong, description: point.right }))} />
      </DetailRow>
    </ServiceDetail>
  )
}
