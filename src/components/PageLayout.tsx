import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-brand-50/60 via-white to-white">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

