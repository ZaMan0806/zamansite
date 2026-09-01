import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ZaMan',
  description: 'Personal developer site with a scroll-linked particle field.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
