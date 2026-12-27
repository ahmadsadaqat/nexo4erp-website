import type { Metadata } from 'next'

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const image = '/og-image.png'
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website', siteName: 'NEXO 4 ERP', title, description, url: path,
      images: [{ url: image, width: 1200, height: 630, alt: 'NEXO 4 ERP' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}
