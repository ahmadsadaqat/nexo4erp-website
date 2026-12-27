import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/lib/services'

export default function ServiceCard({ index, href }: { index: number; href?: string }) {
  const service = services[index]
  return (
    <Link href={href ?? service.href} className={`nx-card nx-tone-${index}`}>
      <div className="nx-cap">
        <span>{service.category}</span>
        <i><ArrowUpRight size={18} /></i>
      </div>
      <Image
        className="nx-art" src={`/sculptures/${index % 8}.webp`}
        width={620} height={620} alt="" unoptimized loading={href || index === 0 ? 'eager' : 'lazy'}
      />
      <div className="nx-caption">
        <h3>{service.name}</h3>
        <p>{service.description}</p>
      </div>
    </Link>
  )
}
