import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '700'], style: ['normal', 'italic'], variable: '--font-cormorant' })

export const metadata: Metadata = {
  title: 'For Osieka | A Little Something for You',
  description: 'Seven memories, one question, and a whole lot of heart.',
}
export const viewport: Viewport = { themeColor: '#09090c', colorScheme: 'dark' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${inter.variable} ${cormorant.variable} bg-background`}><body className="font-sans antialiased">{children}</body></html>
}
