import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/lib/providers/theme-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = { 
  title: 'Walxd Dashboard', 
  description: 'Agent memory and activity dashboard' 
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} transition-colors duration-300 ease-in-out`}>
        <ThemeProvider defaultTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
