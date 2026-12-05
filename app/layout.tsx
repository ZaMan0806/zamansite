import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'ZaMan', template: '%s · ZaMan' },
  description: 'ZaMan의 개인 블로그',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>
        <div className="mx-auto max-w-4xl px-6 py-16">
          <header className="mb-16">
            <Link href="/" className="text-lg font-semibold">
              ZaMan
            </Link>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}
