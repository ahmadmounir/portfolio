import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { SkillsSection } from "@/components/sections/skills-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { EducationSection } from "@/components/sections/education-section"
import { InterestsSection } from "@/components/sections/interests-section"
import { ContactSection } from "@/components/sections/contact-section"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navigation />
      <main id="main">
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <InterestsSection />
        <ContactSection />
      </main>
      <footer className="border-t py-8">
        <p className="wrap text-sm text-muted-foreground">© {new Date().getFullYear()} Ahmad Munir Malak</p>
      </footer>
    </div>
  )
}
