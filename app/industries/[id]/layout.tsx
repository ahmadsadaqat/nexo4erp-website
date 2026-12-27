import type { Metadata } from 'next'
import type React from 'react'
import { industries } from '../catalog'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const resolvedParams = await params;
  const industry = industries.find((ind) => ind.id === resolvedParams.id)

  if (!industry) {
    return {
      title: 'Industry Solution Not Found | NEXO 4 ERP',
      description: 'The requested industry solution page could not be found.',
    }
  }

  return {
    title: `${industry.name} ERP Solutions in Pakistan | NEXO 4 ERP`,
    description: industry.caption,
    alternates: {
      canonical: `https://www.nexo4erp.com/industries/${industry.id}`,
    },
    openGraph: {
      siteName: 'NEXO 4 ERP',
      title: `${industry.name} ERP Solutions in Pakistan | NEXO 4 ERP`,
      description: industry.caption,
      url: `https://www.nexo4erp.com/industries/${industry.id}`,
      type: 'article',
      images: [industry.image],
    },
  }
}

export default function IndustryLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
