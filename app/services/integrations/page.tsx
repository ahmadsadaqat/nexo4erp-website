import { pageMetadata } from '@/lib/pageMetadata'
import ServiceDetail from '@/components/showcase/ServiceDetail'

export const metadata = pageMetadata(
  '/services/integrations',
  'Business software and API integrations | NEXO 4 ERP',
  'Connect your website, sales channels and business applications to ERPNext through APIs.',
)

export default function Integrations() {
  return (
    <ServiceDetail
      art={4}
      title="Integrations"
      statement="When a customer places an order online, your warehouse can start packing. We connect your store, ERP and field apps so one update reaches every team."
      groups={[{ label: 'What we connect', tags: ['ERPNext', 'Online stores', 'Mobile apps', 'Customer portals', 'APIs'] }]}
      invitation="Which systems need to talk to each other? Show us where your team enters the same information twice."
      intro="Move data between your sales channels, mobile apps and ERP without entering the same information twice."
      topics={[
        {
          title: 'Orders and inventory',
          description: 'Match products, customers and warehouse records across systems. A sale in your online store can create a sales order in ERPNext and update the stock available to other channels.',
        },
        {
          title: 'Custom APIs',
          description: 'Connect an existing portal or field app to the records it needs. We map the fields, define who can access them and test how each system handles updates.',
        },
        {
          title: 'Rollout and support',
          description: 'Start with a single workflow or plan integrations as part of your ERP rollout. We test with sample transactions and show your team how to resolve sync errors.',
        },
      ]}
    />
  )
}
