import type { Metadata } from 'next'
import { BLOG_POSTS } from '@/lib/constants'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  User,
  Calendar,
  Tag,
  CheckCircle2,
  AlertTriangle,
  Info,
  Check,
  MessageSquare,
} from 'lucide-react'
import JsonLd from '@/components/JsonLd'
import { notFound } from 'next/navigation'
import OpenContactButton from '@/components/OpenContactButton'

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ id: post.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const resolvedParams = await params
  const post = BLOG_POSTS.find((p) => p.id === resolvedParams.id)

  if (!post) {
    return {
      title: 'Post Not Found | NEXO 4 ERP',
      description: 'The requested blog post could not be found.',
    }
  }

  const url = `https://www.nexo4erp.com/blog/${post.id}`
  const image = post.image.startsWith('http')
    ? post.image
    : post.image.startsWith('/')
    ? post.image
    : `/${post.image}`

  return {
    title: `${post.title} | NEXO 4 ERP`,
    description: post.excerpt,
    alternates: {
      canonical: url,
    },
    openGraph: {
      siteName: 'NEXO 4 ERP',
      title: `${post.title} | NEXO 4 ERP`,
      description: post.excerpt,
      url,
      type: 'article',
      images: [
        {
          url: image,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | NEXO 4 ERP`,
      description: post.excerpt,
      images: [image],
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params
  const post = BLOG_POSTS.find((p) => p.id === resolvedParams.id)

  if (!post) notFound()

  // Find related posts (excluding current post)
  const relatedPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2)

  const postUrl = `https://www.nexo4erp.com/blog/${post.id}`
  const imageUrl = post.image.startsWith('http')
    ? post.image
    : `https://www.nexo4erp.com${post.image.startsWith('/') ? post.image : `/${post.image}`}`

  const whatsappUrl =
    'https://wa.me/923329400079?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20NEXO%204%20ERP%20solutions.'

  return (
    <main className='relative z-10'>
      {/* Schema JSON-LD */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          image: [imageUrl],
          datePublished: post.date.includes(',')
            ? new Date(post.date + ' UTC').toISOString().slice(0, 10)
            : undefined,
          author: {
            '@type': 'Person',
            name: post.author,
          },
          publisher: {
            '@type': 'Organization',
            name: 'NEXO 4 ERP',
            logo: {
              '@type': 'ImageObject',
              url: 'https://www.nexo4erp.com/Favicon.png',
            },
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': postUrl,
          },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://www.nexo4erp.com',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Blog',
              item: 'https://www.nexo4erp.com/blog',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: post.title,
              item: postUrl,
            },
          ],
        }}
      />

      {/* Hero Section */}
      <section className='pt-32 pb-12 lg:pt-40 lg:pb-16 relative overflow-hidden'>
        <div className='absolute inset-0 pointer-events-none'>
          <div className='absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-500/15 via-transparent to-transparent' />
        </div>

        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
          <Link
            href='/blog'
            className='inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-500 mb-8 text-sm font-semibold transition-colors'
          >
            <ArrowLeft className='w-4 h-4 mr-2' /> Back to Blog
          </Link>

          {/* Meta badges */}
          <div className='flex flex-wrap items-center gap-3 mb-6'>
            <span className='bg-primary-50 dark:bg-primary-950/60 border border-primary-200 dark:border-primary-800 text-primary-700 dark:text-primary-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider'>
              {post.category}
            </span>
            <span className='text-gray-300 dark:text-zinc-700'>•</span>
            <div className='flex items-center text-xs text-gray-500 dark:text-gray-400 gap-1.5'>
              <Calendar className='w-3.5 h-3.5' /> {post.date}
            </div>
            <span className='text-gray-300 dark:text-zinc-700'>•</span>
            <div className='flex items-center text-xs text-gray-500 dark:text-gray-400 gap-1.5'>
              <Clock className='w-3.5 h-3.5' /> {post.readTime}
            </div>
            <span className='text-gray-300 dark:text-zinc-700'>•</span>
            <div className='flex items-center text-xs text-gray-500 dark:text-gray-400 gap-1.5'>
              <User className='w-3.5 h-3.5' /> {post.author}
              {post.authorRole && (
                <span className='text-gray-400 dark:text-zinc-500 hidden sm:inline'>
                  ({post.authorRole})
                </span>
              )}
            </div>
          </div>

          {/* Title */}
          <h1 className='text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-[1.18] mb-6 tracking-tight'>
            {post.title}
          </h1>

          {/* Subtitle */}
          {post.subtitle && (
            <p className='text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8'>
              {post.subtitle}
            </p>
          )}

          {/* Featured Image */}
          <div className='relative h-64 sm:h-80 md:h-[420px] rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-zinc-800 mb-10'>
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes='(max-width: 1024px) 100vw, 896px'
              className='object-cover'
            />
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <article className='pb-20'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Introduction Narrative */}
          <div className='bg-white dark:bg-zinc-900/70 border border-gray-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-sm mb-12'>
            <div className='prose prose-lg dark:prose-invert max-w-none'>
              {post.content.split('\n\n').map((paragraph, i) => (
                <p
                  key={i}
                  className='text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4 last:mb-0 font-medium'
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Structured Sections (if available) */}
          {post.sections && post.sections.length > 0 && (
            <div className='space-y-12 mb-16'>
              {post.sections.map((section, idx) => (
                <section
                  key={idx}
                  className='border-t border-gray-200 dark:border-zinc-800 pt-10'
                >
                  {section.heading && (
                    <h2 className='text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6 leading-tight'>
                      {section.heading}
                    </h2>
                  )}

                  {/* Paragraphs */}
                  {section.paragraphs && section.paragraphs.length > 0 && (
                    <div className='space-y-4 mb-6'>
                      {section.paragraphs.map((p, pIdx) => (
                        <p
                          key={pIdx}
                          className='text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed'
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Table Component */}
                  {section.table && (
                    <div className='my-8 overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-sm bg-white dark:bg-zinc-900'>
                      <div className='overflow-x-auto'>
                        <table className='w-full border-collapse'>
                          <thead>
                            <tr className='bg-gray-50 dark:bg-zinc-800/60 border-b border-gray-200 dark:border-zinc-800'>
                              {section.table.headers.map((header, hIdx) => (
                                <th
                                  key={hIdx}
                                  className='text-left py-3.5 px-4 sm:px-6 text-xs sm:text-sm font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider'
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className='divide-y divide-gray-100 dark:divide-zinc-800'>
                            {section.table.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className='hover:bg-gray-50/70 dark:hover:bg-zinc-800/30 transition-colors'
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`py-3.5 px-4 sm:px-6 text-sm ${
                                      cIdx === 0
                                        ? 'font-semibold text-gray-900 dark:text-white'
                                        : 'text-gray-700 dark:text-gray-300'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Bullet List Component */}
                  {section.list && section.list.length > 0 && (
                    <ul className='space-y-3.5 my-6'>
                      {section.list.map((item, lIdx) => (
                        <li
                          key={lIdx}
                          className='flex items-start gap-3 text-base text-gray-700 dark:text-gray-300'
                        >
                          <Check className='w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5' />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Callout Box Component */}
                  {section.callout && (
                    <div
                      className={`my-8 p-5 sm:p-6 rounded-2xl border flex items-start gap-4 ${
                        section.callout.type === 'warning'
                          ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/50 text-amber-900 dark:text-amber-200'
                          : section.callout.type === 'success'
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/50 text-emerald-900 dark:text-emerald-200'
                          : section.callout.type === 'tip'
                          ? 'bg-primary-50 dark:bg-primary-950/30 border-primary-200 dark:border-primary-900/50 text-primary-900 dark:text-primary-200'
                          : 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900/50 text-blue-900 dark:text-blue-200'
                      }`}
                    >
                      {section.callout.type === 'warning' ? (
                        <AlertTriangle className='w-5 h-5 flex-shrink-0 mt-0.5 text-amber-600 dark:text-amber-400' />
                      ) : section.callout.type === 'success' ? (
                        <CheckCircle2 className='w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400' />
                      ) : (
                        <Info className='w-5 h-5 flex-shrink-0 mt-0.5 text-primary-600 dark:text-primary-400' />
                      )}
                      <div>
                        {section.callout.title && (
                          <h4 className='font-bold text-base mb-1'>
                            {section.callout.title}
                          </h4>
                        )}
                        <p className='text-sm sm:text-base leading-relaxed'>
                          {section.callout.text}
                        </p>
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className='flex items-center gap-2 flex-wrap mb-12 pt-6 border-t border-gray-200 dark:border-zinc-800'>
              <Tag className='w-4 h-4 text-gray-400' />
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className='bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-300 text-xs px-3 py-1 rounded-full'
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* High-Converting CTA Box */}
          <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 via-primary-800 to-zinc-900 text-white p-8 sm:p-12 shadow-2xl my-12'>
            <div className='absolute -right-20 -bottom-20 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl pointer-events-none' />
            <div className='relative z-10 max-w-2xl mx-auto text-center'>
              <span className='inline-block px-3.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs sm:text-sm font-semibold tracking-wide uppercase mb-4'>
                Zero-Risk Consultation
              </span>
              <h3 className='text-2xl sm:text-3xl md:text-4xl font-black mb-4 tracking-tight text-white'>
                Need Guidance for Your ERP Project?
              </h3>
              <p className='text-primary-100 text-base sm:text-lg mb-8 leading-relaxed'>
                Speak directly with our implementation consultants to assess your requirements, workflows, and budget—honestly and without sales pressure.
              </p>

              <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
                <OpenContactButton label='Schedule Free Consultation' />

                <a
                  href={whatsappUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2'
                >
                  <MessageSquare className='w-4 h-4' />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className='mt-16 pt-10 border-t border-gray-200 dark:border-zinc-800'>
              <h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-6'>
                Related Articles
              </h3>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.id}`}
                    className='group bg-gray-50 dark:bg-zinc-900 rounded-2xl p-6 border border-gray-200 dark:border-zinc-800 hover:border-primary-400 dark:hover:border-primary-600 transition-all flex flex-col justify-between'
                  >
                    <div>
                      <span className='text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-wide'>
                        {rel.category}
                      </span>
                      <h4 className='text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mt-2 mb-2'>
                        {rel.title}
                      </h4>
                      <p className='text-sm text-gray-600 dark:text-gray-400 line-clamp-2'>
                        {rel.excerpt}
                      </p>
                    </div>
                    <div className='flex items-center text-sm font-semibold text-primary-600 dark:text-primary-400 mt-4 group-hover:gap-2 transition-all'>
                      Read Article <ArrowRight className='w-4 h-4 ml-1' />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </main>
  )
}
