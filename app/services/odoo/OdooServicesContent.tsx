import Link from 'next/link'
import ServiceDetail, { DetailRow } from '@/components/showcase/ServiceDetail'

const ODOO_SERVICES = [
  {
    title: 'Odoo Implementation',
    description:
      'End-to-end Odoo deployment covering requirements analysis, module configuration, data migration, user acceptance testing, and go-live support. We implement Odoo 16/17 Community and Enterprise editions.',
  },
  {
    title: 'Odoo Customization',
    description:
      'Custom Odoo modules, views, automated actions, and integrations built to extend Odoo beyond its standard capabilities — payment gateway integration, FBR e-invoicing, custom reports, and more.',
  },
  {
    title: 'Odoo Migration',
    description:
      'Migrating from an older Odoo version or from another ERP? We handle version upgrades (Odoo 12/13/14 → 16/17) and cross-platform migrations with full data integrity.',
  },
  {
    title: 'Odoo Training',
    description:
      'Practical Odoo training for your team — from basic end-user navigation to advanced configuration and reporting. Delivered in-person in Lahore or remotely.',
  },
  {
    title: 'Odoo Support',
    description:
      'Ongoing Odoo support retainers for bug fixes, configuration changes, version updates, and new module additions. Response SLAs available.',
  },
]

const MODULES = [
  'Accounting & Finance',
  'Inventory & Warehouse',
  'Manufacturing (MRP)',
  'Purchase',
  'Sales & CRM',
  'HR & Payroll',
  'Project Management',
  'Point of Sale',
  'Field Service',
  'E-commerce',
  'Website',
]

const FAQS = [
  {
    question: 'How long does an Odoo implementation take?',
    answer:
      'Smaller Odoo rollouts can be completed in weeks, while more complex deployments with custom modules and migrations take several months.',
  },
  {
    question: 'Can you customize Odoo for local workflows?',
    answer:
      'Yes. We build custom modules, views, automation, and integrations to match Pakistani business workflows.',
  },
  {
    question: 'Do you support Odoo upgrades and migrations?',
    answer:
      'Yes. We handle version upgrades and migration from other ERPs with validation and testing.',
  },
  {
    question: 'Do you help choose between Odoo and ERPNext?',
    answer:
      'Yes. We advise based on your industry, budget, customization needs, and internal team capabilities.',
  },
]

export default function OdooServicesContent() {
  return (
    <ServiceDetail
      art={8}
      title="Odoo implementation"
      statement="Start with the Odoo apps your team needs today. As you add departments, their orders, customer records and stock updates stay connected."
      intro="We implement Odoo for manufacturers, wholesalers, retailers and service businesses across Pakistan. Our team helps you select modules, migrate records, train your staff and maintain the system after launch."
      groups={[{ label: 'Odoo modules', tags: MODULES }]}
      topics={ODOO_SERVICES}
      faqs={FAQS}
      invitation="Bring a sample order to a demo and we’ll show you how it moves through Odoo."
    >
      <DetailRow heading="ERPNext or Odoo?">
        <p>Compare how each system handles your industry, budget and customization needs.</p>
        <p><Link href="/blog/erpnext-vs-odoo-pakistan">Read the comparison</Link></p>
        <p><Link href="/services/erpnext-pakistan">Explore ERPNext</Link></p>
      </DetailRow>
    </ServiceDetail>
  )
}
