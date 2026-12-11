import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import { Nav } from '@/components/Nav'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'ZaMan', template: '%s · ZaMan' },
  description: 'ZaMan의 개인 블로그',
  openGraph: { siteName: 'ZaMan', locale: 'ko_KR', type: 'website' },
}

// Also the colored side bar on Discord link embeds.
export const viewport: Viewport = { themeColor: '#191919' }

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>
        <div className="mx-auto max-w-4xl px-6 py-16">
          <header className="mb-16 flex items-center justify-between">
            <Link href="/" className="text-lg font-semibold">
              ZaMan
            </Link>
            <Nav />
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}
