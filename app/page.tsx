import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { MembersSection } from "@/components/members-section"
import { SongsSection } from "@/components/songs-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <MembersSection />
      <SongsSection />
      <ContactSection />
    </main>
  )
}
