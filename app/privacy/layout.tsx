import { pageMetadata } from '@/lib/pageMetadata'
import type React from 'react'

export const metadata = pageMetadata(
  '/privacy',
  'Privacy Policy | NEXO 4 ERP',
  'Read the privacy policy for NEXO 4 ERP and learn how we handle contact form and website data.',
)

export default function PrivacyLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
