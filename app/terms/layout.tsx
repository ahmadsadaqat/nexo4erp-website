import { pageMetadata } from '@/lib/pageMetadata'
import type React from 'react'

export const metadata = pageMetadata(
  '/terms',
  'Terms of Service | NEXO 4 ERP',
  'Read the terms of service for NEXO 4 ERP consulting and implementation services.',
)

export default function TermsLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
