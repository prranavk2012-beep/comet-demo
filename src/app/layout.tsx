import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CleanTrack - Issue Management System',
  description: 'A modern full-stack application for tracking and managing issues',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className="min-h-screen bg-background font-sans antialiased">
          {children}
        </main>
      </body>
    </html>
  )
}