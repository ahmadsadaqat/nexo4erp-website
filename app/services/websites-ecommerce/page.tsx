import { pageMetadata } from '@/lib/pageMetadata'
import ServiceDetail from '@/components/showcase/ServiceDetail'

export const metadata = pageMetadata(
  '/services/websites-ecommerce',
  'Websites & e-commerce | NEXO 4 ERP',
  'Build a business website, customer portal or online store with optional ERPNext integration.',
)

export default function Commerce() {
  return (
    <ServiceDetail
      art={3}
      title="Websites & online stores"
      statement="Customers want to know what’s available, when it will arrive and how to place an order. We build websites and stores that answer those questions."
      groups={[{ label: 'What we build', tags: ['Business websites', 'Online stores', 'Customer portals', 'ERPNext integration'] }]}
      invitation="Tell us what your customers need to do online and we’ll help you plan the site."
      intro="Launch a standalone website or connect your storefront to ERPNext so customers see what’s in stock."
      topics={[
        {
          title: 'Business websites',
          description: 'Organize your products and services around what buyers need to know. Give visitors a clear way to request a quote or place an order.',
        },
        {
          title: 'Customer portals',
          description: 'Let customers sign in to check their orders, track deliveries and review account information from your existing system.',
        },
        {
          title: 'E-commerce',
          description: 'Connect your catalog to the right warehouses. When an order comes in, your team can process it in ERPNext and send the fulfillment status back to the store.',
        },
      ]}
    />
  )
}
