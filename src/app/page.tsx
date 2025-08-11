import { HeroSection } from '@/components/scrolly-sections/hero-section'
import { OpportunitySection } from '@/components/scrolly-sections/opportunity-section'
import { MegaProjectsTitleSection } from '@/components/scrolly-sections/mega-projects-title-section'
import { MegaProjectsSection } from '@/components/scrolly-sections/mega-projects-section'
import { PillarsSection } from '@/components/scrolly-sections/pillars-section'
import { FinancialsTitleSection } from '@/components/scrolly-sections/financials-title-section'
import { FinancialsSection } from '@/components/scrolly-sections/financials-section'
import { PartnersTitleSection } from '@/components/scrolly-sections/partners-title-section'
import { PartnersSection } from '@/components/scrolly-sections/partners-section'
import { PitchSection } from '@/components/scrolly-sections/pitch-section'
import { ConclusionTitleSection } from '@/components/scrolly-sections/conclusion-title-section'
import { ConclusionSection } from '@/components/scrolly-sections/conclusion-section'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <OpportunitySection />
      <MegaProjectsTitleSection />
      <MegaProjectsSection />
      <PillarsSection />
      <FinancialsTitleSection />
      <FinancialsSection />
      <PartnersTitleSection />
      <PartnersSection />
      <PitchSection />
      <ConclusionTitleSection />
      <ConclusionSection />
    </main>
  )
}
