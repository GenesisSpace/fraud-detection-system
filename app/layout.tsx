import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Fraud Detection System',
  description: 'Financial Transaction Fraud Detection',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
