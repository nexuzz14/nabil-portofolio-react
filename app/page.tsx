import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Certificates from "@/components/certificates"
import Education from "@/components/education"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import BackToTop from "@/components/back-to-top"
import { getPortfolioData } from "@/lib/portfolio-data"

export const revalidate = 60

export default async function Portfolio() {
  const { profile, projects, experiences, skills, certificates, education } =
    await getPortfolioData()

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary transition-colors duration-300">
      {/* Subtle Engineering Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,hsl(var(--primary)/0.08),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,hsl(var(--primary)/0.12),transparent)]" />
        <div className="absolute inset-0 bg-engineering-grid [mask-image:radial-gradient(ellipse_85%_65%_at_50%_0%,#000_65%,transparent_100%)]" />
      </div>

      <Navbar />

      <main className="relative z-10 pt-20 sm:pt-24 pb-16">
        <Hero initialProfile={profile} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 sm:space-y-28 mt-16 sm:mt-24">
          <About initialProfile={profile} />
          <Projects limit={6} initialProjects={projects} />
          <Experience initialExperiences={experiences} />
          <Skills initialSkills={skills} />
          <Certificates initialCertificates={certificates} />
          <Education initialEducation={education} />
          <Contact initialProfile={profile} />
        </div>
      </main>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Footer initialProfile={profile} />
      </div>
      <BackToTop />
    </div>
  )
}
