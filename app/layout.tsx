import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CustomCursor from '@/components/ui/CustomCursor'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

export const metadata: Metadata = {
  title: 'Ndoye Philip - Senior Fullstack Engineer',
  description: 'Senior Fullstack Engineer with 8+ years building SaaS platforms, mobile apps, and production backends. Based in Buea, Cameroon. Available for remote work worldwide.',
  keywords: ['Fullstack Engineer', 'Flutter Developer', 'Next.js', 'Node.js', 'Remote Developer', 'Cameroon'],
  authors: [{ name: 'Ndoye Philip' }],
  openGraph: {
    title: 'Ndoye Philip - Senior Fullstack Engineer',
    description: 'Building real products for real markets. 8+ years across web, mobile, and backend.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-bg-primary text-text-primary font-body antialiased">
        <GrainOverlay />
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}