import type { Metadata } from 'next'
import './globals.css'

import { origin } from './site'

const title = 'Chandra Mohan R | AI, Flutter & Full-Stack Developer'
const description = 'Explore Chandra Mohan R’s mobile apps, AI projects and full-stack development work. Get in touch for freelance projects and engineering roles.'

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  authors: [{ name: 'Chandra Mohan R' }],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: origin, siteName: 'Chandra Mohan R', title, description },
  twitter: { card: 'summary', title, description },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
