import Image from 'next/image'
import Link from 'next/link'
import ServiceDetail, { DetailList, DetailRow } from '@/components/showcase/ServiceDetail'
import { FAQS } from './ERPNextPakistanFAQ'

const BENEFITS = [
  {
    title: 'Financial Control',
    description:
      'Get real-time insights into your cash flow, automate invoicing, and streamline your tax reporting for FBR compliance.',
  },
  {
    title: 'Inventory Optimization',
    description:
      'Stop overstocking and prevent stockouts. Track stock movement across multiple warehouses in real-time.',
  },
  {
    title: 'Manufacturing Efficiency',
    description:
      'Manage production planning, multi-level Bill of Materials (BOMs), and track factory floor performance accurately.',
  },
  {
    title: 'HR & Payroll Management',
    description:
      'Automate attendance tracking, handle complex payroll structures, and manage employee lifecycles easily.',
  },
  {
    title: 'Sales & CRM',
    description:
      'Track leads, send professional quotations, and close deals faster with a fully integrated sales pipeline.',
  },
  {
    title: 'Procurement',
    description:
      'Streamline purchasing, manage supplier relationships, and ensure you always get the best rates automatically.',
  },
]

const SERVICES = [
  {
    title: 'ERPNext Implementation',
    description:
      'End-to-end setup mapping your business processes to the system efficiently.',
    href: '#implementation',
  },
  {
    title: 'ERPNext Customization',
    description:
      'Custom modules, reports, and workflows tailored to your unique requirements.',
    href: '/services/custom-erp-software',
  },
  {
    title: 'ERPNext Hosting',
    description:
      'Secure, high-performance cloud hosting or on-premise deployment options.',
    href: '/contact#contact-form',
  },
  {
    title: 'ERPNext HRMS',
    description:
      'Dedicated HR management implementation with local payroll compliance.',
    href: '/pricing#hrms',
  },
  {
    title: 'ERPNext Support',
    description:
      'Ongoing technical support and maintenance to keep your system running.',
    href: '/contact',
  },
  {
    title: 'WhatsApp Integration',
    description:
      'Connect ERPNext with WhatsApp for automated notifications and approvals.',
    href: '/contact',
  },
]

const INDUSTRIES = [
  'Manufacturing',
  'Bakeries & Food',
  'Petroleum & Oil',
  'Distribution',
  'Retail',
  'Logistics',
]

const PROCESS_STEPS = [
  {
    title: 'Discovery',
    description:
      'We understand your business goals, current bottlenecks, and operational requirements.',
  },
  {
    title: 'Business Analysis',
    description:
      'Mapping your existing processes to standard ERPNext workflows to minimize customization.',
  },
  {
    title: 'System Design',
    description:
      'Creating the blueprint for your system including architecture, modules, and integrations.',
  },
  {
    title: 'Configuration',
    description:
      'Setting up the system, configuring workflows, and customizing where necessary.',
  },
  {
    title: 'Data Migration',
    description:
      'Securely transferring your historical data from legacy systems or spreadsheets into ERPNext.',
  },
  {
    title: 'Training',
    description:
      'Hands-on sessions with your team to ensure high adoption rates from day one.',
  },
  {
    title: 'Go Live',
    description:
      'System deployment with on-standby support to handle any immediate questions.',
  },
  {
    title: 'Support',
    description:
      'Continuous optimization, bug fixes, and updates to keep your ERP running smoothly.',
  },
]

export default function ERPNextPakistanContent() {
  return (
    <ServiceDetail
      art={0}
      title="ERPNext in Pakistan"
      statement="Sales confirms an order. The warehouse sees what to ship and finance knows what to invoice. With ERPNext, everyone works from the same record."
      intro={<>ERPNext is an open-source system for managing your business. We help teams across Pakistan <Link href="#implementation">implement ERPNext</Link>, move records from existing software and train staff on their daily tasks.</>}
      groups={[
        { label: 'ERPNext modules', tags: ['Accounting', 'Stock', 'Manufacturing', 'HRMS', 'CRM', 'Purchasing'] },
        { label: 'Industries we serve', tags: INDUSTRIES },
      ]}
      topics={BENEFITS}
      faqs={FAQS}
      invitation="Tell us how you handle orders today. We’ll show you the same steps in ERPNext."
    >
      <Image src="/erpnext-manufacturing-module.png" alt="ERPNext manufacturing module" width={1200} height={675} />
      <DetailRow heading="Our ERPNext services">
        <DetailList items={SERVICES} />
      </DetailRow>
      <DetailRow heading="How we implement ERPNext" id="implementation">
        <DetailList items={PROCESS_STEPS} />
        <p><a href="https://wa.me/923329400079?text=Hello,%20I%20would%20like%20to%20discuss%20ERPNext%20Implementation">Discuss implementation on WhatsApp</a></p>
      </DetailRow>
      <Image src="/NexoERP-software-implementation-process-workflow.webp" alt="NEXO 4 ERP implementation workflow" width={1200} height={675} />
    </ServiceDetail>
  )
}
