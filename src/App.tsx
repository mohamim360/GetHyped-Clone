import { useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { StorySection } from './components/StorySection'
import { ExpertisesSection } from './components/ExpertisesSection'
import { WorkSection } from './components/WorkSection'
import { BrandsSection } from './components/BrandsSection'
import { CTASection } from './components/CTASection'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip naar inhoud
      </a>
      <Header menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((v) => !v)} />
      <main>
        <Hero />
        <StorySection />
        <ExpertisesSection />
        <WorkSection />
        <BrandsSection />
        <CTASection />
      </main>
    </>
  )
}
