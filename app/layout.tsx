import type React from 'react'
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import Script from 'next/script'
import './globals.css'
import './showcase.css'
import { ThemeProvider } from '@/components/theme-provider'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import JsonLd from '@/components/JsonLd'
import MobileMotion from '@/components/showcase/MobileMotion'

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'NEXO 4 ERP',
  url: 'https://www.nexo4erp.com',
  logo: 'https://www.nexo4erp.com/nexoerp-black.svg',
  sameAs: ['https://www.linkedin.com/company/nexo4erp'],
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'NEXO 4 ERP',
  url: 'https://www.nexo4erp.com',
  areaServed: ['Pakistan', 'Lahore', 'Karachi', 'Islamabad'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lahore',
    addressCountry: 'PK',
  },
  telephone: '+92 332 9400079',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.nexo4erp.com'),
  title: 'ERPNext & Odoo Implementation Services in Pakistan | NEXO 4 ERP',
  description:
    'NEXO 4 ERP delivers expert ERPNext & Odoo implementation, customization & support across Pakistan. Lahore-based team with extensive Frappe expertise.',
  keywords: [
    'ERPNext implementation Pakistan',
    'Odoo implementation Pakistan',
    'ERPNext Lahore',
    'Odoo Lahore',
    'Frappe ERPNext',
    'NEXO 4 ERP',
    'ERP Pakistan',
    'ERPNext customization',
    'Odoo customization Pakistan',
    'ERP consultants Lahore',
    'open source ERP Pakistan',
    'ERPNext migration',
    'Odoo migration',
    'FBR tax ERP',
    'manufacturing ERP Pakistan',
    'retail ERP Pakistan',
  ],
  authors: [{ name: 'NEXO 4 ERP', url: 'https://www.nexo4erp.com' }],
  creator: 'NEXO 4 ERP',
  publisher: 'NEXO 4 ERP',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    url: 'https://www.nexo4erp.com',
    siteName: 'NEXO 4 ERP',
    title: 'ERPNext & Odoo Implementation Services in Pakistan | NEXO 4 ERP',
    description:
      'Expert ERPNext & Odoo implementation, customization & support across Pakistan. Lahore-based team with extensive Frappe expertise. Free consultation.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NEXO 4 ERP — ERPNext & Odoo Implementation Services in Pakistan',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ERPNext & Odoo Implementation Services in Pakistan | NEXO 4 ERP',
    description:
      'Expert ERPNext & Odoo implementation for manufacturing, retail, healthcare & logistics businesses across Pakistan. Free consultation.',
    images: ['/og-image.png'],
    creator: '@Nexo4ERP',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/Favicon.png',
    shortcut: '/Favicon.png',
    apple: '/Favicon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang='en'
      className={`${GeistSans.variable} antialiased`}
      suppressHydrationWarning
      style={{ scrollPaddingTop: '100px' }}
      data-scroll-behavior='smooth'
    >
      <head />

      <body
        className='bg-gray-50 dark:bg-black text-gray-900 dark:text-gray-100 transition-colors duration-300'
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute='class'
          defaultTheme='light'
          enableSystem
          disableTransitionOnChange
        >
          <JsonLd data={[organizationSchema, localBusinessSchema]} />
          <Navbar />
          <SpeedInsights />
          {children}
          <MobileMotion />
          <Footer />
          <WhatsAppButton floating />

          {process.env.NODE_ENV === 'production' && (
            <>
              <Script id="nexo-analytics" strategy="afterInteractive">{`
                window.dataLayer = window.dataLayer || [];
                window.gtag = function(){ window.dataLayer.push(arguments); };
                gtag('js', new Date());
                gtag('config', 'G-S7EJWDBPFR');
                if (!window.fbq) {
                  const pixel = window.fbq = window._fbq = function() {
                    if (pixel.callMethod) pixel.callMethod.apply(pixel, arguments);
                    else pixel.queue.push(arguments);
                  };
                  pixel.push = pixel;
                  pixel.loaded = true;
                  pixel.version = '2.0';
                  pixel.queue = [];
                  pixel('init', '4266915370195727');
                  pixel('track', 'PageView');
                }
              `}</Script>
              <Script src="https://www.googletagmanager.com/gtag/js?id=G-S7EJWDBPFR" strategy="lazyOnload" />
              <Script src="https://connect.facebook.net/en_US/fbevents.js" strategy="lazyOnload" />
            </>
          )}
        </ThemeProvider>
      </body>
    </html>
  )
}
