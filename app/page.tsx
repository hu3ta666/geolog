import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { SpecializationsSection } from "@/components/specializations-section"
import { AdmissionSection } from "@/components/admission-section"
import { UniversitiesSection } from "@/components/universities-section"
import { DisciplinesSection } from "@/components/disciplines-section"
import { CareerSection } from "@/components/career-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <SpecializationsSection />
      <AdmissionSection />
      <UniversitiesSection />
      <DisciplinesSection />
      <CareerSection />
      <Footer />
    </main>
  )
}
