import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ridhika Joshi — Software Engineer',
  description: 'Ridhika Joshi is a software engineer building reliable cloud-powered data systems and thoughtful products. Explore her work, experience, and technical toolkit.'
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: '#121722',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
