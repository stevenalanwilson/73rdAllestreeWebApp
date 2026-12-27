import type { ReactNode } from 'react'
import { SectionProvider, Footer } from '@73rd/ui'
import { NavigationBar } from '@/components/NavigationBar'
import { FOOTER_LINKS } from '@/lib/footer-links'

export default function BeaversLayout({ children }: { children: ReactNode }) {
  return (
    <SectionProvider section="beavers">
      <NavigationBar />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer links={FOOTER_LINKS} />
    </SectionProvider>
  )
}
