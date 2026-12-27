import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Projects from "@/components/projects"
import Footer from "@/components/footer"
import BackToTop from "@/components/back-to-top"
import { getProjectsData } from "@/lib/portfolio-data"

export const revalidate = 60

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore backend systems, full-stack web applications, and freelance client projects built by Muhammad Nabil Cahya Firdaus using Laravel, NestJS, React, Next.js, Flutter, and Supabase.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Muhammad Nabil Cahya Firdaus",
    description:
      "Curated archive of backend APIs, full-stack web applications, and production freelance deliveries.",
    url: "/projects",
  },
}

export default async function ProjectsPage() {
  const { profile, projects } = await getProjectsData()

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary transition-colors duration-300">
      {/* Subtle Engineering Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,hsl(var(--primary)/0.08),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,hsl(var(--primary)/0.12),transparent)]" />
        <div className="absolute inset-0 bg-engineering-grid [mask-image:radial-gradient(ellipse_85%_65%_at_50%_0%,#000_65%,transparent_100%)]" />
      </div>

      <Navbar />

      <main className="relative z-10 pt-24 sm:pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Projects initialProjects={projects} enableFilter />
        </div>
      </main>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Footer initialProfile={profile} />
      </div>
      <BackToTop />
    </div>
  )
}
