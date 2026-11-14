import { About } from '@/components/site/about'
import { ArchiveGallery } from '@/components/site/archive-gallery'
import { Cursor } from '@/components/site/cursor'
import { Enquiry } from '@/components/site/enquiry'
import { ExpandReveal } from '@/components/site/expand-reveal'
import { Footer } from '@/components/site/footer'
import { Hero } from '@/components/site/hero'
import { HorizontalGallery } from '@/components/site/horizontal-gallery'
import { Marquee } from '@/components/site/marquee'
import { Nav } from '@/components/site/nav'
import { Packages } from '@/components/site/packages'
import { Preloader } from '@/components/site/preloader'
import { SiteProvider } from '@/components/site/site-provider'

export default function Page() {
  return (
    <SiteProvider>
      <Preloader />
      <Cursor />
      <div aria-hidden="true" className="grain" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <HorizontalGallery />
        <ExpandReveal />
        <About />
        <ArchiveGallery />
        <Packages />
        <Enquiry />
      </main>
      <Footer />
    </SiteProvider>
  )
}
