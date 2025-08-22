import { NavBar } from '@/components/blocks/NavBar'
import { WelcomeBanner } from '@/components/blocks/WelcomeBanner'
import { ExperienceNumbers } from '@/components/blocks/ExperienceNumbers'
import { ServicesSection } from '@/components/blocks/ServicesSection'
import { SectorsCarousel } from '@/components/blocks/SectorsCarousel'
import { AboutUsSection } from '@/components/blocks/AboutUsSection'
import { VetoresSection } from '@/components/blocks/VetoresSection'
import { HowWeWorkSection } from '@/components/blocks/HowWeWorkSection'
import { PartnersCarousel } from '@/components/blocks/PartnersCarousel'
import { Footer } from '@/components/blocks/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <NavBar />
      <WelcomeBanner />
      <ExperienceNumbers />
      <ServicesSection />
      <SectorsCarousel />
      <AboutUsSection />
      <VetoresSection />
      <HowWeWorkSection />
      <PartnersCarousel />
      <Footer />
    </main>
  )
}
