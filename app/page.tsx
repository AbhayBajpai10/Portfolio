"use client"
import { Toaster } from "sonner"
import { SmoothScrollProvider } from "@/components/smooth-scroll"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/sections/hero"
import { AboutSection } from "@/components/sections/about"
import { SkillsSection } from "@/components/sections/skills"
import { ExperienceSection } from "@/components/sections/experience"
import { ProjectsSection } from "@/components/sections/projects"
import { AchievementsSection } from "@/components/sections/achievements"
import { CertificatesSection } from "@/components/sections/certificates"
import { EducationSection } from "@/components/sections/education"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"
import { StarryBackground } from "@/components/starry-background"

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main className="relative">
        <StarryBackground />
        <Toaster
        position="top-right"
        theme="dark"
        toastOptions={{
          style: {
            background: "#000",
            color: "#fff",
            border: "1px solid #22c55e"
          }
        }}
      />
        <Navigation />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <AchievementsSection />
        <CertificatesSection />
        <EducationSection />
        <ContactSection />
        <Footer />
      </main>
    </SmoothScrollProvider>
  )
}
