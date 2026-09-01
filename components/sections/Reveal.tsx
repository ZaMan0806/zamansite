'use client'

import type { ElementType, ReactNode } from 'react'
import { useInView } from '@/lib/useInView'

interface RevealProps {
  as?: ElementType
  delay?: number
  className?: string
  children?: ReactNode
}

/** Fades and slides a block in once it scrolls into view. Pure CSS
 * transition driven by one class toggle — no animation library. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children }: RevealProps) {
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: isInView && delay ? `${delay}ms` : '0ms' }}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.33,1,0.68,1)] ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </Tag>
  )
}
