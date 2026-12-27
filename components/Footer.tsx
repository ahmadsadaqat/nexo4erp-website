'use client'

import React from 'react'
import { Linkedin, Instagram } from 'lucide-react'
import { SOCIALS, TRANSLATIONS } from '@/lib/constants'
import Link from 'next/link'
import Image from 'next/image'
import WhatsAppButton from './WhatsAppButton'

const Footer: React.FC = () => {
  const t = TRANSLATIONS.en

  return (
    <footer data-paper className='bg-gray-900 dark:bg-black text-white pt-20 pb-10 border-t border-transparent dark:border-zinc-900'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16'>
          <div className='space-y-4'>
            <a
              href='#'
              className='inline-block'
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              <Image
                src='/nexoerp-white.svg'
                alt='NEXO 4 ERP'
                width={150}
                height={48}
                style={{ width: 'auto', height: 'auto' }}
                className='h-12 w-auto object-contain'
              />
            </a>

            <p className='text-gray-400 text-sm leading-relaxed mt-4'>
              ERPNext implementation and software development in Lahore, Pakistan.
            </p>
            <div className='space-y-2'>
              <a className='block' href='tel:+923329400079'>+92 332 9400079</a>
              <a className='block' href='mailto:info@nexo4erp.com'>info@nexo4erp.com</a>
              <WhatsAppButton />
            </div>
            <div className='flex space-x-4 pt-4'>
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  aria-label={social.name}
                  href={social.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-gray-400 hover:text-white transition-colors'
                >
                  {social.name === 'Instagram' && (
                    <Instagram className='w-5 h-5' />
                  )}
                  {social.name === 'LinkedIn' && (
                    <Linkedin className='w-5 h-5' />
                  )}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className='text-lg font-semibold mb-6'>{t.footerProduct}</h4>
            <ul className='space-y-3 text-gray-400 text-sm'>
              <li>
                <Link
                  href='/services/erpnext-pakistan'
                  className='hover:text-primary-400 transition-colors'
                >
                  ERPNext
                </Link>
              </li>
              <li><Link href='/services/odoo'>Odoo</Link></li>
              <li><Link href='/services/websites-ecommerce'>Websites &amp; shops</Link></li>
              <li><Link href='/services/integrations'>Integrations</Link></li>
              <li>
                <Link
                  href='/services/business-solutions'
                  className='hover:text-primary-400 transition-colors'
                >
                  Business Solutions
                </Link>
              </li>
              <li>
                <Link
                  href='/fbr-erp'
                  className='hover:text-primary-400 transition-colors'
                >
                  FBR ERP Integration
                </Link>
              </li>
              <li>
                <Link
                  href='/services/custom-erp-software'
                  className='hover:text-primary-400 transition-colors'
                >
                  Custom ERP Software
                </Link>
              </li>
              <li>
                <Link
                  href='/services/mobile-apps'
                  className='hover:text-primary-400 transition-colors'
                >
                  Mobile Apps
                </Link>
              </li>
              <li>
                <Link
                  href='/services/erp-consulting'
                  className='hover:text-primary-400 transition-colors'
                >
                  ERP Consulting
                </Link>
              </li>
              <li>
                <Link
                  href='/features'
                  className='hover:text-primary-400 transition-colors'
                >
                  {t.features}
                </Link>
              </li>

              <li>
                <Link
                  href='/locations'
                  className='hover:text-primary-400 transition-colors'
                >
                  Locations
                </Link>
              </li>
              <li>
                <Link
                  href='/pricing'
                  className='hover:text-primary-400 transition-colors'
                >
                  {t.editions}
                </Link>
              </li>
              <li>
                <Link
                  href='/about'
                  className='hover:text-primary-400 transition-colors'
                >
                  {t.about}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className='text-lg font-semibold mb-6'>{t.footerResources}</h4>
            <ul className='space-y-3 text-gray-400 text-sm'>
              <li>
                <Link
                  href='/blog'
                  className='hover:text-primary-400 transition-colors'
                >
                  {t.blog}
                </Link>
              </li>
              <li>
                <Link
                  href='/testimonials'
                  className='hover:text-primary-400 transition-colors'
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href='/faqs'
                  className='hover:text-primary-400 transition-colors'
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href='/careers'
                  className='hover:text-primary-400 transition-colors'
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className='text-lg font-semibold mb-6'>Compare To</h4>
            <ul className='space-y-3 text-gray-400 text-sm'>
              {/* Comparisons will be added here */}
            </ul>
          </div>
        </div>

        <div className='border-t border-gray-800 dark:border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4'>
          <p dir='ltr'>
            &copy; {new Date().getFullYear()} NEXO 4 ERP. All rights reserved.
          </p>
          <div className='flex flex-wrap items-center gap-6'>
            <Link
              href='/privacy'
              className='hover:text-primary-400 transition-colors'
            >
              Privacy Policy
            </Link>
            <Link
              href='/terms'
              className='hover:text-primary-400 transition-colors'
            >
              Terms of Service
            </Link>
            <Link
              href='/cookie-policy'
              className='hover:text-primary-400 transition-colors'
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
