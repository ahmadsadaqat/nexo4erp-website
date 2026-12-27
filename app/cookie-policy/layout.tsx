import type { ReactNode } from 'react'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata(
  '/cookie-policy',
  'Cookie Policy | NEXO 4 ERP',
  'Learn how NEXO 4 ERP uses cookies on its website and how to manage cookies in your browser.',
)

export default function CookiePolicyLayout({ children }: { children: ReactNode }) {
  return children
}
