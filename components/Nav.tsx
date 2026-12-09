'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TABS = [
  { href: '/blog', label: 'Blog' },
  { href: '/diary', label: 'Diary' },
]

export function Nav() {
  const pathname = usePathname()

  return (
    <nav className="flex gap-5 text-sm">
      {TABS.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(href + '/')
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={active ? 'font-semibold text-text' : 'text-muted transition-colors hover:text-text'}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
